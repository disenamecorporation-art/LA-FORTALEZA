import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Search,
  User,
  ShoppingCart,
  ChevronDown,
  Menu,
  X,
  Heart,
  ArrowRight,
  Shield,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { calculateCartTotals, useStore } from '../store/useStore';

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const categories = useStore((s) => s.categories);
  const products = useStore((s) => s.products);
  const cart = useStore((s) => s.cart);
  const favorites = useStore((s) => s.favorites);
  const couponCode = useStore((s) => s.couponCode);
  const cartPulse = useStore((s) => s.cartPulse);
  const setMiniCartOpen = useStore((s) => s.setMiniCartOpen);

  const { itemCount } = calculateCartTotals(cart, couponCode);

  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [cartBounce, setCartBounce] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);
  const megaTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
    setSearchFocused(false);
  }, [location.pathname, location.search]);

  // Prevent background body scroll while mobile drawer is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!cartPulse) return;
    setCartBounce(true);
    const t = setTimeout(() => setCartBounce(false), 520);
    return () => clearTimeout(t);
  }, [cartPulse]);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [searchQuery, products]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setSearchFocused(false);
    setMobileOpen(false);
    navigate(`/tienda?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  const openMega = () => {
    if (megaTimeoutRef.current) clearTimeout(megaTimeoutRef.current);
    setMegaOpen(true);
  };

  const closeMegaDelayed = () => {
    megaTimeoutRef.current = setTimeout(() => setMegaOpen(false), 160);
  };

  const isCategoryRoute = location.pathname.startsWith('/categoria');

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `px-4 py-2 rounded-full text-sm font-bold transition-all duration-200 whitespace-nowrap shrink-0 ${
      isActive
        ? 'bg-gradient-to-r from-[#0A1F5C] to-[#0B3C9E] text-white shadow-[0_6px_20px_rgba(11,60,158,0.34)]'
        : 'text-[#0A1F5C] hover:text-[#0B3C9E] hover:bg-white/80'
    }`;

  // Rendered via portal onto document.body so header backdrop-filter never clips or collapses fixed positioning
  const mobileDrawerPortal =
    typeof document !== 'undefined'
      ? createPortal(
          <AnimatePresence>
            {mobileOpen && (
              <div className="lg:hidden fixed inset-0 z-[95] flex">
                {/* Dark translucent backdrop */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => setMobileOpen(false)}
                  className="fixed inset-0 bg-[#0A1F5C]/45 backdrop-blur-sm"
                  aria-hidden="true"
                />

                {/* Slide-over full-height mobile drawer */}
                <motion.aside
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  aria-label="Menú móvil"
                  className="relative ml-auto flex h-full w-full max-w-[390px] flex-col bg-white/96 backdrop-blur-2xl shadow-[-16px_0_48px_rgba(10,31,92,0.22)] border-l border-[#E5EAF3] overflow-hidden"
                >
                  {/* Drawer Header */}
                  <div className="flex items-center justify-between px-5 py-4 border-b border-[#E5EAF3] bg-white">
                    <Link
                      to="/"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center"
                      aria-label="LA FORTALEZA Inicio"
                    >
                      <BrandLogo className="h-14 w-auto max-w-[140px]" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => setMobileOpen(false)}
                      aria-label="Cerrar menú"
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F1F5F9] text-[#0A1F5C] hover:bg-[#E10600] hover:text-white transition-colors cursor-pointer"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  {/* Scrollable Drawer Body */}
                  <div className="flex-1 overflow-y-auto px-5 py-5">
                    <form onSubmit={handleSearchSubmit} className="relative mb-5">
                      <input
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Buscar repuestos Suzuki..."
                        className="w-full rounded-full bg-[#F6F8FC] border border-[#DCE4F0] pl-4 pr-11 py-3 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:bg-white focus:border-[#0B3C9E] focus:outline-none"
                      />
                      <button
                        type="submit"
                        aria-label="Buscar"
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#0B3C9E] cursor-pointer"
                      >
                        <Search className="h-4 w-4" />
                      </button>
                    </form>

                    <div className="flex flex-col gap-1.5 mb-6">
                      {[
                        { label: 'Inicio', to: '/' },
                        { label: 'Tienda completa', to: '/tienda' },
                        { label: 'Mis favoritos', to: '/favoritos' },
                        { label: 'Carrito de compras', to: '/carrito' },
                        { label: 'Nosotros', to: '/nosotros' },
                        { label: 'Contacto', to: '/contacto' },
                        { label: 'Panel Admin', to: '/admin' },
                      ].map((item) => {
                        const active = location.pathname === item.to;
                        return (
                          <Link
                            key={item.to}
                            to={item.to}
                            onClick={() => setMobileOpen(false)}
                            className={`flex items-center justify-between rounded-2xl px-4 py-3 font-display text-[15px] font-bold transition-colors ${
                              active
                                ? 'bg-gradient-to-r from-[#0A1F5C] to-[#0B3C9E] text-white shadow-md'
                                : 'bg-[#F6F8FC] text-[#0A1F5C] hover:bg-[#EEF4FD]'
                            }`}
                          >
                            <span className="flex items-center gap-2">
                              {item.to === '/admin' && <Shield className="h-4 w-4 text-[#E10600]" />}
                              {item.label}
                            </span>
                            <ArrowRight className="h-4 w-4 opacity-70" />
                          </Link>
                        );
                      })}
                    </div>

                    <div>
                      <p className="font-display text-sm font-extrabold text-[#0A1F5C] mb-3 px-1">
                        Categorías Suzuki
                      </p>
                      <div className="grid grid-cols-2 gap-2.5">
                        {categories.map((cat) => (
                          <Link
                            key={cat.slug}
                            to={`/categoria/${cat.slug}`}
                            onClick={() => setMobileOpen(false)}
                            className="flex items-center gap-2.5 rounded-2xl border border-[#E5EAF3] bg-white p-2.5 shadow-xs hover:border-[#0B3C9E] transition-colors"
                          >
                            <img
                              src={cat.image}
                              alt={cat.name}
                              className="h-10 w-10 object-contain bg-[#F6F8FC] rounded-lg p-1 shrink-0"
                            />
                            <span className="text-xs font-bold text-[#0F172A] leading-tight">
                              {cat.name}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Drawer Footer */}
                  <div className="px-5 py-4 border-t border-[#E5EAF3] bg-[#F8FAFC] flex items-center justify-between text-xs text-[#64748B]">
                    <span className="flex items-center gap-1.5 font-semibold text-[#0A1F5C]">
                      <Heart className="h-3.5 w-3.5 text-[#E10600]" />
                      {favorites.length} favoritos
                    </span>
                    <span className="font-semibold text-[#0B3C9E]">Pasión por la ruta</span>
                  </div>
                </motion.aside>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )
      : null;

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? 'bg-white/62 backdrop-blur-2xl backdrop-saturate-[1.85] shadow-[0_12px_40px_rgba(10,31,92,0.12)] border-b border-white/70'
            : 'bg-white/52 backdrop-blur-xl backdrop-saturate-150 border-b border-white/60 shadow-[0_4px_24px_rgba(10,31,92,0.05)]'
        }`}
      >
        {/* Subtle Top Glass Specular Rim */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/95 to-transparent"
          aria-hidden="true"
        />

        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 h-[86px] sm:h-[96px] lg:h-[104px] flex items-center justify-between gap-4">
          {/* Left: MUCH LARGER Commanding Brand Shield Logo */}
          <Link
            to="/"
            className="relative z-20 flex items-center shrink-0 group focus-visible:rounded-2xl -my-3"
            aria-label="LA FORTALEZA Inicio"
          >
            <motion.div
              whileHover={{ scale: 1.07, rotate: -2 }}
              transition={{ type: 'spring', stiffness: 320, damping: 18 }}
              className="flex items-center"
            >
              <BrandLogo className="h-[74px] w-auto sm:h-[88px] lg:h-[98px] max-w-[180px] sm:max-w-[220px]" />
            </motion.div>
          </Link>

          {/* Center: Frosted Glass Nav Pill Island */}
          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex items-center gap-1 rounded-full bg-white/55 backdrop-blur-2xl border border-white/85 px-2 py-1.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_8px_28px_rgba(10,31,92,0.08)]"
          >
            <NavLink to="/" end className={navLinkClass}>
              Inicio
            </NavLink>
            <NavLink to="/tienda" className={navLinkClass}>
              Tienda
            </NavLink>

            {/* Categorías Mega-Menu Trigger */}
            <div
              className="relative"
              onMouseEnter={openMega}
              onMouseLeave={closeMegaDelayed}
            >
              <button
                type="button"
                onClick={() => setMegaOpen((prev) => !prev)}
                aria-expanded={megaOpen}
                className={`flex items-center gap-1 px-4 py-2 rounded-full text-sm font-bold transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                  isCategoryRoute || megaOpen
                    ? 'bg-white/90 text-[#0B3C9E] shadow-xs'
                    : 'text-[#0A1F5C] hover:text-[#0B3C9E] hover:bg-white/80'
                }`}
              >
                <span>Categorías</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    megaOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {megaOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 14, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-4 w-[700px] z-50"
                  >
                    <div className="rounded-[26px] bg-white/78 backdrop-blur-2xl backdrop-saturate-[1.8] p-5 shadow-[0_28px_70px_rgba(10,31,92,0.2)] border border-white/85 ring-1 ring-[#0B3C9E]/8 overflow-hidden relative">
                      <div className="absolute -right-8 -top-8 w-24 h-48 bg-[#E10600]/10 -skew-x-[25deg] pointer-events-none" />
                      <div className="absolute right-6 -top-8 w-20 h-48 bg-[#0B3C9E]/10 -skew-x-[25deg] pointer-events-none" />

                      <div className="flex items-center justify-between mb-3.5 px-1">
                        <h3 className="font-display text-lg font-extrabold text-[#0A1F5C]">
                          Repuestos por Categoría
                        </h3>
                        <Link
                          to="/tienda"
                          className="text-xs font-bold text-[#0B3C9E] hover:text-[#E10600] flex items-center gap-1 transition-colors"
                        >
                          Ver todo el catálogo
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        {categories.map((cat) => {
                          const count = products.filter(
                            (p) => p.categorySlug === cat.slug
                          ).length;
                          return (
                            <Link
                              key={cat.slug}
                              to={`/categoria/${cat.slug}`}
                              className="group flex items-center gap-3.5 rounded-2xl p-2.5 bg-white/55 hover:bg-white/95 border border-white/60 hover:border-[#DCE9FB] shadow-xs hover:shadow-md transition-all"
                            >
                              <div className="h-13 w-13 rounded-xl bg-white border border-[#E5EAF3] p-1.5 flex items-center justify-center shrink-0 group-hover:scale-108 transition-transform">
                                <img
                                  src={cat.image}
                                  alt={cat.name}
                                  className="h-full w-full object-contain"
                                />
                              </div>
                              <div className="min-w-0">
                                <p className="font-display text-sm font-extrabold text-[#0F172A] group-hover:text-[#0B3C9E] truncate transition-colors">
                                  {cat.name}
                                </p>
                                <p className="text-xs text-[#64748B]">
                                  {count} repuestos disponibles
                                </p>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink to="/nosotros" className={navLinkClass}>
              Nosotros
            </NavLink>
            <NavLink to="/contacto" className={navLinkClass}>
              Contacto
            </NavLink>
          </nav>

          {/* Right: Glass Search Pill + Glass Action Cluster */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Frosted Glass Live Search Pill */}
            <div ref={searchRef} className="relative hidden md:block w-[210px] xl:w-[260px]">
              <form onSubmit={handleSearchSubmit} role="search">
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setSearchFocused(true)}
                  placeholder="Buscar repuestos..."
                  aria-label="Buscar repuestos Suzuki"
                  className="w-full rounded-full bg-white/65 backdrop-blur-xl border border-white/85 ring-1 ring-[#0B3C9E]/10 pl-4 pr-10 py-2.5 text-sm text-[#0F172A] placeholder:text-[#64748B] shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),0_4px_16px_rgba(10,31,92,0.05)] focus:bg-white/95 focus:ring-[#0B3C9E]/40 transition-all"
                />
                <button
                  type="submit"
                  aria-label="Ejecutar búsqueda"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#0A1F5C] hover:text-[#E10600] transition-colors cursor-pointer"
                >
                  <Search className="h-4 w-4" strokeWidth={2.3} />
                </button>
              </form>

              {/* Glass Autocomplete Results */}
              <AnimatePresence>
                {searchFocused && searchQuery.trim().length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.16 }}
                    className="absolute right-0 mt-2.5 w-[350px] rounded-2xl bg-white/92 backdrop-blur-2xl backdrop-saturate-[1.8] shadow-[0_24px_56px_rgba(10,31,92,0.18)] border border-white/85 ring-1 ring-[#0B3C9E]/10 overflow-hidden z-50"
                  >
                    {searchResults.length > 0 ? (
                      <div className="divide-y divide-[#E5EAF3]/60">
                        {searchResults.map((item) => (
                          <Link
                            key={item.id}
                            to={`/producto/${item.slug}`}
                            onClick={() => {
                              setSearchFocused(false);
                              setSearchQuery('');
                            }}
                            className="flex items-center gap-3 p-3 hover:bg-white/90 transition-colors"
                          >
                            <img
                              src={item.images[0]}
                              alt={item.name}
                              className="h-11 w-11 rounded-xl bg-white border border-[#E5EAF3] object-contain p-1 shrink-0"
                            />
                            <div className="min-w-0 flex-1">
                              <p className="text-sm font-bold text-[#0F172A] truncate">
                                {item.name}
                              </p>
                              <p className="text-xs text-[#64748B] truncate">
                                {item.brand} · {item.sku}
                              </p>
                            </div>
                            <span className="font-display text-sm font-extrabold text-[#0B3C9E] tabular-nums shrink-0">
                              ${item.price.toFixed(2)}
                            </span>
                          </Link>
                        ))}
                        <button
                          type="button"
                          onClick={handleSearchSubmit}
                          className="w-full py-2.5 text-center text-xs font-bold text-[#0B3C9E] hover:bg-[#EEF4FD]/80 transition-colors cursor-pointer"
                        >
                          Ver todos los resultados para "{searchQuery}" →
                        </button>
                      </div>
                    ) : (
                      <div className="p-5 text-center">
                        <p className="text-sm font-semibold text-[#0F172A]">
                          Sin coincidencias para "{searchQuery}"
                        </p>
                        <p className="text-xs text-[#64748B] mt-1">
                          Prueba con GSX-R, frenos, bujía, aceite o kit de arrastre.
                        </p>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Glass Icon Cluster */}
            <div className="flex items-center gap-1 rounded-full bg-white/60 backdrop-blur-xl border border-white/85 ring-1 ring-[#0B3C9E]/8 p-1 shadow-[0_4px_16px_rgba(10,31,92,0.06)]">
              <Link
                to="/favoritos"
                aria-label="Lista de favoritos"
                title="Mis favoritos"
                className="relative flex h-9 w-9 items-center justify-center rounded-full text-[#0A1F5C] hover:bg-white transition-colors"
              >
                <User className="h-[19px] w-[19px]" strokeWidth={2.1} />
                {favorites.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#0B3C9E] px-1 text-[10px] font-bold text-white tabular-nums">
                    {favorites.length}
                  </span>
                )}
              </Link>

              <Link
                to="/admin"
                aria-label="Panel Administrador"
                title="Panel Admin"
                className="hidden sm:flex h-9 w-9 items-center justify-center rounded-full text-[#0A1F5C] hover:bg-white hover:text-[#E10600] transition-colors"
              >
                <Shield className="h-[18px] w-[18px]" strokeWidth={2.1} />
              </Link>

              <motion.button
                id="navbar-cart-target"
                type="button"
                onClick={() => setMiniCartOpen(true)}
                animate={cartBounce ? { scale: [1, 1.24, 0.92, 1.08, 1] } : { scale: 1 }}
                transition={{ duration: 0.45 }}
                aria-label={`Abrir carrito (${itemCount} artículos)`}
                className="relative flex h-9 w-9 items-center justify-center rounded-full text-[#0A1F5C] hover:bg-white transition-colors cursor-pointer"
              >
                <ShoppingCart className="h-[19px] w-[19px]" strokeWidth={2.2} />
                <motion.span
                  key={itemCount}
                  initial={{ scale: 0.7 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-0.5 -right-0.5 flex h-[19px] min-w-[19px] items-center justify-center rounded-full bg-[#E10600] px-1 text-[10px] font-extrabold text-white shadow-sm tabular-nums"
                >
                  {itemCount}
                </motion.span>
              </motion.button>
            </div>

            {/* Mobile Glass Menu Trigger */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileOpen}
              className="flex lg:hidden h-10 w-10 items-center justify-center rounded-full bg-white/85 backdrop-blur-xl border border-[#DCE4F0] text-[#0A1F5C] shadow-xs cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {mobileDrawerPortal}
    </>
  );
}
