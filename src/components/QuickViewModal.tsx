import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ShoppingCart, Heart, Star, Check, ArrowRight, Plus, Minus } from 'lucide-react';
import { useStore } from '../store/useStore';

export function QuickViewModal() {
  const product = useStore((s) => s.quickViewProduct);
  const setQuickViewProduct = useStore((s) => s.setQuickViewProduct);
  const addToCart = useStore((s) => s.addToCart);
  const favorites = useStore((s) => s.favorites);
  const toggleFavorite = useStore((s) => s.toggleFavorite);

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSelectedImage(0);
    setSelectedVariantIdx(0);
    setQuantity(1);
  }, [product?.id]);

  if (!product) return null;

  const isFav = favorites.includes(product.id);
  const activeVariant = product.variants?.options[selectedVariantIdx];
  const finalPrice = product.price + (activeVariant?.priceDelta ?? 0);
  const outOfStock = product.stock <= 0;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setQuickViewProduct(null)}
          className="fixed inset-0 bg-[#0A1F5C]/50 backdrop-blur-xs"
        />

        {/* Modal Card */}
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Vista rápida de ${product.name}`}
          initial={{ opacity: 0, scale: 0.92, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 12 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 w-full max-w-3xl rounded-[26px] bg-white shadow-2xl border border-[#E5EAF3] overflow-hidden max-h-[90vh] overflow-y-auto"
        >
          <button
            type="button"
            onClick={() => setQuickViewProduct(null)}
            aria-label="Cerrar vista rápida"
            className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-[#F6F8FC] text-[#0A1F5C] hover:bg-[#E10600] hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 sm:p-7">
            {/* Gallery */}
            <div>
              <div className="relative aspect-[4/3] rounded-2xl bg-[#F6F8FC] border border-[#E5EAF3] p-5 flex items-center justify-center">
                {product.discountPercent && (
                  <span className="absolute top-3 left-3 rounded-full bg-[#E10600] px-2.5 py-1 text-xs font-extrabold text-white">
                    -{product.discountPercent}%
                  </span>
                )}
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="h-full w-full object-contain mix-blend-multiply"
                />
              </div>

              <div className="mt-3 flex gap-2">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setSelectedImage(i)}
                    className={`h-16 w-16 rounded-xl border p-1.5 bg-white transition-all cursor-pointer ${
                      i === selectedImage
                        ? 'border-[#0B3C9E] ring-2 ring-[#0B3C9E]/20'
                        : 'border-[#E5EAF3] hover:border-[#94A3B8]'
                    }`}
                  >
                    <img
                      src={img}
                      alt=""
                      className="h-full w-full object-contain mix-blend-multiply"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Info */}
            <div className="flex flex-col justify-between">
              <div>
                <h3 className="font-display text-2xl font-extrabold text-[#0A1F5C] leading-tight">
                  {product.name}
                </h3>
                <p className="text-xs font-medium text-[#64748B] mt-1">
                  {product.brand} · SKU {product.sku}
                </p>

                <div className="mt-2 flex items-center gap-2">
                  <div className="flex items-center text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.round(product.rating)
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-slate-200'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-[#64748B]">
                    ({product.reviewCount} reseñas)
                  </span>
                </div>

                <div className="mt-4 flex items-baseline gap-2.5">
                  <span className="font-display text-3xl font-extrabold text-[#0B3C9E] tabular-nums">
                    ${finalPrice.toFixed(2)}
                  </span>
                  {product.originalPrice && (
                    <span className="text-base text-[#94A3B8] line-through tabular-nums">
                      ${product.originalPrice.toFixed(2)}
                    </span>
                  )}
                </div>

                <p className="mt-3 text-sm text-[#475569] leading-relaxed">
                  {product.shortDescription}
                </p>

                {/* Compatibility */}
                <div className="mt-4">
                  <p className="text-xs font-bold text-[#0A1F5C] mb-1.5">
                    Compatible con:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {product.compatibleModels.slice(0, 4).map((m) => (
                      <span
                        key={m}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#EEF4FD] px-2.5 py-1 text-xs font-semibold text-[#0B3C9E]"
                      >
                        <Check className="h-3 w-3" />
                        {m}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Variants */}
                {product.variants && (
                  <div className="mt-4">
                    <p className="text-xs font-bold text-[#0A1F5C] mb-1.5">
                      {product.variants.label}:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {product.variants.options.map((opt, idx) => (
                        <button
                          key={opt.name}
                          type="button"
                          onClick={() => setSelectedVariantIdx(idx)}
                          className={`rounded-xl px-3 py-1.5 text-xs font-bold border transition-all cursor-pointer ${
                            idx === selectedVariantIdx
                              ? 'border-[#0B3C9E] bg-[#0B3C9E] text-white'
                              : 'border-[#E5EAF3] bg-white text-[#0F172A] hover:border-[#0B3C9E]'
                          }`}
                        >
                          {opt.name}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-2.5">
                  <div className="inline-flex items-center rounded-full border border-[#E5EAF3] bg-[#F6F8FC] px-1">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="flex h-10 w-8 items-center justify-center text-[#0A1F5C] cursor-pointer"
                      aria-label="Disminuir cantidad"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-8 text-center text-sm font-bold tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setQuantity((q) => Math.min(product.stock || 1, q + 1))
                      }
                      className="flex h-10 w-8 items-center justify-center text-[#0A1F5C] cursor-pointer"
                      aria-label="Aumentar cantidad"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    disabled={outOfStock}
                    onClick={() => {
                      addToCart(product, {
                        quantity,
                        variant: activeVariant?.name,
                        unitPrice: finalPrice,
                        openDrawer: true,
                      });
                      setQuickViewProduct(null);
                    }}
                    className="btn-shimmer flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#0A1F5C] py-3 px-5 text-sm font-bold text-white hover:bg-[#0B3C9E] disabled:bg-slate-300 transition-colors cursor-pointer"
                  >
                    <ShoppingCart className="h-4 w-4" />
                    {outOfStock ? 'Agotado' : 'Añadir al carrito'}
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleFavorite(product)}
                    aria-label="Favorito"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E5EAF3] hover:border-[#E10600] transition-colors cursor-pointer"
                  >
                    <Heart
                      className={`h-5 w-5 ${
                        isFav ? 'fill-[#E10600] text-[#E10600]' : 'text-[#64748B]'
                      }`}
                    />
                  </button>
                </div>

                <Link
                  to={`/producto/${product.slug}`}
                  onClick={() => setQuickViewProduct(null)}
                  className="flex items-center justify-center gap-1.5 text-xs font-bold text-[#0B3C9E] hover:text-[#E10600] transition-colors pt-1"
                >
                  Ver ficha técnica y verificador de compatibilidad
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
