import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Star,
  ShoppingCart,
  Heart,
  Share2,
  ShieldCheck,
  Truck,
  Award,
  CheckCircle2,
  XCircle,
  Plus,
  Minus,
  ZoomIn,
  X,
  ChevronRight,
  Zap,
} from 'lucide-react';
import {
  getProductBySlug,
  PRODUCTS,
  SUZUKI_MODELS,
} from '../data/products';
import { getCategoryBySlug } from '../data/categories';
import { useStore } from '../store/useStore';
import { ProductCard } from '../components/ProductCard';
import { NotFoundPage } from './NotFoundPage';
import { usePageMeta } from '../hooks/usePageMeta';

type TabId = 'descripcion' | 'especificaciones' | 'compatibilidad' | 'resenas';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const product = slug ? getProductBySlug(slug) : undefined;
  const category = product ? getCategoryBySlug(product.categorySlug) : undefined;

  usePageMeta(
    product ? `${product.name} — Repuesto Suzuki` : 'Producto no encontrado',
    product?.shortDescription
  );

  const addToCart = useStore((s) => s.addToCart);
  const favorites = useStore((s) => s.favorites);
  const toggleFavorite = useStore((s) => s.toggleFavorite);
  const addToast = useStore((s) => s.addToast);
  const userReviewsMap = useStore((s) => s.userReviews);
  const addReview = useStore((s) => s.addReview);

  const [selectedImage, setSelectedImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoomPos, setZoomPos] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<TabId>('descripcion');

  // Compatibility verifier state
  const [checkModel, setCheckModel] = useState<string>('');
  const [checkYear, setCheckYear] = useState<string>('2022');
  const [compatResult, setCompatResult] = useState<'idle' | 'yes' | 'no'>('idle');

  // New review form state
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewBike, setReviewBike] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');

  if (!product) {
    return <NotFoundPage />;
  }

  const isFav = favorites.includes(product.id);
  const outOfStock = product.stock <= 0;
  const activeVariant = product.variants?.options[selectedVariantIdx];
  const unitPrice = product.price + (activeVariant?.priceDelta ?? 0);

  const allReviews = useMemo(
    () => [...(userReviewsMap[product.id] ?? []), ...product.reviews],
    [product, userReviewsMap]
  );

  const relatedProducts = useMemo(
    () =>
      PRODUCTS.filter(
        (p) => p.categorySlug === product.categorySlug && p.id !== product.id
      ).slice(0, 4),
    [product]
  );

  const alsoBoughtProducts = useMemo(
    () =>
      PRODUCTS.filter(
        (p) => p.categorySlug !== product.categorySlug && p.id !== product.id
      ).slice(0, 4),
    [product]
  );

  const handleVerifyCompatibility = () => {
    if (!checkModel) {
      addToast('Selecciona un modelo Suzuki para verificar.', 'info');
      return;
    }
    const yr = Number(checkYear);
    const match = product.compatibilityMatrix.some(
      (entry) =>
        entry.model === checkModel && yr >= entry.yearFrom && yr <= entry.yearTo
    );
    setCompatResult(match ? 'yes' : 'no');
  };

  const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    addToCart(product, {
      quantity,
      variant: activeVariant?.name,
      unitPrice,
      originRect: { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 },
    });
  };

  const handleBuyNow = () => {
    addToCart(product, {
      quantity,
      variant: activeVariant?.name,
      unitPrice,
    });
    navigate('/checkout');
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      addToast('Enlace del repuesto copiado al portapapeles', 'info');
    } catch {
      addToast('Comparte este repuesto desde la barra de direcciones', 'info');
    }
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewAuthor.trim() || !reviewComment.trim()) {
      addToast('Completa tu nombre y comentario para publicar.', 'error');
      return;
    }
    addReview(product.id, {
      author: reviewAuthor.trim(),
      bikeModel: reviewBike.trim() || undefined,
      rating: reviewRating,
      title: reviewTitle.trim() || 'Excelente repuesto Suzuki',
      comment: reviewComment.trim(),
    });
    setReviewAuthor('');
    setReviewBike('');
    setReviewTitle('');
    setReviewComment('');
    setReviewRating(5);
  };

  const savings =
    product.originalPrice && product.originalPrice > unitPrice
      ? product.originalPrice - unitPrice
      : 0;

  return (
    <div className="bg-[#F6F8FC]/60 pb-24 lg:pb-16">
      {/* Breadcrumb Bar */}
      <div className="bg-white border-b border-[#E5EAF3]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-3.5">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-[#64748B]"
          >
            <Link to="/" className="hover:text-[#0B3C9E]">
              Inicio
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link to="/tienda" className="hover:text-[#0B3C9E]">
              Tienda
            </Link>
            {category && (
              <>
                <ChevronRight className="h-3.5 w-3.5" />
                <Link
                  to={`/categoria/${category.slug}`}
                  className="hover:text-[#0B3C9E]"
                >
                  {category.name}
                </Link>
              </>
            )}
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-[#0A1F5C] font-bold truncate max-w-[240px]">
              {product.name}
            </span>
          </nav>
        </div>
      </div>

      {/* MAIN PRODUCT SECTION */}
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT COLUMN: Gallery with Hover Zoom Lens + Thumbnails + Lightbox */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <div
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 100;
                const y = ((e.clientY - rect.top) / rect.height) * 100;
                setZoomPos({ x, y, active: true });
              }}
              onMouseLeave={() => setZoomPos((z) => ({ ...z, active: false }))}
              onClick={() => setLightboxOpen(true)}
              className="group relative aspect-[4/3] w-full rounded-[26px] bg-white shadow-fortaleza border border-[#E5EAF3] overflow-hidden cursor-zoom-in flex items-center justify-center p-8"
            >
              {product.discountPercent && !outOfStock && (
                <span className="absolute top-4 left-4 z-10 rounded-full bg-[#E10600] px-3 py-1 text-xs font-extrabold text-white shadow-sm">
                  -{product.discountPercent}%
                </span>
              )}

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxOpen(true);
                }}
                aria-label="Ampliar imagen en pantalla completa"
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#F6F8FC] text-[#0A1F5C] hover:bg-[#0B3C9E] hover:text-white transition-colors cursor-pointer"
              >
                <ZoomIn className="h-4 w-4" />
              </button>

              <img
                src={product.images[selectedImage]}
                alt={product.name}
                style={
                  zoomPos.active
                    ? {
                        transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                        transform: 'scale(1.65)',
                      }
                    : undefined
                }
                className="h-full w-full object-contain mix-blend-multiply transition-transform duration-150 ease-out"
              />
            </div>

            {/* Thumbnails */}
            <div className="mt-4 flex items-center gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedImage(idx)}
                  className={`h-20 w-24 rounded-2xl bg-white p-2 border transition-all cursor-pointer ${
                    idx === selectedImage
                      ? 'border-[#0B3C9E] ring-2 ring-[#0B3C9E]/20 shadow-sm'
                      : 'border-[#E5EAF3] hover:border-[#94A3B8]'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} vista ${idx + 1}`}
                    className="h-full w-full object-contain mix-blend-multiply"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: Contiguous Purchase Module */}
          <div className="lg:col-span-6 rounded-[26px] bg-white p-6 sm:p-8 shadow-fortaleza border border-[#E5EAF3]">
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0A1F5C] leading-tight">
              {product.name}
            </h1>

            <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
              <span className="font-semibold text-[#0B3C9E]">{product.brand}</span>
              <span>·</span>
              <span className="font-mono-num">SKU: {product.sku}</span>
            </div>

            {/* Rating + Availability */}
            <div className="mt-3 flex flex-wrap items-center gap-3 text-xs">
              <div className="flex items-center gap-1.5">
                <div className="flex text-amber-400">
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
                <button
                  type="button"
                  onClick={() => setActiveTab('resenas')}
                  className="font-bold text-[#0A1F5C] hover:text-[#0B3C9E] cursor-pointer"
                >
                  {product.rating.toFixed(1)} ({allReviews.length} reseñas)
                </button>
              </div>

              <span className="text-[#CBD5E1]">|</span>

              {outOfStock ? (
                <span className="font-bold text-[#E10600]">Agotado temporalmente</span>
              ) : (
                <span className="font-bold text-emerald-700">
                  En stock – {product.stock} unidades
                </span>
              )}
            </div>

            {/* Price Block */}
            <div className="mt-5 pb-5 border-b border-[#E5EAF3] flex flex-wrap items-baseline gap-3">
              <span className="font-display text-4xl font-extrabold text-[#0B3C9E] tabular-nums">
                ${unitPrice.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="text-lg font-medium text-[#94A3B8] line-through tabular-nums">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
              {savings > 0 && (
                <span className="rounded-full bg-[#FFF0F0] px-3 py-1 text-xs font-extrabold text-[#E10600]">
                  Ahorras ${savings.toFixed(2)}
                </span>
              )}
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#475569]">
              {product.shortDescription}
            </p>

            {/* Variant Selector */}
            {product.variants && (
              <div className="mt-5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#0A1F5C] mb-2">
                  {product.variants.label}
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.variants.options.map((opt, idx) => (
                    <button
                      key={opt.name}
                      type="button"
                      onClick={() => setSelectedVariantIdx(idx)}
                      className={`rounded-xl px-4 py-2 text-xs font-bold border transition-all cursor-pointer ${
                        idx === selectedVariantIdx
                          ? 'border-[#0B3C9E] bg-[#0B3C9E] text-white shadow-sm'
                          : 'border-[#E5EAF3] bg-[#F6F8FC] text-[#0F172A] hover:border-[#0B3C9E]'
                      }`}
                    >
                      {opt.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Compatibility Chips + Mini Verifier */}
            <div className="mt-6 rounded-2xl bg-[#F6F8FC] border border-[#E5EAF3] p-4">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#0A1F5C] mb-2">
                Modelos Suzuki Compatibles
              </p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {product.compatibleModels.map((model) => (
                  <span
                    key={model}
                    className="rounded-lg bg-white border border-[#DCE4F0] px-2.5 py-1 text-xs font-bold text-[#0B3C9E]"
                  >
                    {model}
                  </span>
                ))}
              </div>

              <div className="pt-3 border-t border-[#E5EAF3]">
                <p className="text-xs font-bold text-[#0F172A] mb-2">
                  ¿Es compatible con tu moto? Verifícalo al instante:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <select
                    value={checkModel}
                    onChange={(e) => {
                      setCheckModel(e.target.value);
                      setCompatResult('idle');
                    }}
                    aria-label="Selecciona modelo Suzuki"
                    className="sm:col-span-5 rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-xs font-semibold text-[#0F172A]"
                  >
                    <option value="">Elegir modelo...</option>
                    {SUZUKI_MODELS.map((m) => (
                      <option key={m} value={m}>
                        Suzuki {m}
                      </option>
                    ))}
                  </select>

                  <select
                    value={checkYear}
                    onChange={(e) => {
                      setCheckYear(e.target.value);
                      setCompatResult('idle');
                    }}
                    aria-label="Selecciona año"
                    className="sm:col-span-3 rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-xs font-semibold text-[#0F172A]"
                  >
                    {Array.from({ length: 22 }).map((_, i) => {
                      const yr = 2025 - i;
                      return (
                        <option key={yr} value={yr}>
                          {yr}
                        </option>
                      );
                    })}
                  </select>

                  <button
                    type="button"
                    onClick={handleVerifyCompatibility}
                    className="sm:col-span-4 rounded-xl bg-[#0A1F5C] px-3 py-2 text-xs font-bold text-white hover:bg-[#0B3C9E] transition-colors cursor-pointer"
                  >
                    Verificar
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  {compatResult === 'yes' && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mt-2.5 flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs font-bold text-emerald-800"
                    >
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                      <span>
                        ✔ Compatible con Suzuki {checkModel} ({checkYear}) — Ajuste OEM directo.
                      </span>
                    </motion.div>
                  )}
                  {compatResult === 'no' && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mt-2.5 flex items-center gap-2 rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs font-bold text-[#E10600]"
                    >
                      <XCircle className="h-4 w-4 shrink-0" />
                      <span>
                        ✘ No compatible con Suzuki {checkModel} ({checkYear}). Revisa nuestra tienda filtrada por tu modelo.
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Quantity + Primary Purchase Buttons */}
            <div className="mt-6 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center rounded-full border border-[#CBD5E1] bg-[#F6F8FC] px-1">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Restar unidad"
                    className="flex h-11 w-9 items-center justify-center text-[#0A1F5C] hover:text-[#E10600] cursor-pointer"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-9 text-center text-sm font-extrabold tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((q) => Math.min(product.stock || 1, q + 1))
                    }
                    aria-label="Sumar unidad"
                    className="flex h-11 w-9 items-center justify-center text-[#0A1F5C] hover:text-[#E10600] cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={outOfStock}
                  onClick={handleAddToCart}
                  className="btn-shimmer flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#0A1F5C] px-6 py-3.5 text-sm font-bold text-white shadow-md hover:bg-[#0B3C9E] disabled:bg-slate-300 transition-colors cursor-pointer"
                >
                  <ShoppingCart className="h-4 w-4" />
                  <span>{outOfStock ? 'Agotado' : 'Añadir al carrito'}</span>
                </button>

                <button
                  type="button"
                  disabled={outOfStock}
                  onClick={handleBuyNow}
                  className="btn-shimmer flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-full bg-[#E10600] px-6 py-3.5 text-sm font-bold text-white shadow-md hover:bg-[#c50500] disabled:bg-slate-300 transition-colors cursor-pointer"
                >
                  <Zap className="h-4 w-4" />
                  <span>Comprar ahora</span>
                </button>
              </div>

              <div className="flex items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => toggleFavorite(product)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#475569] hover:text-[#E10600] transition-colors cursor-pointer"
                >
                  <Heart
                    className={`h-4 w-4 ${
                      isFav ? 'fill-[#E10600] text-[#E10600]' : ''
                    }`}
                  />
                  <span>{isFav ? 'Guardado en favoritos' : 'Añadir a favoritos'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#475569] hover:text-[#0B3C9E] transition-colors cursor-pointer"
                >
                  <Share2 className="h-4 w-4" />
                  <span>Compartir</span>
                </button>
              </div>
            </div>

            {/* Mini Trust Strip */}
            <div className="mt-6 pt-5 border-t border-[#E5EAF3] grid grid-cols-3 gap-3 text-center">
              <div className="flex flex-col items-center gap-1">
                <ShieldCheck className="h-5 w-5 text-[#0B3C9E]" />
                <span className="text-[11px] font-bold text-[#0A1F5C]">Compra segura</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <Truck className="h-5 w-5 text-[#0B3C9E]" />
                <span className="text-[11px] font-bold text-[#0A1F5C]">Envío nacional</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <Award className="h-5 w-5 text-[#0B3C9E]" />
                <span className="text-[11px] font-bold text-[#0A1F5C]">Garantía Suzuki</span>
              </div>
            </div>
          </div>
        </div>

        {/* ANIMATED TABS: Descripción | Especificaciones | Compatibilidad | Reseñas */}
        <div className="mt-12 rounded-[26px] bg-white p-6 sm:p-8 shadow-fortaleza border border-[#E5EAF3]">
          <div
            role="tablist"
            className="flex flex-wrap gap-2 border-b border-[#E5EAF3] pb-4"
          >
            {(
              [
                { id: 'descripcion', label: 'Descripción' },
                { id: 'especificaciones', label: 'Especificaciones técnicas' },
                { id: 'compatibilidad', label: 'Compatibilidad' },
                { id: 'resenas', label: `Reseñas (${allReviews.length})` },
              ] as const
            ).map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative rounded-full px-5 py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0B3C9E] text-white'
                      : 'bg-[#F6F8FC] text-[#475569] hover:text-[#0A1F5C]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="pt-6"
            >
              {activeTab === 'descripcion' && (
                <div className="max-w-3xl space-y-4 text-sm sm:text-base leading-relaxed text-[#334155]">
                  <p>{product.description}</p>
                  <p>
                    Todos los repuestos despachados por <strong>LA FORTALEZA</strong> cuentan con verificación de número de parte OEM y garantía directa contra defectos de fabricación.
                  </p>
                </div>
              )}

              {activeTab === 'especificaciones' && (
                <div className="overflow-x-auto">
                  <table className="w-full max-w-2xl text-sm">
                    <tbody className="divide-y divide-[#E5EAF3]">
                      {product.specs.map((row) => (
                        <tr key={row.label}>
                          <th className="py-3 pr-6 text-left font-bold text-[#0A1F5C] w-2/5">
                            {row.label}
                          </th>
                          <td className="py-3 text-[#475569] font-medium">
                            {row.value}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === 'compatibilidad' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {product.compatibilityMatrix.map((entry) => (
                    <div
                      key={entry.model}
                      className="flex items-center justify-between rounded-2xl border border-[#E5EAF3] bg-[#F6F8FC] px-4 py-3"
                    >
                      <span className="font-display font-extrabold text-[#0A1F5C]">
                        Suzuki {entry.model}
                      </span>
                      <span className="font-mono-num text-xs font-bold text-[#0B3C9E]">
                        {entry.yearFrom} – {entry.yearTo}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'resenas' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {/* Left: Summary & Distribution */}
                  <div className="lg:col-span-4 space-y-4">
                    <div className="rounded-2xl bg-[#F6F8FC] border border-[#E5EAF3] p-5 text-center">
                      <p className="font-display text-5xl font-extrabold text-[#0A1F5C] tabular-nums">
                        {product.rating.toFixed(1)}
                      </p>
                      <div className="mt-1.5 flex justify-center text-amber-400">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-amber-400" />
                        ))}
                      </div>
                      <p className="mt-1 text-xs font-semibold text-[#64748B]">
                        Basado en {allReviews.length} opiniones verificadas
                      </p>

                      <div className="mt-4 space-y-1.5 text-xs">
                        {[5, 4, 3, 2, 1].map((star) => {
                          const count = allReviews.filter(
                            (r) => Math.round(r.rating) === star
                          ).length;
                          const pct =
                            allReviews.length > 0
                              ? (count / allReviews.length) * 100
                              : star === 5
                                ? 88
                                : star === 4
                                  ? 12
                                  : 0;
                          return (
                            <div key={star} className="flex items-center gap-2">
                              <span className="w-7 text-right font-bold text-[#0A1F5C] tabular-nums">
                                {star}★
                              </span>
                              <div className="h-2 flex-1 rounded-full bg-[#DCE9FB] overflow-hidden">
                                <div
                                  className="h-full rounded-full bg-[#0B3C9E]"
                                  style={{ width: `${pct}%` }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Write a Review Form */}
                    <form
                      onSubmit={handleSubmitReview}
                      className="rounded-2xl border border-[#E5EAF3] p-5 space-y-3"
                    >
                      <h4 className="font-display text-base font-extrabold text-[#0A1F5C]">
                        Escribe tu reseña
                      </h4>

                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((n) => (
                          <button
                            key={n}
                            type="button"
                            onClick={() => setReviewRating(n)}
                            aria-label={`${n} estrellas`}
                            className="p-0.5 cursor-pointer"
                          >
                            <Star
                              className={`h-5 w-5 ${
                                n <= reviewRating
                                  ? 'fill-amber-400 text-amber-400'
                                  : 'text-slate-300'
                              }`}
                            />
                          </button>
                        ))}
                      </div>

                      <input
                        type="text"
                        required
                        value={reviewAuthor}
                        onChange={(e) => setReviewAuthor(e.target.value)}
                        placeholder="Tu nombre"
                        className="w-full rounded-xl border border-[#E5EAF3] bg-[#F6F8FC] px-3.5 py-2 text-xs text-[#0F172A]"
                      />
                      <input
                        type="text"
                        value={reviewBike}
                        onChange={(e) => setReviewBike(e.target.value)}
                        placeholder="Tu moto (ej. GSX-R600 2020)"
                        className="w-full rounded-xl border border-[#E5EAF3] bg-[#F6F8FC] px-3.5 py-2 text-xs text-[#0F172A]"
                      />
                      <input
                        type="text"
                        value={reviewTitle}
                        onChange={(e) => setReviewTitle(e.target.value)}
                        placeholder="Título breve"
                        className="w-full rounded-xl border border-[#E5EAF3] bg-[#F6F8FC] px-3.5 py-2 text-xs text-[#0F172A]"
                      />
                      <textarea
                        rows={3}
                        required
                        value={reviewComment}
                        onChange={(e) => setReviewComment(e.target.value)}
                        placeholder="Cuéntanos tu experiencia con este repuesto..."
                        className="w-full rounded-xl border border-[#E5EAF3] bg-[#F6F8FC] px-3.5 py-2 text-xs text-[#0F172A]"
                      />
                      <button
                        type="submit"
                        className="w-full rounded-full bg-[#0A1F5C] py-2.5 text-xs font-bold text-white hover:bg-[#0B3C9E] transition-colors cursor-pointer"
                      >
                        Publicar reseña
                      </button>
                    </form>
                  </div>

                  {/* Right: Reviews List */}
                  <div className="lg:col-span-8 space-y-4">
                    {allReviews.length === 0 ? (
                      <div className="rounded-2xl bg-[#F6F8FC] p-8 text-center">
                        <p className="font-display font-bold text-[#0A1F5C]">
                          Aún no hay reseñas escritas para este repuesto
                        </p>
                        <p className="text-xs text-[#64748B] mt-1">
                          Sé el primero en compartir tu opinión con la comunidad Suzuki.
                        </p>
                      </div>
                    ) : (
                      allReviews.map((rev) => (
                        <div
                          key={rev.id}
                          className="rounded-2xl border border-[#E5EAF3] p-5 bg-white"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <p className="font-display text-sm font-extrabold text-[#0A1F5C]">
                                {rev.author}
                                {rev.bikeModel && (
                                  <span className="ml-2 text-xs font-semibold text-[#0B3C9E]">
                                    · {rev.bikeModel}
                                  </span>
                                )}
                              </p>
                              <div className="flex items-center gap-1 mt-0.5 text-amber-400">
                                {Array.from({ length: 5 }).map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`h-3.5 w-3.5 ${
                                      i < rev.rating ? 'fill-amber-400' : 'text-slate-200'
                                    }`}
                                  />
                                ))}
                              </div>
                            </div>
                            <span className="text-xs text-[#64748B]">{rev.date}</span>
                          </div>
                          <p className="mt-2.5 text-sm font-bold text-[#0F172A]">
                            {rev.title}
                          </p>
                          <p className="mt-1 text-sm text-[#475569] leading-relaxed">
                            {rev.comment}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* RELATED PRODUCTS */}
        {relatedProducts.length > 0 && (
          <section className="mt-14">
            <div className="h-[3.5px] w-11 rounded-full bg-[#E10600] mb-2" />
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F172A] mb-6">
              Productos <span className="text-[#0B3C9E]">Relacionados</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {relatedProducts.map((item, idx) => (
                <ProductCard key={item.id} product={item} showRating index={idx} />
              ))}
            </div>
          </section>
        )}

        {/* ALSO BOUGHT */}
        <section className="mt-14">
          <div className="h-[3.5px] w-11 rounded-full bg-[#E10600] mb-2" />
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F172A] mb-6">
            Otros clientes <span className="text-[#0B3C9E]">también compraron</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {alsoBoughtProducts.map((item, idx) => (
              <ProductCard key={item.id} product={item} showRating index={idx} />
            ))}
          </div>
        </section>
      </div>

      {/* MOBILE STICKY BOTTOM BUY BAR */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 bg-white/95 backdrop-blur-md border-t border-[#E5EAF3] px-4 py-3 shadow-[0_-8px_24px_rgba(10,31,92,0.1)] lg:hidden">
        <div>
          <p className="text-[11px] font-semibold text-[#64748B] truncate max-w-[140px]">
            {product.name}
          </p>
          <p className="font-display text-xl font-extrabold text-[#0B3C9E] tabular-nums leading-none">
            ${unitPrice.toFixed(2)}
          </p>
        </div>
        <button
          type="button"
          disabled={outOfStock}
          onClick={handleAddToCart}
          className="inline-flex items-center gap-2 rounded-full bg-[#0A1F5C] px-5 py-3 text-xs font-bold text-white"
        >
          <ShoppingCart className="h-4 w-4" />
          {outOfStock ? 'Agotado' : 'Añadir al carrito'}
        </button>
      </div>

      {/* FULLSCREEN LIGHTBOX */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#0A1F5C]/90 backdrop-blur-md p-6"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Cerrar galería"
              className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#0A1F5C] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.div
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.92 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-3xl w-full rounded-[28px] bg-white p-8 shadow-2xl"
            >
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="mx-auto max-h-[68vh] w-full object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
