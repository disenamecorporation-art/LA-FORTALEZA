import { useEffect, useMemo, useState, type ChangeEvent } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Shield,
  Package,
  Plus,
  Pencil,
  Trash2,
  Search,
  LogOut,
  Star,
  AlertTriangle,
  CheckCircle2,
  X,
  Upload,
  ExternalLink,
  MessageCircle,
  ShoppingBag,
  Settings,
  Lock,
  Sparkles,
  KeyRound,
  Layers,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { type Category } from '../data/categories';
import {
  PRODUCT_BRANDS,
  type Product,
} from '../data/products';
import { PRODUCT_IMAGES } from '../data/images';
import { useStore, type OrderStatus } from '../store/useStore';
import { usePageMeta } from '../hooks/usePageMeta';

type AdminTab = 'productos' | 'categorias' | 'pedidos' | 'configuracion';

interface CategoryFormState {
  name: string;
  slug: string;
  shortName: string;
  description: string;
  image: string;
  subcategoriesText: string;
}

interface ProductFormState {
  name: string;
  sku: string;
  categorySlug: string;
  subcategory: string;
  brand: Product['brand'];
  price: string;
  originalPrice: string;
  stock: string;
  image: string;
  shortDescription: string;
  description: string;
  featured: boolean;
  isNew: boolean;
  specs: { label: string; value: string }[];
}

const IMAGE_PRESETS: { label: string; url: string }[] = [
  { label: 'Filtro de Aire', url: PRODUCT_IMAGES.filtroAire },
  { label: 'Pastillas de Freno', url: PRODUCT_IMAGES.pastillasFreno },
  { label: 'Kit de Arrastre', url: PRODUCT_IMAGES.kitArrastre },
  { label: 'Bujía NGK', url: PRODUCT_IMAGES.bujiaNGK },
  { label: 'Aceite ECSTAR', url: PRODUCT_IMAGES.aceiteBidon },
  { label: 'Disco de Freno', url: PRODUCT_IMAGES.discoFreno },
  { label: 'Filtro de Aceite', url: PRODUCT_IMAGES.filtroAceite },
  { label: 'Batería AGM', url: PRODUCT_IMAGES.bateriaAGM },
  { label: 'Faro LED', url: PRODUCT_IMAGES.faroLED },
  { label: 'Kit Embrague', url: PRODUCT_IMAGES.embragueKit },
];

const ORDER_STATUSES: OrderStatus[] = ['Pendiente', 'Confirmado', 'Enviado', 'Entregado'];

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}

function createEmptyForm(categories: Category[]): ProductFormState {
  const firstCat = categories[0];
  return {
    name: '',
    sku: `SZK-${Math.floor(10000 + Math.random() * 89999)}`,
    categorySlug: firstCat?.slug ?? 'filtros',
    subcategory: firstCat?.subcategories[0] ?? 'General',
    brand: 'Suzuki Original',
    price: '',
    originalPrice: '',
    stock: '12',
    image: PRODUCT_IMAGES.filtroAire,
    shortDescription: '',
    description: '',
    featured: false,
    isNew: true,
    specs: [
      { label: 'Origen', value: 'Japón / OEM Suzuki' },
      { label: 'Garantía', value: '6 meses contra defecto de fábrica' },
    ],
  };
}

function createEmptyCategoryForm(): CategoryFormState {
  return {
    name: '',
    slug: '',
    shortName: '',
    description: '',
    image: PRODUCT_IMAGES.filtroAire,
    subcategoriesText: 'General',
  };
}

function categoryToForm(c: Category): CategoryFormState {
  return {
    name: c.name,
    slug: c.slug,
    shortName: c.shortName.replace(/\n/g, ' '),
    description: c.description,
    image: c.image || PRODUCT_IMAGES.filtroAire,
    subcategoriesText: c.subcategories.join(', '),
  };
}

function productToForm(p: Product): ProductFormState {
  return {
    name: p.name,
    sku: p.sku,
    categorySlug: p.categorySlug,
    subcategory: p.subcategory,
    brand: p.brand,
    price: String(p.price),
    originalPrice: p.originalPrice ? String(p.originalPrice) : '',
    stock: String(p.stock),
    image: p.images[0] ?? PRODUCT_IMAGES.filtroAire,
    shortDescription: p.shortDescription,
    description: p.description,
    featured: p.featured,
    isNew: Boolean(p.isNew),
    specs:
      p.specs.length > 0
        ? p.specs.map((s) => ({ ...s }))
        : [{ label: 'Garantía', value: 'Original Suzuki' }],
  };
}

export function AdminPage() {
  usePageMeta('Panel Administrador', 'Gestiona productos, categorías y pedidos en LA FORTALEZA.');

  const products = useStore((s) => s.products);
  const categories = useStore((s) => s.categories);
  const orders = useStore((s) => s.orders);
  const whatsappNumber = useStore((s) => s.whatsappNumber);
  const adminAuthenticated = useStore((s) => s.adminAuthenticated);
  const needsInitialSetup = useStore((s) => s.needsInitialSetup);

  const fetchAdminStatus = useStore((s) => s.fetchAdminStatus);
  const setupInitialAdmin = useStore((s) => s.setupInitialAdmin);
  const loginAdmin = useStore((s) => s.loginAdmin);
  const logoutAdmin = useStore((s) => s.logoutAdmin);
  const addProduct = useStore((s) => s.addProduct);
  const updateProduct = useStore((s) => s.updateProduct);
  const deleteProduct = useStore((s) => s.deleteProduct);
  const addCategory = useStore((s) => s.addCategory);
  const updateCategory = useStore((s) => s.updateCategory);
  const deleteCategory = useStore((s) => s.deleteCategory);
  const updateOrderStatus = useStore((s) => s.updateOrderStatus);
  const setWhatsappNumber = useStore((s) => s.setWhatsappNumber);
  const addToast = useStore((s) => s.addToast);

  useEffect(() => {
    void fetchAdminStatus();
  }, [fetchAdminStatus]);

  useEffect(() => {
    setWaDraft(whatsappNumber);
  }, [whatsappNumber]);

  // Login / Initial Setup state
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [authSubmitting, setAuthSubmitting] = useState(false);

  // Dashboard UI state
  const [activeTab, setActiveTab] = useState<AdminTab>('productos');
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [stockFilter, setStockFilter] = useState<'all' | 'ok' | 'low' | 'out'>('all');

  // Product modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ProductFormState>(() => createEmptyForm(categories));
  const [formError, setFormError] = useState('');
  const [savingProduct, setSavingProduct] = useState(false);

  // Category modal state
  const [catModalOpen, setCatModalOpen] = useState(false);
  const [editingCategorySlug, setEditingCategorySlug] = useState<string | null>(null);
  const [catForm, setCatForm] = useState<CategoryFormState>(createEmptyCategoryForm);
  const [catSlugTouched, setCatSlugTouched] = useState(false);
  const [catFormError, setCatFormError] = useState('');
  const [savingCategory, setSavingCategory] = useState(false);
  const [confirmDeleteCategory, setConfirmDeleteCategory] = useState<Category | null>(null);

  // Delete confirm modal state
  const [confirmDeleteProduct, setConfirmDeleteProduct] = useState<Product | null>(null);

  // WhatsApp draft state
  const [waDraft, setWaDraft] = useState(whatsappNumber);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (catFilter !== 'all' && p.categorySlug !== catFilter) return false;
      if (stockFilter === 'out' && p.stock > 0) return false;
      if (stockFilter === 'low' && (p.stock === 0 || p.stock > 5)) return false;
      if (stockFilter === 'ok' && p.stock <= 5) return false;
      if (q) {
        const hay = `${p.name} ${p.sku} ${p.brand} ${p.categorySlug}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [products, search, catFilter, stockFilter]);

  const stats = useMemo(() => {
    const total = products.length;
    const inStock = products.filter((p) => p.stock > 0).length;
    const lowOrOut = products.filter((p) => p.stock <= 5).length;
    const inventoryValue = products.reduce((sum, p) => sum + p.price * p.stock, 0);
    return { total, inStock, lowOrOut, inventoryValue };
  }, [products]);

  const handleInitialSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.trim().length < 8) {
      setLoginError('La contraseña debe tener al menos 8 caracteres.');
      return;
    }
    if (password !== confirmPassword) {
      setLoginError('Las contraseñas no coinciden.');
      return;
    }
    setAuthSubmitting(true);
    const res = await setupInitialAdmin(password);
    setAuthSubmitting(false);
    if (!res.ok) {
      setLoginError(res.error || 'No se pudo configurar la contraseña.');
    } else {
      setLoginError('');
      setPassword('');
      setConfirmPassword('');
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthSubmitting(true);
    const res = await loginAdmin(username, password);
    setAuthSubmitting(false);
    if (!res.ok) {
      setLoginError(res.error || 'Usuario o contraseña incorrectos.');
    } else {
      setLoginError('');
      setPassword('');
    }
  };

  const openCreateModal = () => {
    setEditingId(null);
    setForm(createEmptyForm(categories));
    setFormError('');
    setModalOpen(true);
  };

  const openEditModal = (product: Product) => {
    setEditingId(product.id);
    setForm(productToForm(product));
    setFormError('');
    setModalOpen(true);
  };

  const handleCategoryChange = (slug: string) => {
    const cat = categories.find((c) => c.slug === slug);
    setForm((prev) => ({
      ...prev,
      categorySlug: slug,
      subcategory: cat?.subcategories[0] ?? 'General',
    }));
  };

  const openCreateCategoryModal = () => {
    setEditingCategorySlug(null);
    setCatForm(createEmptyCategoryForm());
    setCatSlugTouched(false);
    setCatFormError('');
    setCatModalOpen(true);
  };

  const openEditCategoryModal = (cat: Category) => {
    setEditingCategorySlug(cat.slug);
    setCatForm(categoryToForm(cat));
    setCatSlugTouched(true);
    setCatFormError('');
    setCatModalOpen(true);
  };

  const handleCategoryImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      addToast('Selecciona un archivo de imagen válido.', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCatForm((prev) => ({ ...prev, image: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = catForm.name.trim();
    const cleanSlug = slugify(catForm.slug.trim() || cleanName);
    if (!cleanName) {
      setCatFormError('Ingresa el nombre de la categoría.');
      return;
    }
    if (!cleanSlug) {
      setCatFormError('Ingresa un slug válido (solo letras y números).');
      return;
    }

    const parsedSubs = catForm.subcategoriesText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const payload: Category = {
      slug: editingCategorySlug ?? cleanSlug,
      name: cleanName,
      shortName: catForm.shortName.trim() || cleanName,
      description:
        catForm.description.trim() ||
        `Repuestos y accesorios originales Suzuki en la categoría ${cleanName}.`,
      image: catForm.image.trim() || PRODUCT_IMAGES.filtroAire,
      subcategories: parsedSubs.length > 0 ? Array.from(new Set(parsedSubs)) : ['General'],
    };

    setSavingCategory(true);
    let ok = false;
    if (editingCategorySlug) {
      ok = await updateCategory(editingCategorySlug, payload);
    } else {
      if (categories.some((c) => c.slug === cleanSlug)) {
        setSavingCategory(false);
        setCatFormError('Ya existe una categoría con ese slug.');
        return;
      }
      ok = await addCategory(payload);
    }
    setSavingCategory(false);
    if (ok) {
      setCatModalOpen(false);
    }
  };

  const handleImageFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      addToast('Selecciona un archivo de imagen válido.', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setForm((prev) => ({ ...prev, image: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsedPrice = Number(form.price);
    const parsedOriginal = form.originalPrice ? Number(form.originalPrice) : undefined;
    const parsedStock = Math.max(0, Math.floor(Number(form.stock) || 0));

    if (!form.name.trim()) {
      setFormError('Ingresa el nombre del repuesto.');
      return;
    }
    if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) {
      setFormError('Ingresa un precio válido mayor a 0.');
      return;
    }
    if (!form.sku.trim()) {
      setFormError('Ingresa un código SKU.');
      return;
    }

    const discountPercent =
      parsedOriginal && parsedOriginal > parsedPrice
        ? Math.round(((parsedOriginal - parsedPrice) / parsedOriginal) * 100)
        : undefined;

    const cleanSpecs = form.specs
      .map((s) => ({ label: s.label.trim(), value: s.value.trim() }))
      .filter((s) => s.label && s.value);

    const tags: string[] = [];
    if (form.brand === 'Suzuki Original') tags.push('Original OEM');
    if (discountPercent) tags.push('Oferta');
    if (form.featured) tags.push('Alto Rendimiento');

    setSavingProduct(true);
    let ok = false;

    if (editingId) {
      const existing = products.find((p) => p.id === editingId);
      ok = await updateProduct(editingId, {
        name: form.name.trim(),
        sku: form.sku.trim().toUpperCase(),
        categorySlug: form.categorySlug,
        subcategory: form.subcategory.trim() || 'General',
        brand: form.brand,
        price: Number(parsedPrice.toFixed(2)),
        originalPrice:
          parsedOriginal && parsedOriginal > parsedPrice
            ? Number(parsedOriginal.toFixed(2))
            : undefined,
        discountPercent,
        stock: parsedStock,
        shortCompatibility: '',
        compatibleModels: [],
        compatibilityMatrix: [],
        images: [form.image.trim() || PRODUCT_IMAGES.filtroAire],
        shortDescription:
          form.shortDescription.trim() ||
          `Repuesto ${form.brand} disponible en LA FORTALEZA.`,
        description:
          form.description.trim() ||
          form.shortDescription.trim() ||
          `Repuesto certificado ${form.brand} disponible en LA FORTALEZA con envío a todo el país.`,
        featured: form.featured,
        isNew: form.isNew,
        tags: existing?.tags?.length ? Array.from(new Set([...tags, ...existing.tags])) : tags,
        specs: cleanSpecs.length > 0 ? cleanSpecs : [{ label: 'Marca', value: form.brand }],
      });
    } else {
      const baseSlug = slugify(form.name.trim()) || `repuesto-${Date.now()}`;
      const uniqueSlug = products.some((p) => p.slug === baseSlug)
        ? `${baseSlug}-${Math.floor(100 + Math.random() * 899)}`
        : baseSlug;

      const newProduct: Product = {
        id: `prod-${Date.now()}`,
        slug: uniqueSlug,
        name: form.name.trim(),
        sku: form.sku.trim().toUpperCase(),
        categorySlug: form.categorySlug,
        subcategory: form.subcategory.trim() || 'General',
        brand: form.brand,
        price: Number(parsedPrice.toFixed(2)),
        originalPrice:
          parsedOriginal && parsedOriginal > parsedPrice
            ? Number(parsedOriginal.toFixed(2))
            : undefined,
        discountPercent,
        stock: parsedStock,
        rating: 4.9,
        reviewCount: 1,
        featured: form.featured,
        isNew: form.isNew,
        tags: tags.length > 0 ? tags : ['Original OEM'],
        shortCompatibility: '',
        compatibleModels: [],
        compatibilityMatrix: [],
        images: [form.image.trim() || PRODUCT_IMAGES.filtroAire],
        shortDescription:
          form.shortDescription.trim() ||
          `Repuesto ${form.brand} disponible en LA FORTALEZA.`,
        description:
          form.description.trim() ||
          form.shortDescription.trim() ||
          `Repuesto certificado ${form.brand} disponible en LA FORTALEZA con envío a todo el país.`,
        specs: cleanSpecs.length > 0 ? cleanSpecs : [{ label: 'Marca', value: form.brand }],
        reviews: [],
      };
      ok = await addProduct(newProduct);
    }

    setSavingProduct(false);
    if (ok) {
      setModalOpen(false);
    }
  };

  // ========================================================
  // ADMIN LOGIN OR FIRST-RUN SETUP GATE
  // ========================================================
  if (!adminAuthenticated) {
    return (
      <div className="min-h-[78vh] bg-gradient-to-br from-[#F6F8FC] via-white to-[#EEF4FD] flex items-center justify-center px-4 py-14">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md rounded-[28px] bg-white p-8 sm:p-9 shadow-[0_24px_60px_rgba(10,31,92,0.12)] border border-[#E5EAF3] relative overflow-hidden"
        >
          <div className="pointer-events-none absolute -top-10 -right-8 h-36 w-12 -skew-x-[25deg] bg-[#E10600]/90" />
          <div className="pointer-events-none absolute -top-10 right-6 h-36 w-7 -skew-x-[25deg] bg-[#0B3C9E]/90" />

          <div className="flex flex-col items-center text-center mb-6">
            <BrandLogo className="h-20 w-auto max-w-[170px] mb-3" />
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0A1F5C]">
              {needsInitialSetup ? (
                <>
                  Configurar <span className="text-[#0B3C9E]">Admin</span>
                </>
              ) : (
                <>
                  Panel <span className="text-[#0B3C9E]">Administrador</span>
                </>
              )}
            </h1>
            <p className="text-sm text-[#64748B] mt-1">
              {needsInitialSetup
                ? 'Crea tu contraseña inicial de administrador para gestionar tu tienda.'
                : 'Inicia sesión para gestionar productos, categorías y pedidos.'}
            </p>
          </div>

          {needsInitialSetup ? (
            <form onSubmit={handleInitialSetup} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#0A1F5C] mb-1.5">
                  Usuario
                </label>
                <input
                  type="text"
                  value="admin"
                  readOnly
                  className="w-full rounded-xl border border-[#E5EAF3] bg-[#F1F5F9] px-4 py-3 text-sm font-bold text-[#475569]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0A1F5C] mb-1.5">
                  Nueva contraseña (mínimo 8 caracteres)
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Elige una clave segura"
                  className="w-full rounded-xl border border-[#DCE4F0] bg-[#F6F8FC] px-4 py-3 text-sm text-[#0F172A] focus:bg-white focus:border-[#0B3C9E] focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0A1F5C] mb-1.5">
                  Confirmar contraseña
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Repite tu contraseña"
                  className="w-full rounded-xl border border-[#DCE4F0] bg-[#F6F8FC] px-4 py-3 text-sm text-[#0F172A] focus:bg-white focus:border-[#0B3C9E] focus:outline-none"
                  required
                />
              </div>

              {loginError && (
                <p className="text-xs font-semibold text-[#E10600] bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                  {loginError}
                </p>
              )}

              <button
                type="submit"
                disabled={authSubmitting}
                className="btn-shimmer w-full flex items-center justify-center gap-2 rounded-full bg-[#0A1F5C] py-3.5 text-sm font-extrabold text-white shadow-[0_10px_26px_rgba(10,31,92,0.28)] hover:bg-[#0B3C9E] transition-colors cursor-pointer disabled:opacity-60"
              >
                <KeyRound className="h-4 w-4" />
                {authSubmitting ? 'Guardando...' : 'Crear Clave y Entrar'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#0A1F5C] mb-1.5">
                  Usuario administrador
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin"
                  className="w-full rounded-xl border border-[#DCE4F0] bg-[#F6F8FC] px-4 py-3 text-sm text-[#0F172A] focus:bg-white focus:border-[#0B3C9E] focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0A1F5C] mb-1.5">
                  Contraseña
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full rounded-xl border border-[#DCE4F0] bg-[#F6F8FC] px-4 py-3 text-sm text-[#0F172A] focus:bg-white focus:border-[#0B3C9E] focus:outline-none"
                  required
                />
              </div>

              {loginError && (
                <p className="text-xs font-semibold text-[#E10600] bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                  {loginError}
                </p>
              )}

              <button
                type="submit"
                disabled={authSubmitting}
                className="btn-shimmer w-full flex items-center justify-center gap-2 rounded-full bg-[#0A1F5C] py-3.5 text-sm font-extrabold text-white shadow-[0_10px_26px_rgba(10,31,92,0.28)] hover:bg-[#0B3C9E] transition-colors cursor-pointer disabled:opacity-60"
              >
                <Lock className="h-4 w-4" />
                {authSubmitting ? 'Verificando...' : 'Entrar al Panel Admin'}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    );
  }

  // ========================================================
  // AUTHENTICATED ADMIN WORKSPACE
  // ========================================================
  const activeCategoryObj = categories.find((c) => c.slug === form.categorySlug);

  return (
    <div className="min-h-screen bg-[#F6F8FC] py-8 sm:py-10">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Top Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-7">
          <div>
            <div className="h-[3.5px] w-11 rounded-full bg-[#E10600] mb-2" />
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0A1F5C]">
              Panel de <span className="text-[#0B3C9E]">Administración</span>
            </h1>
            <p className="text-sm text-[#64748B] mt-1">
              Añade, edita, elimina y organiza productos, categorías y pedidos de la tienda.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={openCreateModal}
              className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-[#E10600] px-5 py-2.5 text-sm font-extrabold text-white shadow-[0_10px_24px_rgba(225,6,0,0.28)] hover:bg-[#c50500] transition-colors cursor-pointer"
            >
              <Plus className="h-4 w-4" strokeWidth={2.6} />
              Nuevo Producto
            </button>
            <button
              type="button"
              onClick={openCreateCategoryModal}
              className="inline-flex items-center gap-2 rounded-full bg-[#0A1F5C] px-5 py-2.5 text-sm font-extrabold text-white shadow-[0_10px_24px_rgba(10,31,92,0.2)] hover:bg-[#0B3C9E] transition-colors cursor-pointer"
            >
              <Layers className="h-4 w-4" />
              Nueva Categoría
            </button>
            <Link
              to="/tienda"
              className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#DCE4F0] px-4 py-2.5 text-sm font-bold text-[#0A1F5C] hover:border-[#0B3C9E] transition-colors"
            >
              <ExternalLink className="h-4 w-4" />
              Ver Tienda
            </Link>
            <button
              type="button"
              onClick={logoutAdmin}
              className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#DCE4F0] px-4 py-2.5 text-sm font-bold text-[#64748B] hover:text-[#E10600] hover:border-red-200 transition-colors cursor-pointer"
            >
              <LogOut className="h-4 w-4" />
              Salir
            </button>
          </div>
        </div>

        {/* KPI Cards Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-7">
          <div className="rounded-[22px] bg-white p-5 border border-[#E5EAF3] shadow-xs">
            <div className="flex items-center justify-between text-[#64748B] text-xs font-bold">
              <span>Total Productos</span>
              <Package className="h-4 w-4 text-[#0B3C9E]" />
            </div>
            <p className="font-display text-3xl font-extrabold text-[#0A1F5C] mt-2 tabular-nums">
              {stats.total}
            </p>
            <p className="text-xs text-emerald-600 font-semibold mt-1">
              {stats.inStock} disponibles en tienda
            </p>
          </div>

          <div className="rounded-[22px] bg-white p-5 border border-[#E5EAF3] shadow-xs">
            <div className="flex items-center justify-between text-[#64748B] text-xs font-bold">
              <span>Stock Bajo / Agotado</span>
              <AlertTriangle className="h-4 w-4 text-[#E10600]" />
            </div>
            <p className="font-display text-3xl font-extrabold text-[#0A1F5C] mt-2 tabular-nums">
              {stats.lowOrOut}
            </p>
            <p className="text-xs text-[#64748B] mt-1">Con 5 unidades o menos</p>
          </div>

          <div className="rounded-[22px] bg-white p-5 border border-[#E5EAF3] shadow-xs">
            <div className="flex items-center justify-between text-[#64748B] text-xs font-bold">
              <span>Valor Inventario</span>
              <Sparkles className="h-4 w-4 text-[#0B3C9E]" />
            </div>
            <p className="font-display text-3xl font-extrabold text-[#0B3C9E] mt-2 tabular-nums">
              ${stats.inventoryValue.toLocaleString('en-US', { maximumFractionDigits: 0 })}
            </p>
            <p className="text-xs text-[#64748B] mt-1">Stock actual valorizado</p>
          </div>

          <div className="rounded-[22px] bg-white p-5 border border-[#E5EAF3] shadow-xs">
            <div className="flex items-center justify-between text-[#64748B] text-xs font-bold">
              <span>Pedidos WhatsApp</span>
              <ShoppingBag className="h-4 w-4 text-[#25D366]" />
            </div>
            <p className="font-display text-3xl font-extrabold text-[#0A1F5C] mt-2 tabular-nums">
              {orders.length}
            </p>
            <p className="text-xs text-[#64748B] mt-1">Órdenes registradas</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          {[
            { id: 'productos' as AdminTab, label: `Inventario (${products.length})`, Icon: Package },
            { id: 'categorias' as AdminTab, label: `Categorías (${categories.length})`, Icon: Layers },
            { id: 'pedidos' as AdminTab, label: `Pedidos WhatsApp (${orders.length})`, Icon: ShoppingBag },
            { id: 'configuracion' as AdminTab, label: 'WhatsApp', Icon: Settings },
          ].map(({ id, label, Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#0A1F5C] text-white shadow-md'
                    : 'bg-white text-[#0A1F5C] border border-[#E5EAF3] hover:border-[#0B3C9E]'
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            );
          })}
        </div>

        {/* ====================================================
            TAB 1: PRODUCTS CRUD TABLE
           ==================================================== */}
        {activeTab === 'productos' && (
          <div className="rounded-[26px] bg-white border border-[#E5EAF3] shadow-fortaleza overflow-hidden">
            {/* Filters Toolbar */}
            <div className="p-4 sm:p-5 border-b border-[#E5EAF3] flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="relative flex-1 max-w-md">
                <Search className="h-4 w-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Buscar por nombre, SKU o marca..."
                  className="w-full rounded-full bg-[#F6F8FC] border border-[#DCE4F0] pl-10 pr-4 py-2.5 text-sm text-[#0F172A] focus:bg-white focus:border-[#0B3C9E] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <select
                  value={catFilter}
                  onChange={(e) => setCatFilter(e.target.value)}
                  aria-label="Filtrar por categoría"
                  className="rounded-full bg-[#F6F8FC] border border-[#DCE4F0] px-4 py-2.5 text-xs font-bold text-[#0A1F5C] focus:outline-none"
                >
                  <option value="all">Todas las categorías</option>
                  {categories.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>

                <select
                  value={stockFilter}
                  onChange={(e) => setStockFilter(e.target.value as 'all' | 'ok' | 'low' | 'out')}
                  aria-label="Filtrar por stock"
                  className="rounded-full bg-[#F6F8FC] border border-[#DCE4F0] px-4 py-2.5 text-xs font-bold text-[#0A1F5C] focus:outline-none"
                >
                  <option value="all">Todo el stock</option>
                  <option value="ok">Stock saludable (&gt;5)</option>
                  <option value="low">Stock bajo (1-5)</option>
                  <option value="out">Agotados (0)</option>
                </select>
              </div>
            </div>

            {/* Responsive Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F8FAFC] border-b border-[#E5EAF3] text-[11px] font-extrabold uppercase tracking-wider text-[#64748B]">
                    <th className="py-3.5 px-5">Producto</th>
                    <th className="py-3.5 px-4">Categoría</th>
                    <th className="py-3.5 px-4">Precio</th>
                    <th className="py-3.5 px-4">Stock</th>
                    <th className="py-3.5 px-4 text-center">Destacado</th>
                    <th className="py-3.5 px-5 text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5EAF3] text-sm">
                  {filteredProducts.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-14 text-center text-[#64748B]">
                        No se encontraron repuestos con esos filtros.
                      </td>
                    </tr>
                  ) : (
                    filteredProducts.map((product) => {
                      const catName =
                        categories.find((c) => c.slug === product.categorySlug)?.name ??
                        product.categorySlug;

                      return (
                        <tr
                          key={product.id}
                          className="hover:bg-[#F8FAFF] transition-colors"
                        >
                          <td className="py-3.5 px-5">
                            <div className="flex items-center gap-3.5 min-w-[240px]">
                              <div className="h-12 w-12 rounded-xl bg-[#F6F8FC] border border-[#E5EAF3] p-1 shrink-0 flex items-center justify-center">
                                <img
                                  src={product.images[0]}
                                  alt={product.name}
                                  className="h-full w-full object-contain"
                                />
                              </div>
                              <div className="min-w-0">
                                <Link
                                  to={`/producto/${product.slug}`}
                                  className="font-display font-bold text-[#0A1F5C] hover:text-[#0B3C9E] block truncate max-w-[260px]"
                                >
                                  {product.name}
                                </Link>
                                <p className="text-xs text-[#64748B] truncate max-w-[260px]">
                                  {product.sku} · {product.brand}
                                </p>
                              </div>
                            </div>
                          </td>

                          <td className="py-3.5 px-4 whitespace-nowrap">
                            <span className="inline-flex rounded-full bg-[#EEF4FD] px-3 py-1 text-xs font-bold text-[#0B3C9E]">
                              {catName}
                            </span>
                          </td>

                          <td className="py-3.5 px-4 whitespace-nowrap">
                            <div className="font-display font-extrabold text-[#0A1F5C] tabular-nums">
                              ${product.price.toFixed(2)}
                            </div>
                            {product.originalPrice && (
                              <div className="text-xs text-[#64748B] line-through tabular-nums">
                                ${product.originalPrice.toFixed(2)}
                              </div>
                            )}
                          </td>

                          <td className="py-3.5 px-4 whitespace-nowrap">
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  void updateProduct(product.id, {
                                    stock: Math.max(0, product.stock - 1),
                                  })
                                }
                                aria-label="Reducir stock"
                                className="h-6 w-6 rounded-lg bg-[#F1F5F9] text-[#0A1F5C] font-bold hover:bg-[#DCE9FB] cursor-pointer"
                              >
                                -
                              </button>
                              <span
                                className={`min-w-[34px] text-center font-bold text-xs px-2 py-1 rounded-full tabular-nums ${
                                  product.stock === 0
                                    ? 'bg-red-50 text-[#E10600]'
                                    : product.stock <= 5
                                      ? 'bg-amber-50 text-amber-700'
                                      : 'bg-emerald-50 text-emerald-700'
                                }`}
                              >
                                {product.stock}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  void updateProduct(product.id, { stock: product.stock + 1 })
                                }
                                aria-label="Aumentar stock"
                                className="h-6 w-6 rounded-lg bg-[#F1F5F9] text-[#0A1F5C] font-bold hover:bg-[#DCE9FB] cursor-pointer"
                              >
                                +
                              </button>
                            </div>
                          </td>

                          <td className="py-3.5 px-4 text-center">
                            <button
                              type="button"
                              onClick={() =>
                                void updateProduct(product.id, { featured: !product.featured })
                              }
                              title={
                                product.featured
                                  ? 'Quitar de Productos Destacados'
                                  : 'Mostrar en Productos Destacados'
                              }
                              className={`inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors cursor-pointer ${
                                product.featured
                                  ? 'bg-amber-50 text-amber-500'
                                  : 'bg-[#F6F8FC] text-slate-300 hover:text-amber-400'
                              }`}
                            >
                              <Star
                                className="h-4 w-4"
                                fill={product.featured ? 'currentColor' : 'none'}
                              />
                            </button>
                          </td>

                          <td className="py-3.5 px-5 text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => openEditModal(product)}
                                className="inline-flex items-center gap-1 rounded-xl bg-[#EEF4FD] px-3 py-1.5 text-xs font-bold text-[#0B3C9E] hover:bg-[#0B3C9E] hover:text-white transition-colors cursor-pointer"
                              >
                                <Pencil className="h-3.5 w-3.5" />
                                Editar
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteProduct(product)}
                                className="inline-flex items-center gap-1 rounded-xl bg-red-50 px-3 py-1.5 text-xs font-bold text-[#E10600] hover:bg-[#E10600] hover:text-white transition-colors cursor-pointer"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                                Eliminar
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ====================================================
            TAB 2: CATEGORIES CRUD
           ==================================================== */}
        {activeTab === 'categorias' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-[22px] bg-white border border-[#E5EAF3] px-5 py-4 shadow-xs">
              <div>
                <h2 className="font-display text-lg font-extrabold text-[#0A1F5C]">
                  Categorías de la Tienda ({categories.length})
                </h2>
                <p className="text-xs text-[#64748B]">
                  Los cambios aquí se reflejan al instante en la barra de categorías, menú y filtros de la tienda.
                </p>
              </div>
              <button
                type="button"
                onClick={openCreateCategoryModal}
                className="inline-flex items-center gap-2 rounded-full bg-[#0A1F5C] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#0B3C9E] transition-colors cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                Añadir Categoría
              </button>
            </div>

            {categories.length === 0 ? (
              <div className="rounded-[26px] bg-white border border-[#E5EAF3] p-12 text-center shadow-xs">
                <Layers className="h-10 w-10 text-[#0B3C9E]/40 mx-auto mb-3" />
                <h3 className="font-display text-xl font-extrabold text-[#0A1F5C]">
                  No hay categorías creadas
                </h3>
                <p className="text-sm text-[#64748B] mt-1">
                  Crea tu primera categoría para organizar el catálogo de repuestos Suzuki.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {categories.map((cat) => {
                  const productCount = products.filter((p) => p.categorySlug === cat.slug).length;
                  return (
                    <div
                      key={cat.slug}
                      className="rounded-[24px] bg-white border border-[#E5EAF3] p-5 shadow-xs hover:shadow-fortaleza transition-shadow flex flex-col justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-start gap-3.5">
                          <div className="h-14 w-14 rounded-2xl bg-[#F6F8FC] border border-[#E5EAF3] p-1.5 shrink-0 flex items-center justify-center">
                            <img
                              src={cat.image}
                              alt={cat.name}
                              className="h-full w-full object-contain"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <h3 className="font-display text-base font-extrabold text-[#0A1F5C] truncate">
                                {cat.name}
                              </h3>
                              <span className="shrink-0 rounded-full bg-[#EEF4FD] px-2.5 py-0.5 text-[11px] font-bold text-[#0B3C9E] tabular-nums">
                                {productCount} {productCount === 1 ? 'repuesto' : 'repuestos'}
                              </span>
                            </div>
                            <p className="font-mono-num text-[11px] text-[#64748B] mt-0.5">
                              /categoria/{cat.slug}
                            </p>
                            <p className="text-xs text-[#475569] mt-2 line-clamp-2">
                              {cat.description}
                            </p>
                          </div>
                        </div>

                        {cat.subcategories.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mt-4">
                            {cat.subcategories.map((sub) => (
                              <span
                                key={sub}
                                className="rounded-full bg-[#F6F8FC] border border-[#E5EAF3] px-2.5 py-0.5 text-[11px] font-semibold text-[#334155]"
                              >
                                {sub}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-[#E5EAF3]">
                        <Link
                          to={`/categoria/${cat.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#0B3C9E] hover:underline"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Ver en tienda
                        </Link>
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditCategoryModal(cat)}
                            className="inline-flex items-center gap-1 rounded-xl bg-[#EEF4FD] px-3 py-1.5 text-xs font-bold text-[#0B3C9E] hover:bg-[#0B3C9E] hover:text-white transition-colors cursor-pointer"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                            Editar
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteCategory(cat)}
                            className="inline-flex items-center gap-1 rounded-xl bg-red-50 px-3 py-1.5 text-xs font-bold text-[#E10600] hover:bg-[#E10600] hover:text-white transition-colors cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Eliminar
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ====================================================
            TAB 3: ORDERS HISTORY
           ==================================================== */}
        {activeTab === 'pedidos' && (
          <div className="space-y-4">
            {orders.length === 0 ? (
              <div className="rounded-[26px] bg-white border border-[#E5EAF3] p-12 text-center shadow-xs">
                <ShoppingBag className="h-10 w-10 text-[#0B3C9E]/40 mx-auto mb-3" />
                <h2 className="font-display text-xl font-extrabold text-[#0A1F5C]">
                  Aún no hay pedidos registrados
                </h2>
                <p className="text-sm text-[#64748B] mt-1 max-w-md mx-auto">
                  Cada vez que un cliente complete una compra y la envíe a WhatsApp, aparecerá organizada aquí con su detalle completo.
                </p>
              </div>
            ) : (
              orders.map((order) => (
                <div
                  key={order.orderNumber}
                  className="rounded-[24px] bg-white border border-[#E5EAF3] p-5 sm:p-6 shadow-xs"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5EAF3] pb-4 mb-4">
                    <div>
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <span className="font-display text-lg font-extrabold text-[#0A1F5C]">
                          Orden #{order.orderNumber}
                        </span>
                        <span className="text-xs text-[#64748B]">{order.createdAt}</span>
                      </div>
                      <p className="text-sm font-bold text-[#0B3C9E] mt-1">
                        {order.customerName} · {order.phone}
                      </p>
                      <p className="text-xs text-[#64748B]">
                        {order.city} — {order.address}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <select
                        value={order.status}
                        onChange={(e) =>
                          void updateOrderStatus(order.orderNumber, e.target.value as OrderStatus)
                        }
                        aria-label={`Estado orden ${order.orderNumber}`}
                        className="rounded-full border border-[#DCE4F0] bg-[#F6F8FC] px-3.5 py-2 text-xs font-bold text-[#0A1F5C]"
                      >
                        {ORDER_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>

                      <a
                        href={order.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#1fb858] transition-colors"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        Ver en WhatsApp
                      </a>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                    <div className="md:col-span-8 space-y-1.5">
                      {order.items.map((item, idx) => (
                        <div
                          key={`${order.orderNumber}-${idx}`}
                          className="flex items-center justify-between text-xs bg-[#F6F8FC] rounded-xl px-3.5 py-2"
                        >
                          <span className="font-bold text-[#0F172A]">
                            {item.quantity}× {item.name}
                            {item.variant ? ` (${item.variant})` : ''}
                          </span>
                          <span className="font-bold text-[#0B3C9E] tabular-nums">
                            ${(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="md:col-span-4 rounded-2xl bg-[#EEF4FD]/60 p-4 text-xs space-y-1">
                      <div className="flex justify-between">
                        <span className="text-[#64748B]">Pago:</span>
                        <span className="font-bold text-[#0A1F5C]">{order.paymentLabel}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#64748B]">Envío:</span>
                        <span className="font-bold text-[#0A1F5C]">
                          {order.shippingCost === 0 ? 'Gratis' : `$${order.shippingCost.toFixed(2)}`}
                        </span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-[#DCE9FB] text-base font-display font-extrabold text-[#0A1F5C]">
                        <span>Total:</span>
                        <span className="text-[#0B3C9E] tabular-nums">${order.total.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* ====================================================
            TAB 4: WHATSAPP SETTINGS
           ==================================================== */}
        {activeTab === 'configuracion' && (
          <div className="max-w-xl">
            <div className="rounded-[26px] bg-white border border-[#E5EAF3] p-6 sm:p-7 shadow-fortaleza">
              <div className="flex items-center gap-3 mb-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-[#25D366]">
                  <MessageCircle className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="font-display text-xl font-extrabold text-[#0A1F5C]">
                    WhatsApp de Pedidos
                  </h2>
                  <p className="text-xs text-[#64748B]">
                    Número oficial donde llegan los pedidos al completar la compra.
                  </p>
                </div>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void setWhatsappNumber(waDraft);
                }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-xs font-bold text-[#0A1F5C] mb-1.5">
                    Número de WhatsApp (código de país sin +)
                  </label>
                  <input
                    type="text"
                    value={waDraft}
                    onChange={(e) => setWaDraft(e.target.value)}
                    placeholder="Ej. 584123085281"
                    className="w-full rounded-xl border border-[#DCE4F0] bg-[#F6F8FC] px-4 py-3 text-sm font-mono-num text-[#0F172A] focus:bg-white focus:border-[#0B3C9E] focus:outline-none"
                  />
                  <p className="text-xs text-[#64748B] mt-1.5">
                    Enlace activo:{' '}
                    <span className="font-mono-num font-bold text-[#0B3C9E]">
                      https://wa.me/
                      {(() => {
                        const d = (waDraft || whatsappNumber).replace(/[^\d]/g, '');
                        return d.length === 11 && d.startsWith('0') ? `58${d.slice(1)}` : d;
                      })()}
                    </span>
                  </p>
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0A1F5C] px-6 py-3 text-sm font-extrabold text-white hover:bg-[#0B3C9E] transition-colors cursor-pointer"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Guardar Número de WhatsApp
                </button>
              </form>
            </div>
          </div>
        )}
      </div>

      {/* ======================================================
          ADD / EDIT PRODUCT MODAL
         ====================================================== */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-[95] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalOpen(false)}
              className="fixed inset-0 bg-[#0A1F5C]/55 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              className="relative z-10 w-full max-w-3xl max-h-[90vh] flex flex-col rounded-[28px] bg-white shadow-[0_28px_80px_rgba(10,31,92,0.28)] border border-[#E5EAF3] overflow-hidden"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5EAF3] bg-[#F8FAFC]">
                <div className="flex items-center gap-2.5">
                  <Shield className="h-5 w-5 text-[#E10600]" />
                  <h2 className="font-display text-xl font-extrabold text-[#0A1F5C]">
                    {editingId ? 'Editar Producto' : 'Añadir Nuevo Producto'}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Cerrar modal"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white border border-[#E5EAF3] text-[#64748B] hover:text-[#E10600] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Scrollable Form */}
              <form
                id="admin-product-form"
                onSubmit={handleSaveProduct}
                className="flex-1 overflow-y-auto p-6 space-y-5"
              >
                {formError && (
                  <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs font-bold text-[#E10600]">
                    {formError}
                  </div>
                )}

                {/* Image Preview + Upload + Presets */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center rounded-2xl bg-[#F6F8FC] border border-[#E5EAF3] p-4">
                  <div className="sm:col-span-4 flex items-center justify-center bg-white rounded-xl border border-[#E5EAF3] h-36 p-2">
                    <img
                      src={form.image}
                      alt="Vista previa"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div className="sm:col-span-8 space-y-3">
                    <div>
                      <label className="block text-xs font-bold text-[#0A1F5C] mb-1">
                        URL de la imagen del repuesto
                      </label>
                      <input
                        type="text"
                        value={form.image}
                        onChange={(e) => setForm({ ...form, image: e.target.value })}
                        placeholder="https://... o sube una foto"
                        className="w-full rounded-xl border border-[#DCE4F0] bg-white px-3.5 py-2 text-xs text-[#0F172A]"
                      />
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <label className="inline-flex items-center gap-1.5 rounded-full bg-[#0A1F5C] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#0B3C9E] cursor-pointer">
                        <Upload className="h-3.5 w-3.5" />
                        Subir desde dispositivo
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageFileUpload}
                          className="hidden"
                        />
                      </label>
                      <select
                        onChange={(e) => {
                          if (e.target.value) setForm({ ...form, image: e.target.value });
                        }}
                        defaultValue=""
                        className="rounded-full bg-white border border-[#DCE4F0] px-3 py-1.5 text-xs font-bold text-[#0A1F5C]"
                      >
                        <option value="" disabled>
                          O elegir imagen rápida...
                        </option>
                        {IMAGE_PRESETS.map((preset) => (
                          <option key={preset.label} value={preset.url}>
                            {preset.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Core Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-[#0A1F5C] mb-1">
                      Nombre del producto *
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Ej. Kit de Embrague Completo Suzuki GSX-R1000"
                      className="w-full rounded-xl border border-[#DCE4F0] bg-[#F6F8FC] px-4 py-2.5 text-sm focus:bg-white focus:border-[#0B3C9E] focus:outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0A1F5C] mb-1">
                      Código SKU *
                    </label>
                    <input
                      type="text"
                      value={form.sku}
                      onChange={(e) => setForm({ ...form, sku: e.target.value })}
                      placeholder="SZK-13780-14J00"
                      className="w-full rounded-xl border border-[#DCE4F0] bg-[#F6F8FC] px-4 py-2.5 text-sm font-mono-num focus:bg-white focus:border-[#0B3C9E] focus:outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0A1F5C] mb-1">
                      Marca *
                    </label>
                    <select
                      value={form.brand}
                      onChange={(e) =>
                        setForm({ ...form, brand: e.target.value as Product['brand'] })
                      }
                      className="w-full rounded-xl border border-[#DCE4F0] bg-[#F6F8FC] px-4 py-2.5 text-sm focus:bg-white focus:border-[#0B3C9E] focus:outline-none"
                    >
                      {PRODUCT_BRANDS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0A1F5C] mb-1">
                      Categoría *
                    </label>
                    <select
                      value={form.categorySlug}
                      onChange={(e) => handleCategoryChange(e.target.value)}
                      className="w-full rounded-xl border border-[#DCE4F0] bg-[#F6F8FC] px-4 py-2.5 text-sm focus:bg-white focus:border-[#0B3C9E] focus:outline-none"
                    >
                      {categories.map((c) => (
                        <option key={c.slug} value={c.slug}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0A1F5C] mb-1">
                      Subcategoría
                    </label>
                    <select
                      value={form.subcategory}
                      onChange={(e) => setForm({ ...form, subcategory: e.target.value })}
                      className="w-full rounded-xl border border-[#DCE4F0] bg-[#F6F8FC] px-4 py-2.5 text-sm focus:bg-white focus:border-[#0B3C9E] focus:outline-none"
                    >
                      {(activeCategoryObj?.subcategories ?? ['General']).map((sub) => (
                        <option key={sub} value={sub}>
                          {sub}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0A1F5C] mb-1">
                      Precio de venta (USD) *
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      min="0.01"
                      value={form.price}
                      onChange={(e) => setForm({ ...form, price: e.target.value })}
                      placeholder="39.99"
                      className="w-full rounded-xl border border-[#DCE4F0] bg-[#F6F8FC] px-4 py-2.5 text-sm focus:bg-white focus:border-[#0B3C9E] focus:outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0A1F5C] mb-1">
                      Precio anterior / tachado (opcional)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      value={form.originalPrice}
                      onChange={(e) => setForm({ ...form, originalPrice: e.target.value })}
                      placeholder="49.99"
                      className="w-full rounded-xl border border-[#DCE4F0] bg-[#F6F8FC] px-4 py-2.5 text-sm focus:bg-white focus:border-[#0B3C9E] focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-[#0A1F5C] mb-1">
                      Cantidad en Stock *
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={form.stock}
                      onChange={(e) => setForm({ ...form, stock: e.target.value })}
                      className="w-full rounded-xl border border-[#DCE4F0] bg-[#F6F8FC] px-4 py-2.5 text-sm focus:bg-white focus:border-[#0B3C9E] focus:outline-none"
                      required
                    />
                  </div>
                </div>

                {/* Flags */}
                <div className="flex flex-wrap items-center gap-5 pt-1">
                  <label className="inline-flex items-center gap-2 text-sm font-bold text-[#0A1F5C] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.featured}
                      onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                      className="h-4 w-4 accent-[#0B3C9E]"
                    />
                    Mostrar en Productos Destacados (Inicio)
                  </label>

                  <label className="inline-flex items-center gap-2 text-sm font-bold text-[#0A1F5C] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.isNew}
                      onChange={(e) => setForm({ ...form, isNew: e.target.checked })}
                      className="h-4 w-4 accent-[#E10600]"
                    />
                    Marcar como Nuevo
                  </label>
                </div>

                {/* Descriptions */}
                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#0A1F5C] mb-1">
                      Descripción breve
                    </label>
                    <input
                      type="text"
                      value={form.shortDescription}
                      onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
                      placeholder="Resumen de beneficios del repuesto..."
                      className="w-full rounded-xl border border-[#DCE4F0] bg-[#F6F8FC] px-4 py-2.5 text-sm focus:bg-white focus:border-[#0B3C9E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#0A1F5C] mb-1">
                      Descripción completa
                    </label>
                    <textarea
                      rows={3}
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                      placeholder="Detalles técnicos, materiales, instalación y garantía..."
                      className="w-full rounded-xl border border-[#DCE4F0] bg-[#F6F8FC] px-4 py-2.5 text-sm focus:bg-white focus:border-[#0B3C9E] focus:outline-none resize-none"
                    />
                  </div>
                </div>
              </form>

              {/* Modal Footer */}
              <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-[#E5EAF3] bg-[#F8FAFC]">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-full border border-[#CBD5E1] bg-white px-5 py-2.5 text-sm font-bold text-[#0A1F5C] hover:border-[#0B3C9E] cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  form="admin-product-form"
                  disabled={savingProduct}
                  className="btn-shimmer rounded-full bg-[#0A1F5C] px-7 py-2.5 text-sm font-extrabold text-white hover:bg-[#0B3C9E] cursor-pointer disabled:opacity-60"
                >
                  {savingProduct
                    ? 'Guardando...'
                    : editingId
                      ? 'Guardar Cambios'
                      : 'Crear Producto'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================================
          DELETE CONFIRMATION MODAL
         ====================================================== */}
      <AnimatePresence>
        {confirmDeleteProduct && (
          <div className="fixed inset-0 z-[96] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setConfirmDeleteProduct(null)}
              className="fixed inset-0 bg-[#0A1F5C]/55 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className="relative z-10 w-full max-w-md rounded-[26px] bg-white p-6 shadow-2xl border border-[#E5EAF3]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-[#E10600] mb-4">
                <Trash2 className="h-6 w-6" />
              </div>
              <h3 className="font-display text-xl font-extrabold text-[#0A1F5C]">
                ¿Eliminar este producto?
              </h3>
              <p className="text-sm text-[#64748B] mt-1.5">
                Se eliminará <strong className="text-[#0F172A]">{confirmDeleteProduct.name}</strong> ({confirmDeleteProduct.sku}) del catálogo de la tienda.
              </p>
              <div className="mt-6 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setConfirmDeleteProduct(null)}
                  className="rounded-full border border-[#CBD5E1] px-5 py-2.5 text-sm font-bold text-[#0A1F5C] cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    await deleteProduct(confirmDeleteProduct.id);
                    setConfirmDeleteProduct(null);
                  }}
                  className="rounded-full bg-[#E10600] px-6 py-2.5 text-sm font-extrabold text-white hover:bg-[#c50500] cursor-pointer"
                >
                  Sí, eliminar
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================================
          ADD / EDIT CATEGORY MODAL
         ====================================================== */}
      <AnimatePresence>
        {catModalOpen && (
          <div className="fixed inset-0 z-[95] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCatModalOpen(false)}
              className="fixed inset-0 bg-[#0A1F5C]/55 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              className="relative z-10 w-full max-w-2xl max-h-[90vh] flex flex-col rounded-[28px] bg-white shadow-[0_28px_80px_rgba(10,31,92,0.28)] border border-[#E5EAF3] overflow-hidden"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5EAF3] bg-[#F8FAFC]">
                <div className="flex items-center gap-2.5">
                  <Layers className="h-5 w-5 text-[#0B3C9E]" />
                  <h2 className="font-display text-xl font-extrabold text-[#0A1F5C]">
                    {editingCategorySlug ? 'Editar Categoría' : 'Añadir Nueva Categoría'}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setCatModalOpen(false)}
                  aria-label="Cerrar modal categoría"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white border border-[#E5EAF3] text-[#64748B] hover:text-[#E10600] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form
                id="admin-category-form"
                onSubmit={handleSaveCategory}
                className="flex-1 overflow-y-auto p-6 space-y-5"
              >
                {catFormError && (
                  <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs font-bold text-[#E10600]">
                    {catFormError}
                  </div>
                )}

                {/* Category Image Preview + Upload + Presets */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center rounded-2xl bg-[#F6F8FC] border border-[#E5EAF3] p-4">
                  <div className="sm:col-span-4 flex items-center justify-center bg-white rounded-xl border border-[#E5EAF3] h-32 p-2">
                    <img
                      src={catForm.image}
                      alt="Vista previa categoría"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div className="sm:col-span-8 space-y-3">
                    <div>
                      <label className="block text-xs font-bold text-[#0A1F5C] mb-1">
                        URL de la imagen de categoría
                      </label>
                      <input
                        type="text"
                        value={catForm.image}
                        onChange={(e) => setCatForm({ ...catForm, image: e.target.value })}
                        placeholder="https://... o sube una imagen"
                        className="w-full rounded-xl border border-[#DCE4F0] bg-white px-3.5 py-2 text-xs text-[#0F172A]"
                      />
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <label className="inline-flex items-center gap-1.5 rounded-full bg-[#0A1F5C] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#0B3C9E] cursor-pointer">
                        <Upload className="h-3.5 w-3.5" />
                        Subir imagen
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleCategoryImageUpload}
                          className="hidden"
                        />
                      </label>
                      <select
                        onChange={(e) => {
                          if (e.target.value) setCatForm({ ...catForm, image: e.target.value });
                        }}
                        defaultValue=""
                        className="rounded-full bg-white border border-[#DCE4F0] px-3 py-1.5 text-xs font-bold text-[#0A1F5C]"
                      >
                        <option value="" disabled>
                          O elegir imagen rápida...
                        </option>
                        {IMAGE_PRESETS.map((preset) => (
                          <option key={preset.label} value={preset.url}>
                            {preset.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#0A1F5C] mb-1">
                      Nombre de la categoría *
                    </label>
                    <input
                      type="text"
                      value={catForm.name}
                      onChange={(e) => {
                        const val = e.target.value;
                        setCatForm((prev) => ({
                          ...prev,
                          name: val,
                          slug: !editingCategorySlug && !catSlugTouched ? slugify(val) : prev.slug,
                          shortName: prev.shortName === prev.name || !prev.shortName ? val : prev.shortName,
                        }));
                      }}
                      placeholder="Ej. Suspensión y Dirección"
                      className="w-full rounded-xl border border-[#DCE4F0] bg-[#F6F8FC] px-4 py-2.5 text-sm focus:bg-white focus:border-[#0B3C9E] focus:outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0A1F5C] mb-1">
                      Slug URL *
                    </label>
                    <input
                      type="text"
                      value={catForm.slug}
                      readOnly={Boolean(editingCategorySlug)}
                      onChange={(e) => {
                        setCatSlugTouched(true);
                        setCatForm({ ...catForm, slug: slugify(e.target.value) });
                      }}
                      placeholder="suspension-y-direccion"
                      className={`w-full rounded-xl border border-[#DCE4F0] px-4 py-2.5 text-sm font-mono-num focus:outline-none ${
                        editingCategorySlug
                          ? 'bg-[#F1F5F9] text-[#64748B] cursor-not-allowed'
                          : 'bg-[#F6F8FC] text-[#0F172A] focus:bg-white focus:border-[#0B3C9E]'
                      }`}
                      required
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-[#0A1F5C] mb-1">
                      Nombre corto (barra circular de categorías)
                    </label>
                    <input
                      type="text"
                      value={catForm.shortName}
                      onChange={(e) => setCatForm({ ...catForm, shortName: e.target.value })}
                      placeholder="Ej. Suspensión"
                      className="w-full rounded-xl border border-[#DCE4F0] bg-[#F6F8FC] px-4 py-2.5 text-sm focus:bg-white focus:border-[#0B3C9E] focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-[#0A1F5C] mb-1">
                      Subcategorías (separadas por coma)
                    </label>
                    <input
                      type="text"
                      value={catForm.subcategoriesText}
                      onChange={(e) =>
                        setCatForm({ ...catForm, subcategoriesText: e.target.value })
                      }
                      placeholder="Amortiguadores, Retenes de Barra, Rodamientos"
                      className="w-full rounded-xl border border-[#DCE4F0] bg-[#F6F8FC] px-4 py-2.5 text-sm focus:bg-white focus:border-[#0B3C9E] focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-[#0A1F5C] mb-1">
                      Descripción
                    </label>
                    <textarea
                      rows={3}
                      value={catForm.description}
                      onChange={(e) => setCatForm({ ...catForm, description: e.target.value })}
                      placeholder="Describe los repuestos Suzuki que incluye esta categoría..."
                      className="w-full rounded-xl border border-[#DCE4F0] bg-[#F6F8FC] px-4 py-2.5 text-sm focus:bg-white focus:border-[#0B3C9E] focus:outline-none resize-none"
                    />
                  </div>
                </div>
              </form>

              <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-[#E5EAF3] bg-[#F8FAFC]">
                <button
                  type="button"
                  onClick={() => setCatModalOpen(false)}
                  className="rounded-full border border-[#CBD5E1] bg-white px-5 py-2.5 text-sm font-bold text-[#0A1F5C] hover:border-[#0B3C9E] cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  form="admin-category-form"
                  disabled={savingCategory}
                  className="btn-shimmer rounded-full bg-[#0A1F5C] px-7 py-2.5 text-sm font-extrabold text-white hover:bg-[#0B3C9E] cursor-pointer disabled:opacity-60"
                >
                  {savingCategory
                    ? 'Guardando...'
                    : editingCategorySlug
                      ? 'Guardar Cambios'
                      : 'Crear Categoría'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================================
          DELETE CATEGORY CONFIRMATION MODAL
         ====================================================== */}
      <AnimatePresence>
        {confirmDeleteCategory && (
          <div className="fixed inset-0 z-[96] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setConfirmDeleteCategory(null)}
              className="fixed inset-0 bg-[#0A1F5C]/55 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className="relative z-10 w-full max-w-md rounded-[26px] bg-white p-6 shadow-2xl border border-[#E5EAF3]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-[#E10600] mb-4">
                <Trash2 className="h-6 w-6" />
              </div>
              <h3 className="font-display text-xl font-extrabold text-[#0A1F5C]">
                ¿Eliminar esta categoría?
              </h3>
              <p className="text-sm text-[#64748B] mt-1.5">
                Se eliminará <strong className="text-[#0F172A]">{confirmDeleteCategory.name}</strong> de la barra de navegación y filtros de la tienda.
              </p>
              <div className="mt-6 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setConfirmDeleteCategory(null)}
                  className="rounded-full border border-[#CBD5E1] px-5 py-2.5 text-sm font-bold text-[#0A1F5C] cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    await deleteCategory(confirmDeleteCategory.slug);
                    setConfirmDeleteCategory(null);
                  }}
                  className="rounded-full bg-[#E10600] px-6 py-2.5 text-sm font-extrabold text-white hover:bg-[#c50500] cursor-pointer"
                >
                  Sí, eliminar
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
