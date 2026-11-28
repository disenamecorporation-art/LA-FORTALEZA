import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Trash2, Plus, Minus, ShoppingBag, Truck, ArrowRight } from 'lucide-react';
import {
  calculateCartTotals,
  FREE_SHIPPING_THRESHOLD,
  useStore,
} from '../store/useStore';

export function MiniCartDrawer() {
  const open = useStore((s) => s.miniCartOpen);
  const setOpen = useStore((s) => s.setMiniCartOpen);
  const cart = useStore((s) => s.cart);
  const couponCode = useStore((s) => s.couponCode);
  const updateQuantity = useStore((s) => s.updateQuantity);
  const removeFromCart = useStore((s) => s.removeFromCart);

  const { subtotal, itemCount, remainingForFreeShipping } = calculateCartTotals(
    cart,
    couponCode
  );
  const progressPct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[65] bg-[#0A1F5C]/45 backdrop-blur-xs"
            aria-hidden="true"
          />

          {/* Slide-over Drawer */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Carrito de compras"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 z-[70] flex w-full max-w-[420px] flex-col bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E5EAF3] px-5 py-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEF4FD] text-[#0B3C9E]">
                  <ShoppingBag className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-lg font-extrabold text-[#0A1F5C]">
                    Tu Carrito
                  </h2>
                  <p className="text-xs text-[#64748B] tabular-nums">
                    {itemCount} {itemCount === 1 ? 'repuesto' : 'repuestos'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Cerrar carrito"
                className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-[#F6F8FC] text-[#64748B] hover:text-[#0A1F5C] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Free Shipping Progress Bar */}
            <div className="bg-[#F6F8FC] border-b border-[#E5EAF3] px-5 py-3.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0A1F5C] mb-2">
                <Truck className="h-4 w-4 text-[#0B3C9E] shrink-0" />
                {remainingForFreeShipping > 0 ? (
                  <span>
                    Te faltan{' '}
                    <strong className="text-[#E10600] tabular-nums">
                      ${remainingForFreeShipping.toFixed(2)}
                    </strong>{' '}
                    para envío nacional gratis
                  </span>
                ) : (
                  <span className="text-emerald-700 font-bold">
                    ¡Felicidades! Tienes envío nacional GRATIS
                  </span>
                )}
              </div>
              <div className="h-2 w-full rounded-full bg-[#DCE9FB] overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPct}%` }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className={`h-full rounded-full ${
                    remainingForFreeShipping === 0
                      ? 'bg-emerald-500'
                      : 'bg-gradient-to-r from-[#0B3C9E] to-[#E10600]'
                  }`}
                />
              </div>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EEF4FD] text-[#0B3C9E] mb-4">
                    <ShoppingBag className="h-8 w-8" />
                  </div>
                  <p className="font-display text-lg font-extrabold text-[#0A1F5C]">
                    Tu carrito está vacío
                  </p>
                  <p className="text-sm text-[#64748B] mt-1 max-w-[260px]">
                    Explora nuestro catálogo de repuestos originales Suzuki y equipa tu moto hoy.
                  </p>
                  <Link
                    to="/tienda"
                    onClick={() => setOpen(false)}
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#0B3C9E] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#0A1F5C] transition-colors"
                  >
                    Ir a la Tienda
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ) : (
                <ul className="space-y-3.5">
                  <AnimatePresence initial={false}>
                    {cart.map((item) => (
                      <motion.li
                        key={item.key}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 40 }}
                        className="flex gap-3.5 rounded-2xl border border-[#E5EAF3] p-3 bg-white"
                      >
                        <Link
                          to={`/producto/${item.slug}`}
                          onClick={() => setOpen(false)}
                          className="h-20 w-20 shrink-0 rounded-xl bg-[#F6F8FC] p-2 flex items-center justify-center"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-full w-full object-contain mix-blend-multiply"
                          />
                        </Link>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              to={`/producto/${item.slug}`}
                              onClick={() => setOpen(false)}
                              className="font-display text-sm font-bold text-[#0F172A] hover:text-[#0B3C9E] leading-tight line-clamp-2"
                            >
                              {item.name}
                            </Link>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.key)}
                              aria-label={`Eliminar ${item.name}`}
                              className="text-[#94A3B8] hover:text-[#E10600] p-1 transition-colors cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          {item.variant && (
                            <p className="text-[11px] font-medium text-[#64748B] mt-0.5">
                              {item.variant}
                            </p>
                          )}

                          <div className="mt-2.5 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-full border border-[#E5EAF3] bg-[#F6F8FC]">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(item.key, item.quantity - 1)
                                }
                                aria-label="Reducir cantidad"
                                className="flex h-7 w-7 items-center justify-center text-[#0A1F5C] hover:text-[#E10600] cursor-pointer"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-7 text-center text-xs font-bold text-[#0F172A] tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(item.key, item.quantity + 1)
                                }
                                aria-label="Aumentar cantidad"
                                className="flex h-7 w-7 items-center justify-center text-[#0A1F5C] hover:text-[#E10600] cursor-pointer"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>

                            <span className="font-display text-sm font-extrabold text-[#0B3C9E] tabular-nums">
                              ${(item.price * item.quantity).toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {/* Footer Actions */}
            {cart.length > 0 && (
              <div className="border-t border-[#E5EAF3] bg-white px-5 py-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#64748B]">Subtotal</span>
                  <span className="font-display text-xl font-extrabold text-[#0A1F5C] tabular-nums">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <Link
                    to="/carrito"
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-center rounded-full border border-[#CBD5E1] py-3 text-sm font-bold text-[#0A1F5C] hover:border-[#0B3C9E] hover:bg-[#F6F8FC] transition-colors"
                  >
                    Ver carrito
                  </Link>
                  <Link
                    to="/checkout"
                    onClick={() => setOpen(false)}
                    className="btn-shimmer flex items-center justify-center rounded-full bg-[#0A1F5C] py-3 text-sm font-bold text-white hover:bg-[#0B3C9E] transition-colors shadow-md"
                  >
                    Finalizar compra
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
