import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product, ProductReview } from '../data/products';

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

interface StoreState {
  cart: CartItem[];
  favorites: string[];
  couponCode: string | null;
  userReviews: Record<string, ProductReview[]>;

  // Transient UI state (excluded from localStorage)
  miniCartOpen: boolean;
  quickViewProduct: Product | null;
  toasts: ToastItem[];
  cartPulse: number;
  flyingItem: FlyingItemState | null;

  // Actions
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

  addReview: (productId: string, review: Omit<ProductReview, 'id' | 'date' | 'verified'>) => void;
  clearFlyingItem: () => void;
}

export const FREE_SHIPPING_THRESHOLD = 100;

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      cart: [],
      favorites: [],
      couponCode: null,
      userReviews: {},

      miniCartOpen: false,
      quickViewProduct: null,
      toasts: [],
      cartPulse: 0,
      flyingItem: null,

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

      addReview: (productId, review) => {
        const entry: ProductReview = {
          ...review,
          id: `urev-${Date.now()}`,
          date: new Intl.DateTimeFormat('es-ES', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          }).format(new Date()),
          verified: true,
        };
        set((state) => ({
          userReviews: {
            ...state.userReviews,
            [productId]: [entry, ...(state.userReviews[productId] ?? [])],
          },
        }));
        get().addToast('¡Gracias! Tu reseña ha sido publicada.', 'success');
      },

      clearFlyingItem: () => set({ flyingItem: null }),
    }),
    {
      name: 'la-fortaleza-suzuki-store',
      partialize: (state) => ({
        cart: state.cart,
        favorites: state.favorites,
        couponCode: state.couponCode,
        userReviews: state.userReviews,
      }),
    }
  )
);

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
