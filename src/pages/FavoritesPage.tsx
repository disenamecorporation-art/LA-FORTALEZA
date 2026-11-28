import { Link } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useStore } from '../store/useStore';
import { ProductCard } from '../components/ProductCard';
import { usePageMeta } from '../hooks/usePageMeta';

export function FavoritesPage() {
  usePageMeta('Mis Favoritos', 'Tus repuestos Suzuki guardados en LA FORTALEZA.');
  const favorites = useStore((s) => s.favorites);

  const favoriteProducts = PRODUCTS.filter((p) => favorites.includes(p.id));

  return (
    <div className="bg-[#F6F8FC]/70 min-h-[75vh] py-10 sm:py-12">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="h-[3.5px] w-11 rounded-full bg-[#E10600] mb-2" />
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0A1F5C]">
              Lista de <span className="text-[#0B3C9E]">Favoritos</span>
            </h1>
            <p className="text-sm text-[#64748B] mt-1">
              {favoriteProducts.length}{' '}
              {favoriteProducts.length === 1
                ? 'repuesto guardado'
                : 'repuestos guardados'}
            </p>
          </div>
          <Link
            to="/tienda"
            className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#E5EAF3] px-5 py-2.5 text-xs font-bold text-[#0A1F5C] hover:border-[#0B3C9E]"
          >
            Explorar más repuestos
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {favoriteProducts.length === 0 ? (
          <div className="rounded-[26px] bg-white p-12 text-center shadow-fortaleza border border-[#E5EAF3]">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFF0F0] text-[#E10600] mb-4">
              <Heart className="h-8 w-8" />
            </div>
            <h2 className="font-display text-2xl font-extrabold text-[#0A1F5C]">
              Aún no guardas ningún favorito
            </h2>
            <p className="mt-2 text-sm text-[#64748B] max-w-md mx-auto">
              Haz clic en el corazón de cualquier repuesto para guardarlo y comparar compatibilidad más tarde.
            </p>
            <Link
              to="/tienda"
              className="btn-shimmer mt-6 inline-flex items-center gap-2 rounded-full bg-[#0A1F5C] px-7 py-3.5 text-sm font-bold text-white hover:bg-[#0B3C9E]"
            >
              Ver catálogo Suzuki
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {favoriteProducts.map((product, idx) => (
              <ProductCard key={product.id} product={product} showRating index={idx} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
