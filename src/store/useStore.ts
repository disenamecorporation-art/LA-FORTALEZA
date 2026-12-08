import { create } from 'zustand';
import { type Product, type ProductReview } from '../data/products';
import { type Category } from '../data/categories';

export interface CartItem {
  key: string; // productId + variant
  productId: string;
  slug: string;
  name: string;
  shortCompatibility: string;
  image: string;
  price: number;
  variant?: string;
  quantity: number;
  maxStock: number;
}

export interface ToastItem {
  id: string;
  type: 'success' | 'info' | 'error';
  message: string;
}

export interface FlyingItemState {
  id: number;
  image: string;
  fromX: number;
  fromY: number;
}

export type OrderStatus = 'Pendiente' | 'Confirmado' | 'Enviado' | 'Entregado';

export interface StoredOrderItem {
  name: string;
  variant?: string;
  quantity: number;
  price: number;
}

export interface StoredOrder {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  email: string;
  phone: string;
  city: string;
  address: string;
  notes?: string;
  shippingLabel: string;
  paymentLabel: string;
  subtotal: number;
  discount: number;
  shippingCost: number;
  total: number;
  itemsCount: number;
  items: StoredOrderItem[];
  status: OrderStatus;
  whatsappUrl: string;
}

interface StoreState {
  categories: Category[];
  products: Product[];
  orders: StoredOrder[];
  whatsappNumber: string;

  cart: CartItem[];
  favorites: string[];
  couponCode: string | null;

  // Runtime UI & Auth state (pure in-memory, zero browser storage)
  adminToken: string | null;
  adminAuthenticated: boolean;
  supabaseConfigured: boolean;
  needsInitialSetup: boolean;
  adminViaEnv: boolean;
  catalogSource: 'supabase' | 'local';
  tableMissing: boolean;
  serverHydrated: boolean;

  miniCartOpen: boolean;
  quickViewProduct: Product | null;
  toasts: ToastItem[];
  cartPulse: number;
  flyingItem: FlyingItemState | null;

  // Backend Sync & Auth Actions
  hydrateFromServer: () => Promise<void>;
  fetchAdminStatus: () => Promise<void>;
  setupInitialAdmin: (password: string) => Promise<{ ok: boolean; error?: string }>;
  loginAdmin: (username: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  logoutAdmin: () => void;
  fetchOrders: () => Promise<void>;

  // Categories Admin Actions
  addCategory: (category: Category) => Promise<boolean>;
  updateCategory: (slug: string, updates: Partial<Category>) => Promise<boolean>;
  deleteCategory: (slug: string) => Promise<boolean>;

  // Catalog Admin Actions
  addProduct: (product: Product) => Promise<boolean>;
  updateProduct: (id: string, updates: Partial<Product>) => Promise<boolean>;
  deleteProduct: (id: string) => Promise<boolean>;
  resetCatalog: () => Promise<boolean>;

  // Orders & Settings Actions
  addOrder: (order: StoredOrder) => Promise<void>;
  updateOrderStatus: (orderNumber: string, status: OrderStatus) => Promise<void>;
  setWhatsappNumber: (phone: string) => Promise<void>;

  // Storefront Cart & UI Actions
  addToCart: (
    product: Product,
    options?: {
      quantity?: number;
      variant?: string;
      unitPrice?: number;
      openDrawer?: boolean;
      originRect?: { x: number; y: number };
    }
  ) => void;
  removeFromCart: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;

  toggleFavorite: (product: Product) => void;
  setMiniCartOpen: (open: boolean) => void;
  setQuickViewProduct: (product: Product | null) => void;

  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;

  addToast: (message: string, type?: ToastItem['type']) => void;
  dismissToast: (id: string) => void;

  addReview: (
    productId: string,
    review: Omit<ProductReview, 'id' | 'date' | 'verified'>
  ) => Promise<void>;
  clearFlyingItem: () => void;
}

export const FREE_SHIPPING_THRESHOLD = 100;
export const DEFAULT_WHATSAPP_NUMBER = '584123085281';

function authHeaders(token: string | null): HeadersInit {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
}

export const useStore = create<StoreState>((set, get) => ({
  categories: [],
  products: [],
  orders: [],
  whatsappNumber: DEFAULT_WHATSAPP_NUMBER,

  cart: [],
  favorites: [],
  couponCode: null,

  adminToken: null,
  adminAuthenticated: false,
  supabaseConfigured: false,
  needsInitialSetup: false,
  adminViaEnv: false,
  catalogSource: 'supabase',
  tableMissing: false,
  serverHydrated: false,

  miniCartOpen: false,
  quickViewProduct: null,
  toasts: [],
  cartPulse: 0,
  flyingItem: null,

  // Hydrate categories, products & public settings directly from Supabase via /api/*
  hydrateFromServer: async () => {
    try {
      const [catRes, prodRes, setRes] = await Promise.all([
        fetch('/api/categories'),
        fetch('/api/products'),
        fetch('/api/settings'),
      ]);

      if (catRes.ok) {
        const catData = await catRes.json();
        if (Array.isArray(catData.categories)) {
          set({ categories: catData.categories });
        }
      }

      if (setRes.ok) {
        const setData = await setRes.json();
        set({
          whatsappNumber: setData.whatsappNumber || DEFAULT_WHATSAPP_NUMBER,
          supabaseConfigured: Boolean(setData.supabaseConfigured),
        });
      }

      if (prodRes.ok) {
        const prodData = await prodRes.json();
        if (Array.isArray(prodData.products)) {
          set({
            products: prodData.products,
            catalogSource: prodData.source === 'supabase' ? 'supabase' : 'local',
            tableMissing: Boolean(prodData.tableMissing),
            serverHydrated: true,
          });
        } else {
          set({ serverHydrated: true });
        }
      } else {
        set({ serverHydrated: true });
      }
    } catch {
      set({ serverHydrated: true });
    }
  },

      fetchAdminStatus: async () => {
        try {
          const token = get().adminToken;
          const res = await fetch('/api/admin/status', {
            headers: token ? { Authorization: `Bearer ${token}` } : undefined,
          });
          if (!res.ok) return;
          const data = await res.json();
          set({
            supabaseConfigured: Boolean(data.supabaseConfigured),
            needsInitialSetup: Boolean(data.needsInitialSetup),
            adminViaEnv: Boolean(data.adminViaEnv),
            adminAuthenticated: Boolean(data.authenticated),
            adminToken: data.authenticated ? token : null,
          });
          if (data.authenticated) {
            await get().fetchOrders();
          }
        } catch {
          // Keep current state
        }
      },

      setupInitialAdmin: async (password) => {
        try {
          const res = await fetch('/api/admin/setup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ password }),
          });
          const data = await res.json();
          if (!res.ok) {
            const msg = data.error || 'No se pudo configurar la contraseña.';
            get().addToast(msg, 'error');
            return { ok: false, error: msg };
          }
          set({
            adminToken: data.token,
            adminAuthenticated: true,
            needsInitialSetup: false,
          });
          get().addToast('Contraseña de administrador creada. ¡Bienvenido!', 'success');
          await get().fetchOrders();
          return { ok: true };
        } catch {
          const msg = 'Error de conexión. Intenta de nuevo.';
          get().addToast(msg, 'error');
          return { ok: false, error: msg };
        }
      },

      loginAdmin: async (username, password) => {
        try {
          const res = await fetch('/api/admin/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password }),
          });
          const data = await res.json();
          if (!res.ok) {
            if (data.needsInitialSetup) {
              set({ needsInitialSetup: true });
            }
            const msg = data.error || 'Usuario o contraseña incorrectos.';
            get().addToast(msg, 'error');
            return { ok: false, error: msg };
          }
          set({
            adminToken: data.token,
            adminAuthenticated: true,
            needsInitialSetup: false,
          });
          get().addToast('Sesión iniciada en el Panel Admin', 'success');
          await get().fetchOrders();
          return { ok: true };
        } catch {
          const msg = 'No se pudo iniciar sesión. Intenta de nuevo.';
          get().addToast(msg, 'error');
          return { ok: false, error: msg };
        }
      },

      logoutAdmin: () => {
        set({ adminToken: null, adminAuthenticated: false });
        get().addToast('Sesión de administrador cerrada', 'info');
      },

      fetchOrders: async () => {
        const token = get().adminToken;
        if (!token) return;
        try {
          const res = await fetch('/api/orders', {
            headers: { Authorization: `Bearer ${token}` },
          });
          if (res.status === 401) {
            set({ adminToken: null, adminAuthenticated: false });
            return;
          }
          if (!res.ok) return;
          const data = await res.json();
          if (Array.isArray(data.orders) && data.source === 'supabase') {
            set({ orders: data.orders });
          } else if (Array.isArray(data.orders) && data.orders.length > 0) {
            set({ orders: data.orders });
          }
        } catch {
          // Retain current orders
        }
      },

      // Categories CRUD (syncs through /api/categories -> Supabase when configured)
      addCategory: async (category) => {
        const token = get().adminToken;
        try {
          const res = await fetch('/api/categories', {
            method: 'POST',
            headers: authHeaders(token),
            body: JSON.stringify(category),
          });
          const data = await res.json();
          if (res.status === 401) {
            set({ adminToken: null, adminAuthenticated: false });
            get().addToast(data.error || 'Sesión expirada.', 'error');
            return false;
          }
          if (!res.ok) {
            get().addToast(data.error || 'No se pudo crear la categoría.', 'error');
            return false;
          }
          const saved: Category = data.category ?? category;
          set((state) => ({
            categories: [...state.categories, saved],
          }));
          get().addToast(`Categoría "${saved.name}" creada correctamente`, 'success');
          return true;
        } catch {
          get().addToast('Error de red al crear la categoría.', 'error');
          return false;
        }
      },

      updateCategory: async (slug, updates) => {
        const token = get().adminToken;
        try {
          const res = await fetch(`/api/categories/${encodeURIComponent(slug)}`, {
            method: 'PUT',
            headers: authHeaders(token),
            body: JSON.stringify(updates),
          });
          const data = await res.json();
          if (res.status === 401) {
            set({ adminToken: null, adminAuthenticated: false });
            get().addToast(data.error || 'Sesión expirada.', 'error');
            return false;
          }
          if (!res.ok) {
            get().addToast(data.error || 'No se pudo actualizar la categoría.', 'error');
            return false;
          }
          const updated: Category | undefined = data.category;
          set((state) => ({
            categories: state.categories.map((c) =>
              c.slug === slug ? (updated ?? { ...c, ...updates }) : c
            ),
          }));
          get().addToast('Categoría actualizada correctamente', 'success');
          return true;
        } catch {
          get().addToast('Error de red al actualizar la categoría.', 'error');
          return false;
        }
      },

      deleteCategory: async (slug) => {
        const token = get().adminToken;
        const target = get().categories.find((c) => c.slug === slug);
        try {
          const res = await fetch(`/api/categories/${encodeURIComponent(slug)}`, {
            method: 'DELETE',
            headers: authHeaders(token),
          });
          const data = await res.json();
          if (res.status === 401) {
            set({ adminToken: null, adminAuthenticated: false });
            get().addToast(data.error || 'Sesión expirada.', 'error');
            return false;
          }
          if (!res.ok) {
            get().addToast(data.error || 'No se pudo eliminar la categoría.', 'error');
            return false;
          }
          set((state) => ({
            categories: state.categories.filter((c) => c.slug !== slug),
          }));
          if (target) {
            get().addToast(`Categoría "${target.name}" eliminada`, 'info');
          }
          return true;
        } catch {
          get().addToast('Error de red al eliminar la categoría.', 'error');
          return false;
        }
      },

      // Catalog CRUD (syncs through /api/products -> Supabase when configured)
      addProduct: async (product) => {
        const token = get().adminToken;
        try {
          const res = await fetch('/api/products', {
            method: 'POST',
            headers: authHeaders(token),
            body: JSON.stringify(product),
          });
          const data = await res.json();
          if (res.status === 401) {
            set({ adminToken: null, adminAuthenticated: false });
            get().addToast(data.error || 'Sesión expirada.', 'error');
            return false;
          }
          if (!res.ok) {
            get().addToast(data.error || 'No se pudo crear el producto.', 'error');
            return false;
          }
          const saved: Product = data.product ?? product;
          set((state) => ({
            products: [saved, ...state.products],
            catalogSource: data.source === 'supabase' ? 'supabase' : state.catalogSource,
          }));
          get().addToast(`Producto "${saved.name}" guardado correctamente`, 'success');
          return true;
        } catch {
          get().addToast('Error de red al guardar el producto.', 'error');
          return false;
        }
      },

      updateProduct: async (id, updates) => {
        const token = get().adminToken;
        try {
          const res = await fetch(`/api/products/${encodeURIComponent(id)}`, {
            method: 'PUT',
            headers: authHeaders(token),
            body: JSON.stringify(updates),
          });
          const data = await res.json();
          if (res.status === 401) {
            set({ adminToken: null, adminAuthenticated: false });
            get().addToast(data.error || 'Sesión expirada.', 'error');
            return false;
          }
          if (!res.ok) {
            get().addToast(data.error || 'No se pudo actualizar el producto.', 'error');
            return false;
          }
          const updated: Product | undefined = data.product;
          set((state) => ({
            products: state.products.map((p) =>
              p.id === id ? (updated ?? { ...p, ...updates }) : p
            ),
            cart: state.cart.map((item) =>
              item.productId === id
                ? {
                    ...item,
                    name: updates.name ?? item.name,
                    price: updates.price ?? item.price,
                    image: updates.images?.[0] ?? item.image,
                    maxStock: updates.stock ?? item.maxStock,
                  }
                : item
            ),
          }));
          get().addToast('Cambios guardados en el catálogo', 'success');
          return true;
        } catch {
          get().addToast('Error de red al actualizar el producto.', 'error');
          return false;
        }
      },

      deleteProduct: async (id) => {
        const token = get().adminToken;
        const target = get().products.find((p) => p.id === id);
        try {
          const res = await fetch(`/api/products/${encodeURIComponent(id)}`, {
            method: 'DELETE',
            headers: authHeaders(token),
          });
          const data = await res.json();
          if (res.status === 401) {
            set({ adminToken: null, adminAuthenticated: false });
            get().addToast(data.error || 'Sesión expirada.', 'error');
            return false;
          }
          if (!res.ok) {
            get().addToast(data.error || 'No se pudo eliminar el producto.', 'error');
            return false;
          }
          set((state) => ({
            products: state.products.filter((p) => p.id !== id),
            cart: state.cart.filter((item) => item.productId !== id),
            favorites: state.favorites.filter((fid) => fid !== id),
          }));
          if (target) {
            get().addToast(`"${target.name}" eliminado de la tienda`, 'info');
          }
          return true;
        } catch {
          get().addToast('Error de red al eliminar el producto.', 'error');
          return false;
        }
      },

      resetCatalog: async () => {
        const token = get().adminToken;
        try {
          const res = await fetch('/api/products/seed', {
            method: 'POST',
            headers: authHeaders(token),
          });
          const data = await res.json();
          if (res.status === 401) {
            set({ adminToken: null, adminAuthenticated: false });
            get().addToast(data.error || 'Sesión expirada.', 'error');
            return false;
          }
          if (!res.ok) {
            get().addToast(data.error || 'No se pudo sincronizar el catálogo.', 'error');
            return false;
          }
          set({
            products: Array.isArray(data.products) ? data.products : [],
            categories: Array.isArray(data.categories) ? data.categories : [],
            catalogSource: data.source === 'supabase' ? 'supabase' : 'local',
            tableMissing: false,
          });
          get().addToast('Catálogo actualizado correctamente', 'success');
          return true;
        } catch {
          get().addToast('Error al sincronizar el catálogo.', 'error');
          return false;
        }
      },

      // Orders & Store Settings
      addOrder: async (order) => {
        set((state) => ({
          orders: [order, ...state.orders],
        }));
        try {
          await fetch('/api/orders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(order),
          });
        } catch {
          // Order remains saved locally even if network hiccups
        }
      },

      updateOrderStatus: async (orderNumber, status) => {
        const token = get().adminToken;
        try {
          const res = await fetch(`/api/orders/${encodeURIComponent(orderNumber)}`, {
            method: 'PATCH',
            headers: authHeaders(token),
            body: JSON.stringify({ status }),
          });
          if (res.status === 401) {
            set({ adminToken: null, adminAuthenticated: false });
            get().addToast('Sesión expirada.', 'error');
            return;
          }
          set((state) => ({
            orders: state.orders.map((o) =>
              o.orderNumber === orderNumber ? { ...o, status } : o
            ),
          }));
          get().addToast(`Pedido #${orderNumber} marcado como ${status}`, 'success');
        } catch {
          get().addToast('Error al actualizar el estado del pedido.', 'error');
        }
      },

      setWhatsappNumber: async (phone) => {
        const token = get().adminToken;
        const rawDigits = phone.replace(/[^\d]/g, '');
        const cleaned =
          rawDigits.length === 11 && rawDigits.startsWith('0')
            ? `58${rawDigits.slice(1)}`
            : rawDigits;
        try {
          const res = await fetch('/api/settings', {
            method: 'PUT',
            headers: authHeaders(token),
            body: JSON.stringify({ whatsappNumber: cleaned }),
          });
          const data = await res.json();
          if (res.status === 401) {
            set({ adminToken: null, adminAuthenticated: false });
            get().addToast('Sesión expirada.', 'error');
            return;
          }
          if (!res.ok) {
            get().addToast(data.error || 'Número de WhatsApp inválido.', 'error');
            return;
          }
          set({ whatsappNumber: data.whatsappNumber || cleaned || DEFAULT_WHATSAPP_NUMBER });
          get().addToast('Número de WhatsApp actualizado', 'success');
        } catch {
          get().addToast('Error al guardar el número de WhatsApp.', 'error');
        }
      },

      // Cart & Favorites
      addToCart: (product, options = {}) => {
        const {
          quantity = 1,
          variant,
          unitPrice = product.price,
          openDrawer = false,
          originRect,
        } = options;

        if (product.stock <= 0) {
          get().addToast('Este repuesto está temporalmente agotado.', 'error');
          return;
        }

        const key = `${product.id}::${variant ?? 'default'}`;
        const existing = get().cart.find((item) => item.key === key);

        let nextCart: CartItem[];
        if (existing) {
          const nextQty = Math.min(existing.quantity + quantity, product.stock);
          nextCart = get().cart.map((item) =>
            item.key === key ? { ...item, quantity: nextQty } : item
          );
        } else {
          nextCart = [
            ...get().cart,
            {
              key,
              productId: product.id,
              slug: product.slug,
              name: product.name,
              shortCompatibility: product.shortCompatibility,
              image: product.images[0],
              price: unitPrice,
              variant,
              quantity: Math.min(quantity, product.stock),
              maxStock: product.stock,
            },
          ];
        }

        set({
          cart: nextCart,
          cartPulse: Date.now(),
          miniCartOpen: openDrawer ? true : get().miniCartOpen,
          flyingItem: originRect
            ? {
                id: Date.now(),
                image: product.images[0],
                fromX: originRect.x,
                fromY: originRect.y,
              }
            : get().flyingItem,
        });

        get().addToast(`"${product.name}" añadido al carrito`, 'success');
      },

      removeFromCart: (key) => {
        set((state) => ({
          cart: state.cart.filter((item) => item.key !== key),
        }));
      },

      updateQuantity: (key, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(key);
          return;
        }
        set((state) => ({
          cart: state.cart.map((item) =>
            item.key === key
              ? { ...item, quantity: Math.min(quantity, item.maxStock) }
              : item
          ),
        }));
      },

      clearCart: () => set({ cart: [], couponCode: null }),

      toggleFavorite: (product) => {
        const isFav = get().favorites.includes(product.id);
        set((state) => ({
          favorites: isFav
            ? state.favorites.filter((id) => id !== product.id)
            : [...state.favorites, product.id],
        }));
        get().addToast(
          isFav
            ? `"${product.name}" eliminado de favoritos`
            : `"${product.name}" guardado en favoritos`,
          'info'
        );
      },

      setMiniCartOpen: (open) => set({ miniCartOpen: open }),
      setQuickViewProduct: (product) => set({ quickViewProduct: product }),

      applyCoupon: (rawCode) => {
        const code = rawCode.trim().toUpperCase();
        if (code === 'FORTALEZA10') {
          set({ couponCode: 'FORTALEZA10' });
          get().addToast('Cupón FORTALEZA10 aplicado: 10% de descuento', 'success');
          return { ok: true, message: '10% de descuento aplicado' };
        }
        get().addToast('Cupón no válido. Prueba con FORTALEZA10', 'error');
        return { ok: false, message: 'Código inválido (usa FORTALEZA10)' };
      },

      removeCoupon: () => {
        set({ couponCode: null });
        get().addToast('Cupón removido', 'info');
      },

      addToast: (message, type = 'success') => {
        const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
        set((state) => ({
          toasts: [...state.toasts.slice(-2), { id, type, message }],
        }));
        setTimeout(() => {
          get().dismissToast(id);
        }, 3200);
      },

      dismissToast: (id) => {
        set((state) => ({
          toasts: state.toasts.filter((t) => t.id !== id),
        }));
      },

      addReview: async (productId, review) => {
        try {
          const res = await fetch(`/api/products/${encodeURIComponent(productId)}/reviews`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(review),
          });
          const data = await res.json();
          if (!res.ok) {
            get().addToast(data.error || 'No se pudo publicar la reseña.', 'error');
            return;
          }
          if (data.product) {
            set((state) => ({
              products: state.products.map((p) => (p.id === productId ? data.product : p)),
            }));
          }
          get().addToast('¡Gracias! Tu reseña ha sido publicada.', 'success');
        } catch {
          get().addToast('No se pudo publicar la reseña.', 'error');
        }
      },

      clearFlyingItem: () => set({ flyingItem: null }),
}));

export const calculateCartTotals = (cart: CartItem[], couponCode: string | null) => {
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discount = couponCode === 'FORTALEZA10' ? subtotal * 0.1 : 0;
  const afterDiscount = Math.max(0, subtotal - discount);
  const shipping = afterDiscount === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : 9.99;
  const total = afterDiscount + shipping;
  const itemCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount);

  return {
    subtotal,
    discount,
    shipping,
    total,
    itemCount,
    remainingForFreeShipping,
  };
};
