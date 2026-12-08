import crypto from 'node:crypto';
import express, { type NextFunction, type Request, type Response, type Router } from 'express';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { PRODUCTS, PRODUCT_BRANDS, type Product } from '../src/data/products.ts';
import { CATEGORIES, type Category } from '../src/data/categories.ts';

const DEFAULT_WHATSAPP = '584123085281';
const VALID_STATUSES = new Set(['Pendiente', 'Confirmado', 'Enviado', 'Entregado']);
const VALID_BRANDS = new Set<string>(PRODUCT_BRANDS);
const SESSION_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours

// Deterministic HMAC signing key so stateless serverless invocations (Netlify Functions)
// can verify Bearer tokens across cold starts without needing shared RAM.
const EPHEMERAL_FALLBACK_KEY = crypto.randomBytes(32).toString('hex');

function getSessionSigningKey(): string {
  const explicit = (process.env.SESSION_SECRET ?? '').trim();
  if (explicit.length >= 16) return explicit;

  const seedParts = [
    process.env.ADMIN_PASSWORD ?? '',
    process.env.ADMIN_USERNAME ?? '',
    process.env.SUPABASE_SERVICE_ROLE_KEY ?? '',
    process.env.VITE_SUPABASE_ANON_KEY ?? process.env.SUPABASE_ANON_KEY ?? '',
    process.env.VITE_SUPABASE_URL ?? process.env.SUPABASE_URL ?? '',
  ]
    .map((v) => v.trim())
    .filter(Boolean);

  if (seedParts.length > 0) {
    return crypto
      .createHash('sha256')
      .update(`lafortaleza-admin-session-v1:${seedParts.join('|')}`, 'utf8')
      .digest('hex');
  }
  return EPHEMERAL_FALLBACK_KEY;
}

// ============================================================================
// Server-side Supabase Client (exclusively reads process.env)
// ============================================================================
function createServerSupabase(): SupabaseClient | null {
  const url = (process.env.VITE_SUPABASE_URL ?? process.env.SUPABASE_URL ?? '').trim();
  const key = (
    process.env.SUPABASE_SERVICE_ROLE_KEY ??
    process.env.VITE_SUPABASE_ANON_KEY ??
    process.env.SUPABASE_ANON_KEY ??
    ''
  ).trim();

  if (!url || !key) return null;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
  } catch {
    return null;
  }

  return createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

let cachedSupabase: SupabaseClient | null | undefined;
function getSupabase(): SupabaseClient | null {
  if (cachedSupabase === undefined) {
    cachedSupabase = createServerSupabase();
  }
  return cachedSupabase;
}

export function isSupabaseConfigured(): boolean {
  return getSupabase() !== null;
}

// In-memory fallback state only when Supabase env vars have not been configured yet
let memoryCategories: Category[] = [...CATEGORIES];
let memoryProducts: Product[] = [...PRODUCTS];
let memoryOrders: Record<string, unknown>[] = [];
let memoryWhatsappNumber = DEFAULT_WHATSAPP;
let memoryAdminHash: string | null = null;
let claimLockInProgress = false;

// ============================================================================
// Security Helpers: Scrypt Password Hashing & Signed Bearer Tokens
// ============================================================================
function sha256Buffer(value: string): Buffer {
  return crypto.createHash('sha256').update(value, 'utf8').digest();
}

function safeStringEqual(a: string, b: string): boolean {
  return crypto.timingSafeEqual(sha256Buffer(a), sha256Buffer(b));
}

function hashPasswordScrypt(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `scrypt:${salt}:${derived}`;
}

function verifyPasswordScrypt(password: string, stored: string): boolean {
  const parts = stored.split(':');
  if (parts.length !== 3 || parts[0] !== 'scrypt') return false;
  const [, salt, hexHash] = parts;
  const derived = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(hexHash, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

function signAdminToken(): string {
  const payload = Buffer.from(
    JSON.stringify({
      role: 'admin',
      iat: Date.now(),
      exp: Date.now() + SESSION_TTL_MS,
      nonce: crypto.randomBytes(8).toString('hex'),
    })
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSessionSigningKey())
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

function verifyAdminToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', getSessionSigningKey())
    .update(payload)
    .digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return false;
  }

  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    return decoded.role === 'admin' && typeof decoded.exp === 'number' && decoded.exp > Date.now();
  } catch {
    return false;
  }
}

function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Acceso restringido. Inicia sesión como administrador.' });
  }
  const token = authHeader.slice('Bearer '.length).trim();
  if (!verifyAdminToken(token)) {
    return res.status(401).json({ error: 'Sesión expirada o inválida. Vuelve a iniciar sesión.' });
  }
  return next();
}

// ============================================================================
// Settings & Admin Hash Persistence Helpers
// ============================================================================
async function getSetting(key: string): Promise<string | null> {
  const supabase = getSupabase();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('store_settings')
        .select('value')
        .eq('key', key)
        .maybeSingle();
      if (!error && data && typeof data.value === 'string') {
        return data.value;
      }
    } catch {
      // Fall back to memory if table isn't created yet
    }
  }
  if (key === 'whatsapp_number') return memoryWhatsappNumber;
  if (key === 'admin_password_hash') return memoryAdminHash;
  return null;
}

async function setSetting(key: string, value: string): Promise<void> {
  if (key === 'whatsapp_number') memoryWhatsappNumber = value;
  if (key === 'admin_password_hash') memoryAdminHash = value;

  const supabase = getSupabase();
  if (supabase) {
    const { error } = await supabase
      .from('store_settings')
      .upsert({ key, value, updated_at: new Date().toISOString() }, { onConflict: 'key' });
    if (error) {
      throw new Error('No se pudo guardar la configuración.');
    }
  }
}

function getEnvAdminUsername(): string {
  return (process.env.ADMIN_USERNAME ?? 'admin').trim().toLowerCase() || 'admin';
}

function getEnvAdminPassword(): string {
  return (process.env.ADMIN_PASSWORD ?? '').trim();
}

// ============================================================================
// Input Validation & Row Mappers
// ============================================================================
function isSafeImageUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > 4_000_000) return false;
  if (trimmed.startsWith('/')) return !trimmed.startsWith('//');
  if (
    /^data:image\/(png|jpeg|jpg|webp|gif|svg\+xml);(base64|charset=utf-8),/i.test(trimmed)
  ) {
    return true;
  }
  try {
    const u = new URL(trimmed);
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
}

function isSafeWhatsAppUrl(value: string): boolean {
  if (!value) return true;
  try {
    const u = new URL(value);
    return u.protocol === 'https:' && u.hostname === 'wa.me';
  } catch {
    return false;
  }
}

function clampString(val: unknown, maxLen: number, fallback = ''): string {
  if (typeof val !== 'string') return fallback;
  return val.trim().slice(0, maxLen);
}

function categoryToRow(c: Category, sortOrder = 0) {
  return {
    slug: c.slug,
    name: c.name,
    short_name: c.shortName,
    description: c.description,
    image: c.image,
    subcategories: c.subcategories,
    sort_order: sortOrder,
    updated_at: new Date().toISOString(),
  };
}

function rowToCategory(row: Record<string, unknown>): Category {
  return {
    slug: String(row.slug ?? ''),
    name: String(row.name ?? ''),
    shortName: String(row.short_name ?? row.name ?? ''),
    description: String(row.description ?? ''),
    image: String(row.image ?? ''),
    subcategories: Array.isArray(row.subcategories)
      ? (row.subcategories as string[]).filter((s) => typeof s === 'string')
      : [],
  };
}

function sanitizeCategory(raw: Record<string, unknown>, existing?: Category): Category | null {
  const name = clampString(raw.name ?? existing?.name, 80);
  const rawSlug = clampString(raw.slug ?? existing?.slug, 80)
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/(^-|-$)+/g, '');
  const slug = rawSlug || existing?.slug || '';

  if (!name || !slug) return null;

  const rawImage = clampString(raw.image ?? existing?.image, 4_000_000);
  const image = isSafeImageUrl(rawImage)
    ? rawImage
    : existing?.image || '/src/assets/images/prod_filtro_aire_1795812473187.jpg';

  const subcategories = Array.isArray(raw.subcategories)
    ? raw.subcategories
        .filter((s): s is string => typeof s === 'string')
        .map((s) => s.trim().slice(0, 60))
        .filter(Boolean)
        .slice(0, 20)
    : existing?.subcategories ?? ['General'];

  return {
    slug,
    name,
    shortName: clampString(raw.shortName ?? existing?.shortName, 60, name),
    description: clampString(raw.description ?? existing?.description, 320),
    image,
    subcategories: subcategories.length > 0 ? subcategories : ['General'],
  };
}

function productToRow(p: Product) {
  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    short_compatibility: p.shortCompatibility,
    category_slug: p.categorySlug,
    subcategory: p.subcategory,
    brand: p.brand,
    price: p.price,
    original_price: p.originalPrice ?? null,
    discount_percent: p.discountPercent ?? null,
    sku: p.sku,
    stock: p.stock,
    rating: p.rating,
    review_count: p.reviewCount,
    featured: p.featured,
    is_new: Boolean(p.isNew),
    tags: p.tags,
    compatible_models: p.compatibleModels,
    compatibility_matrix: p.compatibilityMatrix,
    variants: p.variants ?? null,
    images: p.images,
    short_description: p.shortDescription,
    description: p.description,
    specs: p.specs,
    reviews: p.reviews,
    updated_at: new Date().toISOString(),
  };
}

function rowToProduct(row: Record<string, unknown>): Product {
  return {
    id: String(row.id ?? ''),
    slug: String(row.slug ?? ''),
    name: String(row.name ?? ''),
    shortCompatibility: String(row.short_compatibility ?? ''),
    categorySlug: String(row.category_slug ?? 'filtros'),
    subcategory: String(row.subcategory ?? 'General'),
    brand: (VALID_BRANDS.has(String(row.brand))
      ? String(row.brand)
      : 'Suzuki Original') as Product['brand'],
    price: Number(row.price ?? 0),
    originalPrice: row.original_price != null ? Number(row.original_price) : undefined,
    discountPercent: row.discount_percent != null ? Number(row.discount_percent) : undefined,
    sku: String(row.sku ?? ''),
    stock: Number(row.stock ?? 0),
    rating: Number(row.rating ?? 4.9),
    reviewCount: Number(row.review_count ?? 0),
    featured: Boolean(row.featured),
    isNew: Boolean(row.is_new),
    tags: Array.isArray(row.tags) ? (row.tags as string[]) : [],
    compatibleModels: Array.isArray(row.compatible_models)
      ? (row.compatible_models as string[])
      : [],
    compatibilityMatrix: Array.isArray(row.compatibility_matrix)
      ? (row.compatibility_matrix as Product['compatibilityMatrix'])
      : [],
    variants: (row.variants as Product['variants']) ?? undefined,
    images: Array.isArray(row.images) ? (row.images as string[]) : [],
    shortDescription: String(row.short_description ?? ''),
    description: String(row.description ?? ''),
    specs: Array.isArray(row.specs) ? (row.specs as Product['specs']) : [],
    reviews: Array.isArray(row.reviews) ? (row.reviews as Product['reviews']) : [],
  };
}

function rowToOrder(row: Record<string, unknown>) {
  return {
    orderNumber: String(row.order_number ?? ''),
    createdAt: String(row.created_at_label ?? ''),
    customerName: String(row.customer_name ?? ''),
    email: String(row.email ?? ''),
    phone: String(row.phone ?? ''),
    city: String(row.city ?? ''),
    address: String(row.address ?? ''),
    notes: row.notes ? String(row.notes) : undefined,
    shippingLabel: String(row.shipping_label ?? ''),
    paymentLabel: String(row.payment_label ?? ''),
    subtotal: Number(row.subtotal ?? 0),
    discount: Number(row.discount ?? 0),
    shippingCost: Number(row.shipping_cost ?? 0),
    total: Number(row.total ?? 0),
    itemsCount: Number(row.items_count ?? 0),
    items: Array.isArray(row.items) ? row.items : [],
    status: VALID_STATUSES.has(String(row.status)) ? String(row.status) : 'Pendiente',
    whatsappUrl: String(row.whatsapp_url ?? ''),
  };
}

function sanitizeProduct(raw: Record<string, unknown>, existing?: Product): Product | null {
  const name = clampString(raw.name ?? existing?.name, 160);
  const sku = clampString(raw.sku ?? existing?.sku, 64);
  const slug = clampString(raw.slug ?? existing?.slug, 180);
  const categorySlug = clampString(raw.categorySlug ?? existing?.categorySlug, 64, 'filtros');
  const price = Number(raw.price ?? existing?.price);
  const stock = Math.max(0, Math.min(100000, Math.floor(Number(raw.stock ?? existing?.stock ?? 0))));

  if (!name || !sku || !slug || !Number.isFinite(price) || price <= 0 || price > 1000000) {
    return null;
  }

  const rawOrig = raw.originalPrice !== undefined ? raw.originalPrice : existing?.originalPrice;
  const parsedOrig = rawOrig != null && rawOrig !== '' ? Number(rawOrig) : undefined;
  const originalPrice =
    parsedOrig && Number.isFinite(parsedOrig) && parsedOrig > price
      ? Number(parsedOrig.toFixed(2))
      : undefined;

  const discountPercent = originalPrice
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : undefined;

  const rawImages = Array.isArray(raw.images)
    ? raw.images.filter((u): u is string => typeof u === 'string' && isSafeImageUrl(u)).slice(0, 6)
    : existing?.images ?? [];

  const images =
    rawImages.length > 0 ? rawImages : ['/src/assets/images/prod_filtro_aire_1795812473187.jpg'];

  const brandCandidate = clampString(raw.brand ?? existing?.brand, 40, 'Suzuki Original');
  const brand = (VALID_BRANDS.has(brandCandidate)
    ? brandCandidate
    : 'Suzuki Original') as Product['brand'];

  const compatibleModels = Array.isArray(raw.compatibleModels)
    ? raw.compatibleModels
        .filter((m): m is string => typeof m === 'string')
        .map((m) => m.trim().slice(0, 40))
        .filter(Boolean)
        .slice(0, 20)
    : existing?.compatibleModels ?? ['GSX-R600'];

  const tags = Array.isArray(raw.tags)
    ? raw.tags
        .filter((t): t is string => typeof t === 'string')
        .map((t) => t.trim().slice(0, 40))
        .filter(Boolean)
        .slice(0, 12)
    : existing?.tags ?? ['Original OEM'];

  const specs = Array.isArray(raw.specs)
    ? raw.specs
        .filter(
          (s): s is { label: string; value: string } =>
            typeof s === 'object' &&
            s !== null &&
            typeof s.label === 'string' &&
            typeof s.value === 'string'
        )
        .map((s) => ({
          label: s.label.trim().slice(0, 60),
          value: s.value.trim().slice(0, 160),
        }))
        .filter((s) => s.label && s.value)
        .slice(0, 20)
    : existing?.specs ?? [{ label: 'Marca', value: brand }];

  return {
    id: clampString(raw.id ?? existing?.id, 80) || `prod-${Date.now()}`,
    slug,
    name,
    shortCompatibility: clampString(
      raw.shortCompatibility ?? existing?.shortCompatibility,
      120,
      compatibleModels.slice(0, 2).join(' / ')
    ),
    categorySlug,
    subcategory: clampString(raw.subcategory ?? existing?.subcategory, 80, 'General'),
    brand,
    price: Number(price.toFixed(2)),
    originalPrice,
    discountPercent,
    sku,
    stock,
    rating: existing?.rating ?? 4.9,
    reviewCount: existing?.reviewCount ?? 1,
    featured:
      raw.featured !== undefined ? Boolean(raw.featured) : Boolean(existing?.featured),
    isNew: raw.isNew !== undefined ? Boolean(raw.isNew) : Boolean(existing?.isNew),
    tags,
    compatibleModels,
    compatibilityMatrix: Array.isArray(raw.compatibilityMatrix)
      ? (raw.compatibilityMatrix as Product['compatibilityMatrix']).slice(0, 20)
      : existing?.compatibilityMatrix ??
        compatibleModels.map((model) => ({ model, yearFrom: 2012, yearTo: 2026 })),
    variants: existing?.variants,
    images,
    shortDescription: clampString(raw.shortDescription ?? existing?.shortDescription, 300),
    description: clampString(raw.description ?? existing?.description, 2500),
    specs,
    reviews: existing?.reviews ?? [],
  };
}

// ============================================================================
// Shared Express Router (used by both local server.ts AND Netlify Function)
// ============================================================================
export function createApiRouter(): Router {
  const router = express.Router();

  // Health & public config
  router.get('/settings', async (_req, res) => {
    try {
      let wa = await getSetting('whatsapp_number');
      if (!wa || wa === '584125558490' || wa === '584129204872') {
        wa = DEFAULT_WHATSAPP;
        try {
          await setSetting('whatsapp_number', DEFAULT_WHATSAPP);
        } catch {
          // Ignore write errors if table doesn't exist yet
        }
      }
      res.json({
        whatsappNumber: wa,
        supabaseConfigured: isSupabaseConfigured(),
      });
    } catch {
      res.json({
        whatsappNumber: memoryWhatsappNumber,
        supabaseConfigured: isSupabaseConfigured(),
      });
    }
  });

  // Admin Auth Status (never exposes secrets)
  router.get('/admin/status', async (req, res) => {
    try {
      const envPass = getEnvAdminPassword();
      const storedHash = envPass ? null : await getSetting('admin_password_hash');
      const authHeader = req.headers.authorization;
      const authenticated =
        typeof authHeader === 'string' &&
        authHeader.startsWith('Bearer ') &&
        verifyAdminToken(authHeader.slice('Bearer '.length).trim());

      res.json({
        supabaseConfigured: isSupabaseConfigured(),
        adminViaEnv: Boolean(envPass),
        needsInitialSetup: !envPass && !storedHash,
        authenticated,
      });
    } catch {
      res.status(500).json({ error: 'No se pudo consultar el estado del panel.' });
    }
  });

  // One-time initial admin password setup (only available when ADMIN_PASSWORD env is unset and unclaimed)
  router.post('/admin/setup', async (req, res) => {
    if (getEnvAdminPassword()) {
      return res.status(403).json({
        error: 'La contraseña de administrador ya está configurada.',
      });
    }
    if (claimLockInProgress) {
      return res.status(409).json({ error: 'Configuración en curso. Intenta de nuevo.' });
    }

    claimLockInProgress = true;
    try {
      const existingHash = await getSetting('admin_password_hash');
      if (existingHash) {
        return res.status(403).json({
          error: 'La contraseña inicial ya fue configurada. Inicia sesión normalmente.',
        });
      }

      const password = typeof req.body?.password === 'string' ? req.body.password.trim() : '';
      if (password.length < 8 || password.length > 128) {
        return res.status(400).json({
          error: 'La contraseña debe tener entre 8 y 128 caracteres.',
        });
      }

      const hashed = hashPasswordScrypt(password);
      try {
        await setSetting('admin_password_hash', hashed);
      } catch {
        memoryAdminHash = hashed;
      }

      const token = signAdminToken();
      return res.status(201).json({ token });
    } finally {
      claimLockInProgress = false;
    }
  });

  // Admin Login
  router.post('/admin/login', async (req, res) => {
    const username =
      typeof req.body?.username === 'string' ? req.body.username.trim().toLowerCase() : '';
    const password = typeof req.body?.password === 'string' ? req.body.password.trim() : '';

    if (!safeStringEqual(username, getEnvAdminUsername()) || !password) {
      return res.status(401).json({ error: 'Usuario o contraseña incorrectos.' });
    }

    const envPass = getEnvAdminPassword();
    if (envPass) {
      if (!safeStringEqual(password, envPass)) {
        return res.status(401).json({ error: 'Usuario o contraseña incorrectos.' });
      }
      return res.json({ token: signAdminToken() });
    }

    const storedHash = await getSetting('admin_password_hash');
    if (!storedHash) {
      return res.status(409).json({
        error: 'Primero debes definir una contraseña inicial de administrador.',
        needsInitialSetup: true,
      });
    }

    if (!verifyPasswordScrypt(password, storedHash)) {
      return res.status(401).json({ error: 'Usuario o contraseña incorrectos.' });
    }

    return res.json({ token: signAdminToken() });
  });

  // ============================================================================
  // Categories API (Public Read, Admin-Protected Write)
  // ============================================================================
  router.get('/categories', async (_req, res) => {
    const supabase = getSupabase();
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('categories')
          .select('*')
          .order('sort_order', { ascending: true })
          .order('name', { ascending: true });

        if (!error && Array.isArray(data)) {
          return res.json({
            categories: data.map((row) => rowToCategory(row as Record<string, unknown>)),
            source: 'supabase',
          });
        }
      } catch {
        // fall back to local only if Supabase is unreachable
      }
    }
    return res.json({ categories: memoryCategories, source: 'local' });
  });

  router.post('/categories', requireAdmin, async (req, res) => {
    const sanitized = sanitizeCategory(req.body ?? {});
    if (!sanitized) {
      return res.status(400).json({ error: 'Datos de categoría inválidos.' });
    }

    const supabase = getSupabase();
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('categories')
          .insert(categoryToRow(sanitized, 99))
          .select()
          .single();
        if (error) {
          console.error('Supabase POST /api/categories error:', error.message);
          return res.status(502).json({
            error: 'No se pudo crear la categoría. Verifica que el identificador no esté repetido.',
          });
        }
        return res.status(201).json({
          category: rowToCategory(data as Record<string, unknown>),
          source: 'supabase',
        });
      } catch {
        return res.status(502).json({ error: 'Error de conexión. Intenta de nuevo.' });
      }
    }

    if (memoryCategories.some((c) => c.slug === sanitized.slug)) {
      return res.status(409).json({ error: 'Ya existe una categoría con ese slug.' });
    }
    memoryCategories = [...memoryCategories, sanitized];
    return res.status(201).json({ category: sanitized, source: 'local' });
  });

  router.put('/categories/:slug', requireAdmin, async (req, res) => {
    const slug = clampString(req.params.slug, 80);
    if (!slug) return res.status(400).json({ error: 'Slug inválido.' });

    const supabase = getSupabase();
    if (supabase) {
      try {
        const { data: currentRow, error: fetchErr } = await supabase
          .from('categories')
          .select('*')
          .eq('slug', slug)
          .maybeSingle();

        if (fetchErr || !currentRow) {
          return res.status(404).json({ error: 'Categoría no encontrada.' });
        }

        const existing = rowToCategory(currentRow as Record<string, unknown>);
        const sanitized = sanitizeCategory({ ...req.body, slug }, existing);
        if (!sanitized) {
          return res.status(400).json({ error: 'Datos de categoría inválidos.' });
        }

        const { data, error } = await supabase
          .from('categories')
          .update({
            name: sanitized.name,
            short_name: sanitized.shortName,
            description: sanitized.description,
            image: sanitized.image,
            subcategories: sanitized.subcategories,
            updated_at: new Date().toISOString(),
          })
          .eq('slug', slug)
          .select()
          .single();

        if (error) {
          return res.status(502).json({ error: 'No se pudo actualizar la categoría.' });
        }
        return res.json({
          category: rowToCategory(data as Record<string, unknown>),
          source: 'supabase',
        });
      } catch {
        return res.status(502).json({ error: 'Error de conexión. Intenta de nuevo.' });
      }
    }

    const existing = memoryCategories.find((c) => c.slug === slug);
    if (!existing) return res.status(404).json({ error: 'Categoría no encontrada.' });
    const sanitized = sanitizeCategory({ ...req.body, slug }, existing);
    if (!sanitized) return res.status(400).json({ error: 'Datos inválidos.' });

    memoryCategories = memoryCategories.map((c) => (c.slug === slug ? sanitized : c));
    return res.json({ category: sanitized, source: 'local' });
  });

  router.delete('/categories/:slug', requireAdmin, async (req, res) => {
    const slug = clampString(req.params.slug, 80);
    if (!slug) return res.status(400).json({ error: 'Slug inválido.' });

    const supabase = getSupabase();
    if (supabase) {
      try {
        const { error } = await supabase.from('categories').delete().eq('slug', slug);
        if (error) {
          return res.status(502).json({ error: 'No se pudo eliminar la categoría.' });
        }
        return res.json({ ok: true, source: 'supabase' });
      } catch {
        return res.status(502).json({ error: 'Error de conexión. Intenta de nuevo.' });
      }
    }

    memoryCategories = memoryCategories.filter((c) => c.slug !== slug);
    return res.json({ ok: true, source: 'local' });
  });

  // ============================================================================
  // Products API (Public Read, Admin-Protected Write)
  // ============================================================================
  router.get('/products', async (_req, res) => {
    const supabase = getSupabase();
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .order('created_at', { ascending: false });

        if (!error && Array.isArray(data)) {
          if (data.length > 0) {
            return res.json({
              products: data.map((row) => rowToProduct(row as Record<string, unknown>)),
              source: 'supabase',
            });
          }
          return res.json({ products: [], source: 'supabase', empty: true });
        }
        console.error('Supabase GET /api/products error:', error?.message);
        return res.json({
          products: memoryProducts,
          source: 'local',
          tableMissing: true,
        });
      } catch (err) {
        console.error('Supabase GET /api/products exception:', err);
        return res.json({ products: memoryProducts, source: 'local' });
      }
    }

    return res.json({ products: memoryProducts, source: 'local' });
  });

  router.post('/products', requireAdmin, async (req, res) => {
    const sanitized = sanitizeProduct(req.body ?? {});
    if (!sanitized) {
      return res.status(400).json({ error: 'Datos de producto inválidos.' });
    }

    const supabase = getSupabase();
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('products')
          .insert(productToRow(sanitized))
          .select()
          .single();

        if (error) {
          console.error('Supabase POST /api/products error:', error.message);
          return res.status(502).json({
            error: 'No se pudo guardar el producto.',
          });
        }
        return res.status(201).json({
          product: rowToProduct(data as Record<string, unknown>),
          source: 'supabase',
        });
      } catch {
        return res.status(502).json({ error: 'Error de conexión. Intenta de nuevo.' });
      }
    }

    memoryProducts = [sanitized, ...memoryProducts];
    return res.status(201).json({ product: sanitized, source: 'local' });
  });

  // Seed initial 7 categories + 26 Suzuki catalog items into Supabase
  router.post('/products/seed', requireAdmin, async (_req, res) => {
    const supabase = getSupabase();
    if (supabase) {
      try {
        const catRows = CATEGORIES.map((c, idx) => categoryToRow(c, idx + 1));
        await supabase.from('categories').upsert(catRows, { onConflict: 'slug' });

        const rows = PRODUCTS.map((p) => productToRow(p));
        const { error } = await supabase
          .from('products')
          .upsert(rows, { onConflict: 'id' });

        if (error) {
          console.error('Supabase seed error:', error.message);
          return res.status(502).json({
            error: 'No se pudo actualizar el catálogo.',
          });
        }

        const [prodRes, catRes] = await Promise.all([
          supabase.from('products').select('*').order('created_at', { ascending: false }),
          supabase
            .from('categories')
            .select('*')
            .order('sort_order', { ascending: true })
            .order('name', { ascending: true }),
        ]);

        return res.json({
          products: (prodRes.data ?? []).map((row) => rowToProduct(row as Record<string, unknown>)),
          categories: (catRes.data ?? []).map((row) => rowToCategory(row as Record<string, unknown>)),
          source: 'supabase',
        });
      } catch {
        return res.status(502).json({ error: 'No se pudo actualizar el catálogo.' });
      }
    }

    memoryCategories = [...CATEGORIES];
    memoryProducts = [...PRODUCTS];
    return res.json({
      products: memoryProducts,
      categories: memoryCategories,
      source: 'local',
    });
  });

  router.put('/products/:id', requireAdmin, async (req, res) => {
    const id = clampString(req.params.id, 80);
    if (!id) return res.status(400).json({ error: 'ID inválido.' });

    const supabase = getSupabase();
    if (supabase) {
      try {
        const { data: currentRow, error: fetchErr } = await supabase
          .from('products')
          .select('*')
          .eq('id', id)
          .maybeSingle();

        if (fetchErr || !currentRow) {
          return res.status(404).json({ error: 'Producto no encontrado.' });
        }

        const existing = rowToProduct(currentRow as Record<string, unknown>);
        const sanitized = sanitizeProduct({ ...req.body, id }, existing);
        if (!sanitized) {
          return res.status(400).json({ error: 'Datos de actualización inválidos.' });
        }

        const { data, error } = await supabase
          .from('products')
          .update(productToRow(sanitized))
          .eq('id', id)
          .select()
          .single();

        if (error) {
          console.error('Supabase PUT /api/products error:', error.message);
          return res.status(502).json({ error: 'No se pudo actualizar el producto.' });
        }

        return res.json({
          product: rowToProduct(data as Record<string, unknown>),
          source: 'supabase',
        });
      } catch {
        return res.status(502).json({ error: 'Error de conexión. Intenta de nuevo.' });
      }
    }

    const existing = memoryProducts.find((p) => p.id === id);
    if (!existing) return res.status(404).json({ error: 'Producto no encontrado.' });
    const sanitized = sanitizeProduct({ ...req.body, id }, existing);
    if (!sanitized) return res.status(400).json({ error: 'Datos inválidos.' });

    memoryProducts = memoryProducts.map((p) => (p.id === id ? sanitized : p));
    return res.json({ product: sanitized, source: 'local' });
  });

  router.delete('/products/:id', requireAdmin, async (req, res) => {
    const id = clampString(req.params.id, 80);
    if (!id) return res.status(400).json({ error: 'ID inválido.' });

    const supabase = getSupabase();
    if (supabase) {
      try {
        const { error } = await supabase.from('products').delete().eq('id', id);
        if (error) {
          console.error('Supabase DELETE /api/products error:', error.message);
          return res.status(502).json({ error: 'No se pudo eliminar el producto.' });
        }
        return res.json({ ok: true, source: 'supabase' });
      } catch {
        return res.status(502).json({ error: 'Error de conexión. Intenta de nuevo.' });
      }
    }

    memoryProducts = memoryProducts.filter((p) => p.id !== id);
    return res.json({ ok: true, source: 'local' });
  });

  // Public Review Submission (persists directly into Supabase products.reviews)
  router.post('/products/:id/reviews', async (req, res) => {
    const id = clampString(req.params.id, 80);
    const author = clampString(req.body?.author, 80);
    const title = clampString(req.body?.title, 120, 'Excelente repuesto Suzuki');
    const comment = clampString(req.body?.comment, 800);
    const bikeModel = req.body?.bikeModel ? clampString(req.body.bikeModel, 60) : undefined;
    const rating = Math.max(1, Math.min(5, Math.round(Number(req.body?.rating ?? 5))));

    if (!id || !author || !comment) {
      return res.status(400).json({ error: 'Completa tu nombre y comentario.' });
    }

    const newReview = {
      id: `rev-${Date.now()}`,
      author,
      bikeModel,
      rating,
      title,
      comment,
      date: new Intl.DateTimeFormat('es-ES', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }).format(new Date()),
      verified: true,
    };

    const supabase = getSupabase();
    if (supabase) {
      try {
        const { data: currentRow, error: fetchErr } = await supabase
          .from('products')
          .select('*')
          .eq('id', id)
          .maybeSingle();

        if (fetchErr || !currentRow) {
          return res.status(404).json({ error: 'Producto no encontrado.' });
        }

        const existing = rowToProduct(currentRow as Record<string, unknown>);
        const nextReviews = [newReview, ...existing.reviews].slice(0, 100);
        const nextCount = nextReviews.length;
        const avgRating = Number(
          (nextReviews.reduce((sum, r) => sum + r.rating, 0) / Math.max(1, nextCount)).toFixed(2)
        );

        const { data, error } = await supabase
          .from('products')
          .update({
            reviews: nextReviews,
            review_count: nextCount,
            rating: avgRating,
            updated_at: new Date().toISOString(),
          })
          .eq('id', id)
          .select()
          .single();

        if (error) {
          return res.status(502).json({ error: 'No se pudo guardar la reseña.' });
        }

        return res.status(201).json({
          product: rowToProduct(data as Record<string, unknown>),
          source: 'supabase',
        });
      } catch {
        return res.status(502).json({ error: 'Error de conexión. Intenta de nuevo.' });
      }
    }

    const existing = memoryProducts.find((p) => p.id === id);
    if (!existing) return res.status(404).json({ error: 'Producto no encontrado.' });
    const nextReviews = [newReview, ...existing.reviews];
    const updated: Product = {
      ...existing,
      reviews: nextReviews,
      reviewCount: nextReviews.length,
      rating: Number(
        (nextReviews.reduce((sum, r) => sum + r.rating, 0) / nextReviews.length).toFixed(2)
      ),
    };
    memoryProducts = memoryProducts.map((p) => (p.id === id ? updated : p));
    return res.status(201).json({ product: updated, source: 'local' });
  });

  // ============================================================================
  // Orders API (Public Create, Admin Read & Status Update)
  // ============================================================================
  router.get('/orders', requireAdmin, async (_req, res) => {
    const supabase = getSupabase();
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('orders')
          .select('*')
          .order('created_at', { ascending: false });
        if (!error && Array.isArray(data)) {
          return res.json({
            orders: data.map((r) => rowToOrder(r as Record<string, unknown>)),
            source: 'supabase',
          });
        }
      } catch {
        // fallback below
      }
    }
    return res.json({ orders: memoryOrders, source: 'local' });
  });

  router.post('/orders', async (req, res) => {
    const b = req.body ?? {};
    const orderNumber = clampString(b.orderNumber, 40);
    const customerName = clampString(b.customerName, 120);
    const email = clampString(b.email, 140);
    const phone = clampString(b.phone, 40);
    const city = clampString(b.city, 120);
    const address = clampString(b.address, 260);
    const whatsappUrl = clampString(b.whatsappUrl, 3000);
    const total = Number(b.total);

    if (
      !orderNumber ||
      !customerName ||
      !email.includes('@') ||
      !phone ||
      !city ||
      !address ||
      !Number.isFinite(total) ||
      total < 0 ||
      !isSafeWhatsAppUrl(whatsappUrl)
    ) {
      return res.status(400).json({ error: 'Datos del pedido inválidos.' });
    }

    const items = Array.isArray(b.items)
      ? b.items.slice(0, 50).map((it: Record<string, unknown>) => ({
          name: clampString(it?.name, 160),
          variant: it?.variant ? clampString(it.variant, 80) : undefined,
          quantity: Math.max(1, Math.min(999, Math.floor(Number(it?.quantity ?? 1)))),
          price: Math.max(0, Number(it?.price ?? 0)),
        }))
      : [];

    const orderRow = {
      order_number: orderNumber,
      created_at_label: clampString(b.createdAt, 60),
      customer_name: customerName,
      email,
      phone,
      city,
      address,
      notes: b.notes ? clampString(b.notes, 300) : null,
      shipping_label: clampString(b.shippingLabel, 120),
      payment_label: clampString(b.paymentLabel, 80),
      subtotal: Math.max(0, Number(b.subtotal ?? total)),
      discount: Math.max(0, Number(b.discount ?? 0)),
      shipping_cost: Math.max(0, Number(b.shippingCost ?? 0)),
      total: Number(total.toFixed(2)),
      items_count: Math.max(1, Math.floor(Number(b.itemsCount ?? items.length))),
      items,
      status: 'Pendiente',
      whatsapp_url: whatsappUrl,
    };

    const supabase = getSupabase();
    if (supabase) {
      try {
        const { error } = await supabase.from('orders').insert(orderRow);
        if (!error) {
          return res.status(201).json({ order: rowToOrder(orderRow), source: 'supabase' });
        }
        console.error('Supabase POST /api/orders error:', error.message);
      } catch {
        // fall back below so customer order isn't blocked
      }
    }

    const mapped = rowToOrder(orderRow);
    memoryOrders = [mapped, ...memoryOrders];
    return res.status(201).json({ order: mapped, source: 'local' });
  });

  router.patch('/orders/:orderNumber', requireAdmin, async (req, res) => {
    const orderNumber = clampString(req.params.orderNumber, 40);
    const status = clampString(req.body?.status, 30);

    if (!orderNumber || !VALID_STATUSES.has(status)) {
      return res.status(400).json({ error: 'Estado de pedido inválido.' });
    }

    const supabase = getSupabase();
    if (supabase) {
      try {
        const { error } = await supabase
          .from('orders')
          .update({ status })
          .eq('order_number', orderNumber);
        if (error) {
          return res.status(502).json({ error: 'No se pudo actualizar el pedido.' });
        }
        return res.json({ ok: true, status, source: 'supabase' });
      } catch {
        return res.status(502).json({ error: 'Error de conexión. Intenta de nuevo.' });
      }
    }

    memoryOrders = memoryOrders.map((o) =>
      o.orderNumber === orderNumber ? { ...o, status } : o
    );
    return res.json({ ok: true, status, source: 'local' });
  });

  // Admin Store Settings Update (WhatsApp number)
  router.put('/settings', requireAdmin, async (req, res) => {
    const rawPhone = typeof req.body?.whatsappNumber === 'string' ? req.body.whatsappNumber : '';
    const digits = rawPhone.replace(/[^\d]/g, '').slice(0, 18);
    const cleaned = digits.length === 11 && digits.startsWith('0') ? `58${digits.slice(1)}` : digits;
    if (cleaned.length < 7) {
      return res.status(400).json({ error: 'Ingresa un número de WhatsApp válido (solo dígitos).' });
    }

    try {
      await setSetting('whatsapp_number', cleaned);
      return res.json({ whatsappNumber: cleaned, supabaseConfigured: isSupabaseConfigured() });
    } catch (err) {
      return res.status(502).json({
        error: err instanceof Error ? err.message : 'No se pudo guardar la configuración.',
      });
    }
  });

  return router;
}
