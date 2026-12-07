import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { Hero3D } from '../components/Hero3D';
import { CategoryBar } from '../components/CategoryBar';
import { ProductCard } from '../components/ProductCard';
import { PromoBanners } from '../components/PromoBanners';
import { TrustBar } from '../components/TrustBar';
import { SuzukiDarkShowcase } from '../components/SuzukiDarkShowcase';
import { Reveal } from '../components/Reveal';
import { useStore } from '../store/useStore';
import { usePageMeta } from '../hooks/usePageMeta';

export function HomePage() {
  usePageMeta(
    'Inicio — Repuestos Originales Suzuki',
    'Mantén tu Suzuki siempre en marcha. Repuestos originales, filtros, frenos, kits de arrastre, lubricantes y más en LA FORTALEZA.'
  );

  const products = useStore((s) => s.products);
  const featuredProducts = products.filter((p) => p.featured).slice(0, 8);

  return (
    <div className="bg-gradient-to-b from-white via-[#F9FBFF] to-white">
      {/* 1. 3D Interactive Parallax Hero Slider */}
      <Hero3D />

      {/* 2. Floating 7-Category Bar */}
      <CategoryBar />

      {/* 3. Featured Products Section (Exact Screenshot Layout) */}
      <section
        aria-labelledby="featured-heading"
        className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 mt-12 sm:mt-14"
      >
        <Reveal variant="fade-up" className="flex flex-wrap items-end justify-between gap-4 mb-7">
          <div>
            {/* Small red accent line above title */}
            <div className="h-[3.5px] w-11 rounded-full bg-[#E10600] mb-2" aria-hidden="true" />
            <h2
              id="featured-heading"
              className="font-display text-[28px] sm:text-[34px] font-extrabold tracking-tight text-[#0F172A]"
            >
              Productos <span className="text-[#0B3C9E]">Destacados</span>
            </h2>
          </div>

          <Link
            to="/tienda"
            className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#DCE4F0] px-5 py-2.5 text-xs sm:text-sm font-bold text-[#0A1F5C] shadow-xs hover:border-[#0B3C9E] hover:text-[#0B3C9E] hover:-translate-y-0.5 transition-all whitespace-nowrap"
          >
            <span>Ver todos los productos</span>
            <ChevronRight className="h-4 w-4" strokeWidth={2.4} />
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {featuredProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </section>

      {/* 4. Two Promotional Banners with Scroll Parallax */}
      <PromoBanners />

      {/* 5. Four-Column Trust Bar with Draw-on SVG Icons */}
      <TrustBar />

      {/* 6. Dark Studio Showcase with Animated 3D Suzuki Emblem near Footer */}
      <SuzukiDarkShowcase />
    </div>
  );
}
