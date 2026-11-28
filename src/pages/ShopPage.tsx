import { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Search,
  SlidersHorizontal,
  X,
  ChevronDown,
  ChevronRight,
  LayoutGrid,
  List,
  Star,
  RotateCcw,
  ArrowRight,
} from 'lucide-react';
import { CATEGORIES, getCategoryBySlug } from '../data/categories';
import {
  POPULAR_TAGS,
  PRODUCT_BRANDS,
  PRODUCTS,
  SUZUKI_MODELS,
} from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { usePageMeta } from '../hooks/usePageMeta';

const MAX_CATALOG_PRICE = 220;

type SortKey = 'popularidad' | 'recientes' | 'precio-asc' | 'precio-desc' | 'valoracion';

function CollapsibleFilterSection({
  title,
  defaultOpen = true,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="rounded-[20px] bg-white p-4 shadow-[0_6px_26px_rgba(10,31,92,0.05)] border border-[#E5EAF3]">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between text-left cursor-pointer"
        aria-expanded={open}
      >
        <span className="font-display text-sm font-extrabold text-[#0A1F5C]">
          {title}
        </span>
        <ChevronDown
          className={`h-4 w-4 text-[#64748B] transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden"
          >
            <div className="pt-3.5">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ShopPage() {
  const { slug: routeCategorySlug } = useParams<{ slug?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();

  const currentCategory = routeCategorySlug
    ? getCategoryBySlug(routeCategorySlug)
    : undefined;

  usePageMeta(
    currentCategory ? `${currentCategory.name} — Tienda` : 'Tienda de Repuestos Suzuki',
    currentCategory?.description ??
      'Filtra repuestos originales Suzuki por modelo de moto, categoría, marca y precio.'
  );

  // Sync filter state from URL params
  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [selectedCategory, setSelectedCategory] = useState(
    routeCategorySlug ?? searchParams.get('categoria') ?? ''
  );
  const [selectedSubcategory, setSelectedSubcategory] = useState(
    searchParams.get('sub') ?? ''
  );
  const [minPrice, setMinPrice] = useState(Number(searchParams.get('min') ?? 0));
  const [maxPrice, setMaxPrice] = useState(
    Number(searchParams.get('max') ?? MAX_CATALOG_PRICE)
  );
  const [draftMin, setDraftMin] = useState(minPrice);
  const [draftMax, setDraftMax] = useState(maxPrice);

  const [selectedModels, setSelectedModels] = useState<string[]>(() =>
    searchParams.get('modelos') ? searchParams.get('modelos')!.split(',') : []
  );
  const [selectedBrands, setSelectedBrands] = useState<string[]>(() =>
    searchParams.get('marcas') ? searchParams.get('marcas')!.split(',') : []
  );
  const [availability, setAvailability] = useState<'all' | 'in-stock' | 'out-of-stock'>(
    (searchParams.get('stock') as 'all' | 'in-stock' | 'out-of-stock') || 'all'
  );
  const [minRating, setMinRating] = useState(Number(searchParams.get('rating') ?? 0));
  const [selectedTag, setSelectedTag] = useState(searchParams.get('etiqueta') ?? '');

  const [sortBy, setSortBy] = useState<SortKey>(
    (searchParams.get('orden') as SortKey) || 'popularidad'
  );
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [perPage, setPerPage] = useState<12 | 24>(12);
  const [page, setPage] = useState(1);

  const [expandedCatSlug, setExpandedCatSlug] = useState<string | null>(
    routeCategorySlug ?? null
  );
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [isFiltering, setIsFiltering] = useState(false);

  // React to route category slug changes
  useEffect(() => {
    setSelectedCategory(routeCategorySlug ?? searchParams.get('categoria') ?? '');
    setSelectedSubcategory('');
    setExpandedCatSlug(routeCategorySlug ?? null);
    setPage(1);
  }, [routeCategorySlug]);

  // React to navbar search param updates
  useEffect(() => {
    const urlQ = searchParams.get('q') ?? '';
    if (urlQ !== query) setQuery(urlQ);
    const urlTag = searchParams.get('etiqueta') ?? '';
    if (urlTag !== selectedTag) setSelectedTag(urlTag);
  }, [searchParams]);

  // Reflect active filters into URL query params
  useEffect(() => {
    const next = new URLSearchParams();
    if (query.trim()) next.set('q', query.trim());
    if (!routeCategorySlug && selectedCategory) next.set('categoria', selectedCategory);
    if (selectedSubcategory) next.set('sub', selectedSubcategory);
    if (minPrice > 0) next.set('min', String(minPrice));
    if (maxPrice < MAX_CATALOG_PRICE) next.set('max', String(maxPrice));
    if (selectedModels.length) next.set('modelos', selectedModels.join(','));
    if (selectedBrands.length) next.set('marcas', selectedBrands.join(','));
    if (availability !== 'all') next.set('stock', availability);
    if (minRating > 0) next.set('rating', String(minRating));
    if (selectedTag) next.set('etiqueta', selectedTag);
    if (sortBy !== 'popularidad') next.set('orden', sortBy);

    setSearchParams(next, { replace: true });
  }, [
    query,
    selectedCategory,
    selectedSubcategory,
    minPrice,
    maxPrice,
    selectedModels,
    selectedBrands,
    availability,
    minRating,
    selectedTag,
    sortBy,
    routeCategorySlug,
  ]);

  // Brief crisp skeleton feedback on filter interactions
  const triggerFilterPulse = () => {
    setIsFiltering(true);
    setPage(1);
    setTimeout(() => setIsFiltering(false), 180);
  };

  const toggleItem = (
    list: string[],
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    val: string
  ) => {
    triggerFilterPulse();
    setter(list.includes(val) ? list.filter((x) => x !== val) : [...list, val]);
  };

  const clearAllFilters = () => {
    triggerFilterPulse();
    setQuery('');
    if (!routeCategorySlug) setSelectedCategory('');
    setSelectedSubcategory('');
    setMinPrice(0);
    setMaxPrice(MAX_CATALOG_PRICE);
    setDraftMin(0);
    setDraftMax(MAX_CATALOG_PRICE);
    setSelectedModels([]);
    setSelectedBrands([]);
    setAvailability('all');
    setMinRating(0);
    setSelectedTag('');
    setSortBy('popularidad');
  };

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = PRODUCTS.filter((p) => {
      if (selectedCategory && p.categorySlug !== selectedCategory) return false;
      if (selectedSubcategory && p.subcategory !== selectedSubcategory) return false;
      if (p.price < minPrice || p.price > maxPrice) return false;
      if (
        selectedModels.length > 0 &&
        !selectedModels.some((m) => p.compatibleModels.includes(m))
      )
        return false;
      if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) return false;
      if (availability === 'in-stock' && p.stock <= 0) return false;
      if (availability === 'out-of-stock' && p.stock > 0) return false;
      if (minRating > 0 && p.rating < minRating) return false;
      if (selectedTag && !p.tags.includes(selectedTag)) return false;
      if (q) {
        const hay = `${p.name} ${p.shortCompatibility} ${p.brand} ${p.sku} ${p.compatibleModels.join(' ')} ${p.tags.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      switch (sortBy) {
        case 'precio-asc':
          return a.price - b.price;
        case 'precio-desc':
          return b.price - a.price;
        case 'valoracion':
          return b.rating - a.rating || b.reviewCount - a.reviewCount;
        case 'recientes':
          return Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)) || b.reviewCount - a.reviewCount;
        case 'popularidad':
        default:
          return (
            Number(b.featured) - Number(a.featured) || b.reviewCount - a.reviewCount
          );
      }
    });
  }, [
    query,
    selectedCategory,
    selectedSubcategory,
    minPrice,
    maxPrice,
    selectedModels,
    selectedBrands,
    availability,
    minRating,
    selectedTag,
    sortBy,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / perPage));
  const safePage = Math.min(page, totalPages);
  const paginatedProducts = filteredProducts.slice(
    (safePage - 1) * perPage,
    safePage * perPage
  );

  // Active removable filter chips
  const activeChips: { label: string; onRemove: () => void }[] = [];
  if (query.trim()) {
    activeChips.push({
      label: `Búsqueda: "${query}"`,
      onRemove: () => {
        triggerFilterPulse();
        setQuery('');
      },
    });
  }
  if (!routeCategorySlug && selectedCategory) {
    const c = getCategoryBySlug(selectedCategory);
    activeChips.push({
      label: `Categoría: ${c?.name ?? selectedCategory}`,
      onRemove: () => {
        triggerFilterPulse();
        setSelectedCategory('');
        setSelectedSubcategory('');
      },
    });
  }
  if (selectedSubcategory) {
    activeChips.push({
      label: selectedSubcategory,
      onRemove: () => {
        triggerFilterPulse();
        setSelectedSubcategory('');
      },
    });
  }
  if (minPrice > 0 || maxPrice < MAX_CATALOG_PRICE) {
    activeChips.push({
      label: `Precio: $${minPrice} – $${maxPrice}`,
      onRemove: () => {
        triggerFilterPulse();
        setMinPrice(0);
        setMaxPrice(MAX_CATALOG_PRICE);
        setDraftMin(0);
        setDraftMax(MAX_CATALOG_PRICE);
      },
    });
  }
  selectedModels.forEach((m) =>
    activeChips.push({
      label: `Modelo: ${m}`,
      onRemove: () => toggleItem(selectedModels, setSelectedModels, m),
    })
  );
  selectedBrands.forEach((b) =>
    activeChips.push({
      label: `Marca: ${b}`,
      onRemove: () => toggleItem(selectedBrands, setSelectedBrands, b),
    })
  );
  if (availability !== 'all') {
    activeChips.push({
      label: availability === 'in-stock' ? 'Solo en stock' : 'Agotados',
      onRemove: () => {
        triggerFilterPulse();
        setAvailability('all');
      },
    });
  }
  if (minRating > 0) {
    activeChips.push({
      label: `${minRating}+ estrellas`,
      onRemove: () => {
        triggerFilterPulse();
        setMinRating(0);
      },
    });
  }
  if (selectedTag) {
    activeChips.push({
      label: `Etiqueta: ${selectedTag}`,
      onRemove: () => {
        triggerFilterPulse();
        setSelectedTag('');
      },
    });
  }

  const sidebarContent = (
    <div className="space-y-4">
      {/* 1. Product Search */}
      <div className="rounded-[20px] bg-white p-4 shadow-[0_6px_26px_rgba(10,31,92,0.05)] border border-[#E5EAF3]">
        <label
          htmlFor="shop-search"
          className="block font-display text-sm font-extrabold text-[#0A1F5C] mb-2.5"
        >
          Buscar repuesto
        </label>
        <div className="relative">
          <input
            id="shop-search"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="SKU, modelo o pieza..."
            className="w-full rounded-full bg-[#F6F8FC] border border-[#E5EAF3] pl-4 pr-9 py-2 text-sm text-[#0F172A] focus:bg-white focus:border-[#0B3C9E]"
          />
          <Search className="h-4 w-4 text-[#64748B] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

      {/* 2. Categories with Counts & Expandable Subcategories */}
      <CollapsibleFilterSection title="Categorías">
        <ul className="space-y-1">
          <li>
            <button
              type="button"
              onClick={() => {
                triggerFilterPulse();
                setSelectedCategory('');
                setSelectedSubcategory('');
              }}
              className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                !selectedCategory
                  ? 'bg-[#EEF4FD] text-[#0B3C9E]'
                  : 'text-[#334155] hover:bg-[#F6F8FC]'
              }`}
            >
              <span>Todas las categorías</span>
              <span className="tabular-nums text-[#64748B]">({PRODUCTS.length})</span>
            </button>
          </li>

          {CATEGORIES.map((cat) => {
            const count = PRODUCTS.filter((p) => p.categorySlug === cat.slug).length;
            const active = selectedCategory === cat.slug;
            const expanded = expandedCatSlug === cat.slug || active;

            return (
              <li key={cat.slug}>
                <div className="flex items-center">
                  <button
                    type="button"
                    onClick={() => {
                      triggerFilterPulse();
                      setSelectedCategory(active ? '' : cat.slug);
                      setSelectedSubcategory('');
                      setExpandedCatSlug(active ? null : cat.slug);
                    }}
                    className={`flex flex-1 items-center justify-between rounded-xl px-2.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#EEF4FD] text-[#0B3C9E] font-bold'
                        : 'text-[#334155] hover:bg-[#F6F8FC]'
                    }`}
                  >
                    <span className="truncate">{cat.name}</span>
                    <span className="tabular-nums text-[#64748B] ml-2">({count})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedCatSlug(expanded ? null : cat.slug)
                    }
                    aria-label={`Expandir ${cat.name}`}
                    className="p-1.5 text-[#64748B] hover:text-[#0B3C9E] cursor-pointer"
                  >
                    <ChevronRight
                      className={`h-3.5 w-3.5 transition-transform ${
                        expanded ? 'rotate-90' : ''
                      }`}
                    />
                  </button>
                </div>

                <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.ul
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden pl-4 pr-1 py-1 space-y-0.5"
                    >
                      {cat.subcategories.map((sub) => {
                        const subActive = selectedSubcategory === sub;
                        return (
                          <li key={sub}>
                            <button
                              type="button"
                              onClick={() => {
                                triggerFilterPulse();
                                setSelectedCategory(cat.slug);
                                setSelectedSubcategory(subActive ? '' : sub);
                              }}
                              className={`w-full text-left rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
                                subActive
                                  ? 'text-[#E10600] font-bold bg-[#FFF5F5]'
                                  : 'text-[#64748B] hover:text-[#0B3C9E]'
                              }`}
                            >
                              {sub}
                            </button>
                          </li>
                        );
                      })}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </CollapsibleFilterSection>

      {/* 3. Dual-Handle Price Filter */}
      <CollapsibleFilterSection title="Rango de Precio">
        <div className="space-y-3.5">
          <div className="relative h-6 flex items-center">
            <div className="h-1.5 w-full rounded-full bg-[#E5EAF3]" />
            <div
              className="absolute h-1.5 rounded-full bg-[#0B3C9E]"
              style={{
                left: `${(draftMin / MAX_CATALOG_PRICE) * 100}%`,
                right: `${100 - (draftMax / MAX_CATALOG_PRICE) * 100}%`,
              }}
            />
            <input
              type="range"
              min={0}
              max={MAX_CATALOG_PRICE}
              value={draftMin}
              onChange={(e) =>
                setDraftMin(Math.min(Number(e.target.value), draftMax - 5))
              }
              aria-label="Precio mínimo"
              className="dual-range absolute inset-0 w-full"
            />
            <input
              type="range"
              min={0}
              max={MAX_CATALOG_PRICE}
              value={draftMax}
              onChange={(e) =>
                setDraftMax(Math.max(Number(e.target.value), draftMin + 5))
              }
              aria-label="Precio máximo"
              className="dual-range absolute inset-0 w-full"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <span className="text-[10px] font-bold uppercase text-[#64748B]">Mín ($)</span>
              <input
                type="number"
                min={0}
                max={draftMax}
                value={draftMin}
                onChange={(e) => setDraftMin(Math.max(0, Number(e.target.value)))}
                className="mt-0.5 w-full rounded-xl border border-[#E5EAF3] bg-[#F6F8FC] px-2.5 py-1.5 text-xs font-bold tabular-nums text-[#0F172A]"
              />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase text-[#64748B]">Máx ($)</span>
              <input
                type="number"
                min={draftMin}
                max={MAX_CATALOG_PRICE}
                value={draftMax}
                onChange={(e) =>
                  setDraftMax(Math.min(MAX_CATALOG_PRICE, Number(e.target.value)))
                }
                className="mt-0.5 w-full rounded-xl border border-[#E5EAF3] bg-[#F6F8FC] px-2.5 py-1.5 text-xs font-bold tabular-nums text-[#0F172A]"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              triggerFilterPulse();
              setMinPrice(draftMin);
              setMaxPrice(draftMax);
            }}
            className="w-full rounded-full bg-[#0A1F5C] py-2 text-xs font-bold text-white hover:bg-[#0B3C9E] transition-colors cursor-pointer"
          >
            Filtrar precio
          </button>
        </div>
      </CollapsibleFilterSection>

      {/* 4. Compatible Suzuki Model */}
      <CollapsibleFilterSection title="Modelo Suzuki Compatible">
        <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
          {SUZUKI_MODELS.map((model) => {
            const checked = selectedModels.includes(model);
            return (
              <label
                key={model}
                className="flex items-center gap-2.5 text-xs font-medium text-[#334155] hover:text-[#0B3C9E] cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() =>
                    toggleItem(selectedModels, setSelectedModels, model)
                  }
                  className="h-4 w-4 rounded border-[#CBD5E1] text-[#0B3C9E] accent-[#0B3C9E]"
                />
                <span>{model}</span>
              </label>
            );
          })}
        </div>
      </CollapsibleFilterSection>

      {/* 5. Brand */}
      <CollapsibleFilterSection title="Marca">
        <div className="space-y-2">
          {PRODUCT_BRANDS.map((brand) => {
            const checked = selectedBrands.includes(brand);
            return (
              <label
                key={brand}
                className="flex items-center gap-2.5 text-xs font-medium text-[#334155] hover:text-[#0B3C9E] cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() =>
                    toggleItem(selectedBrands, setSelectedBrands, brand)
                  }
                  className="h-4 w-4 rounded border-[#CBD5E1] accent-[#0B3C9E]"
                />
                <span>{brand}</span>
              </label>
            );
          })}
        </div>
      </CollapsibleFilterSection>

      {/* 6. Availability */}
      <CollapsibleFilterSection title="Disponibilidad" defaultOpen={false}>
        <div className="space-y-1.5">
          {[
            { id: 'all', label: 'Todos' },
            { id: 'in-stock', label: 'En stock (envío inmediato)' },
            { id: 'out-of-stock', label: 'Agotado' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => {
                triggerFilterPulse();
                setAvailability(opt.id as 'all' | 'in-stock' | 'out-of-stock');
              }}
              className={`w-full text-left rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                availability === opt.id
                  ? 'bg-[#EEF4FD] text-[#0B3C9E]'
                  : 'text-[#475569] hover:bg-[#F6F8FC]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </CollapsibleFilterSection>

      {/* 7. Star Rating */}
      <CollapsibleFilterSection title="Valoración" defaultOpen={false}>
        <div className="space-y-1.5">
          {[5, 4].map((stars) => {
            const active = minRating === stars;
            return (
              <button
                key={stars}
                type="button"
                onClick={() => {
                  triggerFilterPulse();
                  setMinRating(active ? 0 : stars);
                }}
                className={`flex w-full items-center gap-2 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#EEF4FD] text-[#0B3C9E]'
                    : 'text-[#475569] hover:bg-[#F6F8FC]'
                }`}
              >
                <span className="flex items-center text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-3.5 w-3.5 ${
                        i < stars ? 'fill-amber-400 text-amber-400' : 'text-slate-200'
                      }`}
                    />
                  ))}
                </span>
                <span>{stars === 5 ? '5.0' : `${stars}.0 o más`}</span>
              </button>
            );
          })}
        </div>
      </CollapsibleFilterSection>

      {/* 8. Popular Tags */}
      <CollapsibleFilterSection title="Etiquetas Populares">
        <div className="flex flex-wrap gap-1.5">
          {POPULAR_TAGS.map((tag) => {
            const active = selectedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => {
                  triggerFilterPulse();
                  setSelectedTag(active ? '' : tag);
                }}
                className={`rounded-full px-3 py-1 text-[11px] font-bold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#E10600] text-white shadow-xs'
                    : 'bg-[#F6F8FC] text-[#334155] border border-[#E5EAF3] hover:border-[#0B3C9E] hover:text-[#0B3C9E]'
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </CollapsibleFilterSection>

      {/* 9. Mini Promo Banner with Diagonal Red/Blue Stripes */}
      <div className="relative overflow-hidden rounded-[22px] bg-[#0A1F5C] p-5 text-white shadow-fortaleza">
        <div className="pointer-events-none absolute -right-6 -top-8 h-48 w-10 -skew-x-[25deg] bg-[#E10600]/85" />
        <div className="pointer-events-none absolute right-6 -top-8 h-48 w-6 -skew-x-[25deg] bg-[#1D5FD6]/85" />
        <div className="relative z-10">
          <h4 className="font-display text-lg font-extrabold leading-tight">
            10% OFF en tu primera compra
          </h4>
          <p className="text-xs text-white/80 mt-1.5">
            Usa el cupón <strong className="text-white font-mono-num">FORTALEZA10</strong> al pagar.
          </p>
          <Link
            to="/carrito"
            className="mt-3.5 inline-flex items-center gap-1.5 text-xs font-bold text-sky-300 hover:text-white transition-colors"
          >
            Ir al carrito
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Reset All Button */}
      {activeChips.length > 0 && (
        <button
          type="button"
          onClick={clearAllFilters}
          className="flex w-full items-center justify-center gap-2 rounded-full border border-[#E10600]/30 bg-[#FFF5F5] py-2.5 text-xs font-bold text-[#E10600] hover:bg-[#E10600] hover:text-white transition-colors cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Limpiar todos los filtros
        </button>
      )}
    </div>
  );

  const showingFrom = filteredProducts.length === 0 ? 0 : (safePage - 1) * perPage + 1;
  const showingTo = Math.min(safePage * perPage, filteredProducts.length);

  return (
    <div className="bg-[#F6F8FC]/65 min-h-screen pb-16">
      {/* Page Header Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#FFFFFF] via-[#F4F8FF] to-[#E6F0FD] border-b border-[#E5EAF3]">
        <div className="pointer-events-none absolute -top-10 right-[8%] h-56 w-12 -skew-x-[25deg] bg-[#E10600]/80 hidden md:block" />
        <div className="pointer-events-none absolute -top-10 right-[5.5%] h-56 w-8 -skew-x-[25deg] bg-[#0B3C9E]/85 hidden md:block" />

        <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-[#64748B] mb-3">
            <Link to="/" className="hover:text-[#0B3C9E] transition-colors">
              Inicio
            </Link>
            <span>/</span>
            <Link to="/tienda" className="hover:text-[#0B3C9E] transition-colors">
              Tienda
            </Link>
            {currentCategory && (
              <>
                <span>/</span>
                <span className="text-[#0A1F5C] font-bold">{currentCategory.name}</span>
              </>
            )}
          </nav>

          <div className="h-[3.5px] w-11 rounded-full bg-[#E10600] mb-2" />
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0A1F5C]">
            {currentCategory ? (
              <>
                Repuestos de{' '}
                <span className="text-[#0B3C9E]">{currentCategory.name}</span>
              </>
            ) : (
              <>
                Tienda <span className="text-[#0B3C9E]">Suzuki</span>
              </>
            )}
          </h1>
          <p className="mt-1.5 text-sm text-[#475569] max-w-2xl">
            {currentCategory
              ? currentCategory.description
              : `Mostrando ${showingFrom}–${showingTo} de ${filteredProducts.length} repuestos originales disponibles.`}
          </p>
        </div>
      </div>

      {/* Main 2-Column Layout */}
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 mt-8">
        <div className="flex flex-col lg:flex-row items-start gap-7">
          {/* LEFT DESKTOP SIDEBAR (280px) */}
          <aside className="hidden lg:block w-[280px] shrink-0">
            {sidebarContent}
          </aside>

          {/* RIGHT CATALOG COLUMN */}
          <div className="flex-1 min-w-0 w-full">
            {/* Top Controls Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-[20px] bg-white px-4 py-3 shadow-[0_6px_26px_rgba(10,31,92,0.05)] border border-[#E5EAF3] mb-5">
              <div className="flex items-center gap-3">
                {/* Mobile Filter Drawer Trigger */}
                <button
                  type="button"
                  onClick={() => setMobileDrawerOpen(true)}
                  className="lg:hidden inline-flex items-center gap-2 rounded-full bg-[#0A1F5C] px-4 py-2 text-xs font-bold text-white cursor-pointer"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  Filtros
                  {activeChips.length > 0 && (
                    <span className="ml-0.5 rounded-full bg-[#E10600] px-1.5 py-0.5 text-[10px]">
                      {activeChips.length}
                    </span>
                  )}
                </button>

                <p className="text-xs sm:text-sm font-medium text-[#64748B] tabular-nums">
                  Mostrando <strong className="text-[#0A1F5C]">{showingFrom}–{showingTo}</strong> de{' '}
                  <strong className="text-[#0A1F5C]">{filteredProducts.length}</strong> resultados
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {/* Sort Selector */}
                <select
                  value={sortBy}
                  onChange={(e) => {
                    triggerFilterPulse();
                    setSortBy(e.target.value as SortKey);
                  }}
                  aria-label="Ordenar productos"
                  className="rounded-full border border-[#E5EAF3] bg-[#F6F8FC] px-3.5 py-2 text-xs font-bold text-[#0A1F5C] focus:border-[#0B3C9E] cursor-pointer"
                >
                  <option value="popularidad">Ordenar: Popularidad</option>
                  <option value="recientes">Más recientes</option>
                  <option value="precio-asc">Precio: menor a mayor</option>
                  <option value="precio-desc">Precio: mayor a menor</option>
                  <option value="valoracion">Mejor valorados</option>
                </select>

                {/* Per-Page Selector */}
                <select
                  value={perPage}
                  onChange={(e) => {
                    setPerPage(Number(e.target.value) as 12 | 24);
                    setPage(1);
                  }}
                  aria-label="Productos por página"
                  className="hidden sm:block rounded-full border border-[#E5EAF3] bg-[#F6F8FC] px-3 py-2 text-xs font-bold text-[#0A1F5C] cursor-pointer"
                >
                  <option value={12}>12 / pág</option>
                  <option value={24}>24 / pág</option>
                </select>

                {/* View Mode Toggle */}
                <div className="flex items-center rounded-full border border-[#E5EAF3] bg-[#F6F8FC] p-1">
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    aria-label="Vista cuadrícula"
                    className={`rounded-full p-1.5 transition-colors cursor-pointer ${
                      viewMode === 'grid'
                        ? 'bg-[#0B3C9E] text-white'
                        : 'text-[#64748B] hover:text-[#0A1F5C]'
                    }`}
                  >
                    <LayoutGrid className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('list')}
                    aria-label="Vista lista"
                    className={`rounded-full p-1.5 transition-colors cursor-pointer ${
                      viewMode === 'list'
                        ? 'bg-[#0B3C9E] text-white'
                        : 'text-[#64748B] hover:text-[#0A1F5C]'
                    }`}
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Active Filter Chips */}
            {activeChips.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 mb-5">
                {activeChips.map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={chip.onRemove}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#DCE4F0] px-3 py-1 text-xs font-bold text-[#0A1F5C] hover:border-[#E10600] hover:text-[#E10600] transition-colors cursor-pointer"
                  >
                    <span>{chip.label}</span>
                    <X className="h-3 w-3" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="text-xs font-bold text-[#E10600] hover:underline px-2 cursor-pointer"
                >
                  Limpiar todo
                </button>
              </div>
            )}

            {/* Skeleton Loaders / Product Grid / Empty State */}
            {isFiltering ? (
              <div
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5'
                    : 'space-y-4'
                }
              >
                {Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="rounded-[22px] bg-white p-5 border border-[#E5EAF3] animate-pulse"
                  >
                    <div className="aspect-[4/3] rounded-2xl bg-[#EEF4FD] mb-4" />
                    <div className="h-4 w-3/4 rounded bg-[#E5EAF3] mb-2" />
                    <div className="h-3 w-1/2 rounded bg-[#EEF4FD] mb-4" />
                    <div className="flex justify-between items-center">
                      <div className="h-6 w-20 rounded bg-[#E5EAF3]" />
                      <div className="h-10 w-10 rounded-full bg-[#DCE9FB]" />
                    </div>
                  </div>
                ))}
              </div>
            ) : paginatedProducts.length === 0 ? (
              <div className="rounded-[24px] bg-white p-12 text-center shadow-fortaleza border border-[#E5EAF3]">
                <p className="font-display text-2xl font-extrabold text-[#0A1F5C]">
                  No encontramos repuestos con esos filtros
                </p>
                <p className="mt-2 text-sm text-[#64748B] max-w-md mx-auto">
                  Prueba ampliando el rango de precio o quitando algunos filtros para explorar todo el catálogo Suzuki.
                </p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0B3C9E] px-6 py-3 text-sm font-bold text-white hover:bg-[#0A1F5C] transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                  Restablecer filtros
                </button>
              </div>
            ) : (
              <motion.div
                layout
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5'
                    : 'space-y-4'
                }
              >
                {paginatedProducts.map((product, idx) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    showRating
                    viewMode={viewMode}
                    index={idx}
                  />
                ))}
              </motion.div>
            )}

            {/* Numbered Pagination */}
            {totalPages > 1 && !isFiltering && (
              <nav
                aria-label="Paginación de productos"
                className="mt-10 flex items-center justify-center gap-2"
              >
                {Array.from({ length: totalPages }).map((_, idx) => {
                  const num = idx + 1;
                  const active = num === safePage;
                  return (
                    <button
                      key={num}
                      type="button"
                      onClick={() => {
                        setPage(num);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-extrabold tabular-nums transition-all cursor-pointer ${
                        active
                          ? 'bg-[#0B3C9E] text-white shadow-md'
                          : 'bg-white border border-[#E5EAF3] text-[#0A1F5C] hover:border-[#0B3C9E]'
                      }`}
                    >
                      {num}
                    </button>
                  );
                })}
              </nav>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Bottom Filters Drawer */}
      <AnimatePresence>
        {mobileDrawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileDrawerOpen(false)}
              className="fixed inset-0 z-[70] bg-[#0A1F5C]/50 backdrop-blur-xs lg:hidden"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-x-0 bottom-0 z-[75] max-h-[85vh] rounded-t-[28px] bg-[#F6F8FC] shadow-2xl flex flex-col lg:hidden"
            >
              <div className="flex items-center justify-between px-5 py-4 bg-white rounded-t-[28px] border-b border-[#E5EAF3]">
                <h2 className="font-display text-lg font-extrabold text-[#0A1F5C]">
                  Filtrar Repuestos
                </h2>
                <button
                  type="button"
                  onClick={() => setMobileDrawerOpen(false)}
                  className="p-2 rounded-full bg-[#F6F8FC] text-[#0A1F5C]"
                  aria-label="Cerrar filtros"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-4">{sidebarContent}</div>
              <div className="p-4 bg-white border-t border-[#E5EAF3]">
                <button
                  type="button"
                  onClick={() => setMobileDrawerOpen(false)}
                  className="w-full rounded-full bg-[#0A1F5C] py-3 text-sm font-bold text-white"
                >
                  Ver {filteredProducts.length} resultados
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
