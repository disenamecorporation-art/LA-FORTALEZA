import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Trash2,
  Plus,
  Minus,
  Tag,
  ArrowRight,
  ShoppingBag,
  Truck,
  X,
} from 'lucide-react';
import {
  calculateCartTotals,
  FREE_SHIPPING_THRESHOLD,
  useStore,
} from '../store/useStore';
import { usePageMeta } from '../hooks/usePageMeta';

export function CartPage() {
  usePageMeta('Carrito de Compras', 'Revisa tus repuestos Suzuki y aplica tu cupón de descuento.');

  const cart = useStore((s) => s.cart);
  const couponCode = useStore((s) => s.couponCode);
  const updateQuantity = useStore((s) => s.updateQuantity);
  const removeFromCart = useStore((s) => s.removeFromCart);
  const applyCoupon = useStore((s) => s.applyCoupon);
  const removeCoupon = useStore((s) => s.removeCoupon);

  const [couponInput, setCouponInput] = useState('');

  const { subtotal, discount, shipping, total, remainingForFreeShipping } =
    calculateCartTotals(cart, couponCode);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = applyCoupon(couponInput);
    if (res.ok) setCouponInput('');
  };

  return (
    <div className="bg-[#F6F8FC]/70 min-h-[75vh] py-10 sm:py-12">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="h-[3.5px] w-11 rounded-full bg-[#E10600] mb-2" />
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0A1F5C]">
            Tu <span className="text-[#0B3C9E]">Carrito</span>
          </h1>
        </div>

        {cart.length === 0 ? (
          <div className="rounded-[26px] bg-white p-12 text-center shadow-fortaleza border border-[#E5EAF3]">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EEF4FD] text-[#0B3C9E] mb-4">
              <ShoppingBag className="h-8 w-8" />
            </div>
            <h2 className="font-display text-2xl font-extrabold text-[#0A1F5C]">
              Aún no tienes repuestos en tu carrito
            </h2>
            <p className="mt-2 text-sm text-[#64748B]">
              Explora nuestro catálogo y aprovecha envío gratis en pedidos mayores a ${FREE_SHIPPING_THRESHOLD}.
            </p>
            <Link
              to="/tienda"
              className="btn-shimmer mt-6 inline-flex items-center gap-2 rounded-full bg-[#0A1F5C] px-7 py-3.5 text-sm font-bold text-white hover:bg-[#0B3C9E] transition-colors"
            >
              Explorar Tienda
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Cart Items Table */}
            <div className="lg:col-span-8 space-y-4">
              {/* Free shipping bar */}
              <div className="rounded-[20px] bg-white p-4 shadow-xs border border-[#E5EAF3]">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0A1F5C] mb-2">
                  <Truck className="h-4 w-4 text-[#0B3C9E]" />
                  {remainingForFreeShipping > 0 ? (
                    <span>
                      Agrega <strong className="text-[#E10600]">${remainingForFreeShipping.toFixed(2)}</strong> más para desbloquear envío nacional gratis.
                    </span>
                  ) : (
                    <span className="text-emerald-700 font-bold">
                      ¡Excelente! Tu pedido califica para envío nacional GRATIS.
                    </span>
                  )}
                </div>
                <div className="h-2 w-full rounded-full bg-[#DCE9FB] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#0B3C9E] to-[#E10600] transition-all duration-500"
                    style={{
                      width: `${Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)}%`,
                    }}
                  />
                </div>
              </div>

              <div className="rounded-[24px] bg-white shadow-fortaleza border border-[#E5EAF3] overflow-hidden">
                <div className="divide-y divide-[#E5EAF3]">
                  {cart.map((item) => (
                    <motion.div
                      key={item.key}
                      layout
                      className="flex flex-col sm:flex-row sm:items-center gap-4 p-5"
                    >
                      <Link
                        to={`/producto/${item.slug}`}
                        className="h-24 w-24 shrink-0 rounded-2xl bg-[#F6F8FC] border border-[#E5EAF3] p-2.5 flex items-center justify-center"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-contain mix-blend-multiply"
                        />
                      </Link>

                      <div className="flex-1 min-w-0">
                        <Link
                          to={`/producto/${item.slug}`}
                          className="font-display text-base font-extrabold text-[#0A1F5C] hover:text-[#0B3C9E]"
                        >
                          {item.name}
                        </Link>
                        <p className="text-xs text-[#64748B] mt-0.5">
                          {item.shortCompatibility}
                          {item.variant ? ` · ${item.variant}` : ''}
                        </p>
                        <p className="font-display text-sm font-bold text-[#0B3C9E] mt-1 tabular-nums">
                          ${item.price.toFixed(2)} c/u
                        </p>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-5">
                        <div className="inline-flex items-center rounded-full border border-[#E5EAF3] bg-[#F6F8FC]">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, item.quantity - 1)}
                            aria-label="Reducir cantidad"
                            className="flex h-9 w-9 items-center justify-center text-[#0A1F5C] hover:text-[#E10600] cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-8 text-center text-sm font-bold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, item.quantity + 1)}
                            aria-label="Aumentar cantidad"
                            className="flex h-9 w-9 items-center justify-center text-[#0A1F5C] hover:text-[#E10600] cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <span className="font-display text-lg font-extrabold text-[#0A1F5C] tabular-nums w-20 text-right">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.key)}
                          aria-label={`Quitar ${item.name}`}
                          className="p-2 text-[#94A3B8] hover:text-[#E10600] transition-colors cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Order Summary Card */}
            <aside className="lg:col-span-4 rounded-[24px] bg-white p-6 shadow-fortaleza border border-[#E5EAF3] lg:sticky lg:top-24">
              <h2 className="font-display text-xl font-extrabold text-[#0A1F5C] mb-4">
                Resumen del Pedido
              </h2>

              {/* Coupon Form */}
              <form onSubmit={handleApplyCoupon} className="mb-5">
                <label className="block text-xs font-bold text-[#475569] mb-1.5">
                  Cupón de descuento (prueba <strong className="text-[#0B3C9E]">FORTALEZA10</strong>)
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="h-4 w-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="FORTALEZA10"
                      className="w-full rounded-full border border-[#E5EAF3] bg-[#F6F8FC] pl-9 pr-3 py-2 text-xs font-bold uppercase text-[#0F172A]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-full bg-[#0B3C9E] px-4 py-2 text-xs font-bold text-white hover:bg-[#0A1F5C] transition-colors cursor-pointer"
                  >
                    Aplicar
                  </button>
                </div>
                {couponCode && (
                  <div className="mt-2 flex items-center justify-between rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-1.5 text-xs font-bold text-emerald-800">
                    <span>Cupón {couponCode} (-10%)</span>
                    <button
                      type="button"
                      onClick={removeCoupon}
                      className="text-emerald-700 hover:text-[#E10600] cursor-pointer"
                      aria-label="Quitar cupón"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </form>

              <div className="space-y-2.5 border-t border-[#E5EAF3] pt-4 text-sm">
                <div className="flex justify-between text-[#475569]">
                  <span>Subtotal</span>
                  <span className="font-bold text-[#0F172A] tabular-nums">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Descuento (10%)</span>
                    <span className="tabular-nums">-${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#475569]">
                  <span>Envío nacional</span>
                  <span className="font-bold text-[#0F172A] tabular-nums">
                    {shipping === 0 ? 'GRATIS' : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#E5EAF3] pt-3 font-display text-xl font-extrabold text-[#0A1F5C]">
                  <span>Total</span>
                  <span className="tabular-nums text-[#0B3C9E]">${total.toFixed(2)}</span>
                </div>
              </div>

              <Link
                to="/checkout"
                className="btn-shimmer mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#0A1F5C] py-3.5 text-sm font-bold text-white shadow-md hover:bg-[#0B3C9E] transition-colors"
              >
                Finalizar compra
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                to="/tienda"
                className="mt-3 block text-center text-xs font-bold text-[#64748B] hover:text-[#0B3C9E]"
              >
                Seguir comprando
              </Link>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
