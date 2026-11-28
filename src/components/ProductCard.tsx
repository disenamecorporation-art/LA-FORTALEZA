import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingCart, Eye, Star } from 'lucide-react';
import type { Product } from '../data/products';
import { useStore } from '../store/useStore';

interface ProductCardProps {
  product: Product;
  showRating?: boolean;
  viewMode?: 'grid' | 'list';
  index?: number;
}

export function ProductCard({
  product,
  showRating = false,
  viewMode = 'grid',
  index = 0,
}: ProductCardProps) {
  const favorites = useStore((s) => s.favorites);
  const toggleFavorite = useStore((s) => s.toggleFavorite);
  const addToCart = useStore((s) => s.addToCart);
  const setQuickViewProduct = useStore((s) => s.setQuickViewProduct);

  const isFav = favorites.includes(product.id);
  const outOfStock = product.stock <= 0;

  const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    addToCart(product, {
      quantity: 1,
      variant: product.variants?.options[0]?.name,
      originRect: { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 },
    });
  };

  const handleToggleFav = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(product);
  };

  const handleQuickView = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setQuickViewProduct(product);
  };

  if (viewMode === 'list') {
    return (
      <motion.article
        layout
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.3) }}
        className="group relative flex flex-col sm:flex-row items-stretch gap-5 rounded-[22px] bg-white p-4 sm:p-5 shadow-fortaleza border border-[#E5EAF3]/85 hover:shadow-fortaleza-hover hover:-translate-y-0.5 transition-all duration-300"
      >
        <Link
          to={`/producto/${product.slug}`}
          className="relative sm:w-52 aspect-[4/3] sm:aspect-auto rounded-2xl bg-white flex items-center justify-center p-4 overflow-hidden shrink-0"
        >
          {product.discountPercent && !outOfStock && (
            <span className="absolute top-2.5 left-2.5 z-10 rounded-full bg-[#E10600] px-2.5 py-0.5 text-xs font-extrabold text-white">
              -{product.discountPercent}%
            </span>
          )}
          {outOfStock && (
            <span className="absolute top-2.5 left-2.5 z-10 rounded-full bg-[#0F172A] px-2.5 py-0.5 text-xs font-bold text-white">
              Agotado
            </span>
          )}
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="h-36 w-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        <div className="flex flex-1 flex-col justify-between min-w-0">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <Link to={`/producto/${product.slug}`}>
                  <h3 className="font-display text-lg font-extrabold text-[#0F172A] group-hover:text-[#0B3C9E] transition-colors">
                    {product.name}
                  </h3>
                </Link>
                <p className="text-sm font-medium text-[#64748B] mt-0.5">
                  {product.shortCompatibility} · {product.brand}
                </p>
              </div>

              <motion.button
                type="button"
                whileTap={{ scale: 0.8 }}
                animate={isFav ? { scale: [1, 1.3, 1] } : { scale: 1 }}
                transition={{ duration: 0.3 }}
                onClick={handleToggleFav}
                aria-label={isFav ? 'Quitar de favoritos' : 'Añadir a favoritos'}
                className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-[#EEF4FD] transition-colors shrink-0 cursor-pointer"
              >
                <Heart
                  className={`h-5 w-5 transition-colors ${
                    isFav ? 'fill-[#E10600] text-[#E10600]' : 'text-[#64748B] hover:text-[#0B3C9E]'
                  }`}
                />
              </motion.button>
            </div>

            <div className="flex items-center gap-1.5 mt-2">
              <div className="flex items-center text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-3.5 w-3.5 ${
                      i < Math.round(product.rating)
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-slate-200'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs font-semibold text-[#64748B] tabular-nums">
                {product.rating.toFixed(1)} ({product.reviewCount})
              </span>
            </div>

            <p className="text-sm text-[#475569] line-clamp-2 mt-2.5 leading-relaxed">
              {product.shortDescription}
            </p>
          </div>

          <div className="mt-4 pt-3.5 border-t border-[#E5EAF3] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-baseline gap-2.5">
              <span className="font-display text-2xl font-extrabold text-[#0B3C9E] tabular-nums">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="text-sm font-medium text-[#94A3B8] line-through tabular-nums">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleQuickView}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E5EAF3] bg-[#F6F8FC] px-4 py-2 text-xs font-bold text-[#0A1F5C] hover:border-[#0B3C9E] hover:bg-white transition-colors cursor-pointer"
              >
                <Eye className="h-3.5 w-3.5" />
                Vista rápida
              </button>
              <button
                type="button"
                disabled={outOfStock}
                onClick={handleAddToCart}
                className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-[#0B3C9E] px-5 py-2 text-xs font-bold text-white hover:bg-[#0A1F5C] disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ShoppingCart className="h-3.5 w-3.5" />
                {outOfStock ? 'Agotado' : 'Añadir al carrito'}
              </button>
            </div>
          </div>
        </div>
      </motion.article>
    );
  }

  // GRID VIEW (EXACT MATCH TO SCREENSHOT)
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.6,
        delay: Math.min(index * 0.08, 0.32),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative flex flex-col justify-between rounded-[22px] bg-white p-4 sm:p-5 shadow-fortaleza border border-[#E5EAF3]/85 hover:shadow-fortaleza-hover hover:-translate-y-1.5 transition-all duration-300"
    >
      {/* Top Badges Row */}
      <div className="relative">
        {product.discountPercent && !outOfStock && (
          <span className="absolute top-0 left-0 z-10 rounded-full bg-[#E10600] px-2.5 py-1 text-[11px] font-extrabold text-white shadow-xs">
            -{product.discountPercent}%
          </span>
        )}
        {outOfStock && (
          <span className="absolute top-0 left-0 z-10 rounded-full bg-[#0F172A] px-2.5 py-1 text-[11px] font-bold text-white">
            Agotado
          </span>
        )}

        {/* Heart Favorite Button */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.78 }}
          animate={isFav ? { scale: [1, 1.32, 0.94, 1.1, 1] } : { scale: 1 }}
          transition={{ duration: 0.35 }}
          onClick={handleToggleFav}
          aria-label={isFav ? 'Quitar de favoritos' : 'Añadir a favoritos'}
          className="absolute -top-1 -right-1 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/80 backdrop-blur-xs hover:bg-[#EEF4FD] transition-colors cursor-pointer"
        >
          <Heart
            className={`h-[19px] w-[19px] transition-colors ${
              isFav ? 'fill-[#E10600] text-[#E10600]' : 'text-[#64748B] hover:text-[#0B3C9E]'
            }`}
            strokeWidth={1.9}
          />
        </motion.button>

        {/* Product Image Canvas + Hover Quick View Trigger */}
        <Link
          to={`/producto/${product.slug}`}
          className="relative block aspect-[4/3] w-full rounded-2xl bg-white overflow-hidden mb-3.5"
        >
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-contain p-3 mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-108"
          />

          {/* Subtle Quick View Pill on Hover */}
          <div className="pointer-events-none absolute inset-x-0 bottom-2 flex justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-250">
            <button
              type="button"
              onClick={handleQuickView}
              className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full bg-[#0A1F5C]/92 backdrop-blur-md px-3.5 py-1.5 text-[11px] font-bold text-white shadow-lg hover:bg-[#E10600] transition-colors cursor-pointer"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>Vista rápida</span>
            </button>
          </div>
        </Link>
      </div>

      {/* Product Info */}
      <div className="flex flex-1 flex-col justify-between">
        <div>
          <Link to={`/producto/${product.slug}`}>
            <h3 className="font-display text-[15px] sm:text-base font-extrabold leading-snug text-[#0F172A] group-hover:text-[#0B3C9E] transition-colors line-clamp-2">
              {product.name}
            </h3>
          </Link>
          <p className="mt-0.5 text-xs sm:text-[13px] font-medium text-[#64748B] truncate">
            {product.shortCompatibility}
          </p>

          {showRating && (
            <div className="mt-2 flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-3.5 w-3.5 ${
                    i < Math.round(product.rating)
                      ? 'fill-amber-400 text-amber-400'
                      : 'text-slate-200'
                  }`}
                />
              ))}
              <span className="ml-1 text-[11px] font-semibold text-[#64748B] tabular-nums">
                ({product.reviewCount})
              </span>
            </div>
          )}
        </div>

        {/* Price + Circular Blue Cart Button */}
        <div className="mt-3.5 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-2 min-w-0">
            <span className="font-display text-[21px] sm:text-[22px] font-extrabold text-[#0B3C9E] tabular-nums leading-none">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-xs sm:text-[13px] font-medium text-[#94A3B8] line-through tabular-nums">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          <motion.button
            type="button"
            disabled={outOfStock}
            whileHover={outOfStock ? undefined : { scale: 1.08 }}
            whileTap={outOfStock ? undefined : { scale: 0.9 }}
            onClick={handleAddToCart}
            aria-label={`Añadir ${product.name} al carrito`}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0B3C9E] text-white shadow-[0_6px_16px_rgba(11,60,158,0.28)] hover:bg-[#0A1F5C] disabled:bg-slate-300 disabled:shadow-none disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ShoppingCart className="h-[17px] w-[17px]" strokeWidth={2.2} />
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
