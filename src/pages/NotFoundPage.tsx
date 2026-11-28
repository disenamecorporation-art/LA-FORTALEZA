import { Link } from 'react-router-dom';
import { ArrowLeft, ShoppingBag } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';

export function NotFoundPage() {
  usePageMeta('Página no encontrada', 'La ruta que buscas no existe en LA FORTALEZA.');

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-white via-[#F4F8FF] to-[#E6F0FD] min-h-[70vh] flex items-center justify-center px-4 py-16">
      <div className="pointer-events-none absolute -top-12 right-[12%] h-[140%] w-12 -skew-x-[25deg] bg-[#E10600]/80 hidden sm:block" />
      <div className="pointer-events-none absolute -top-12 right-[8%] h-[140%] w-7 -skew-x-[25deg] bg-[#0B3C9E]/85 hidden sm:block" />

      <div className="relative z-10 max-w-lg text-center rounded-[28px] bg-white p-10 shadow-fortaleza border border-[#E5EAF3]">
        <p className="font-display text-7xl font-black text-[#0B3C9E] leading-none">
          4<span className="text-[#E10600]">0</span>4
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0A1F5C] mt-3">
          Te saliste de la ruta
        </h1>
        <p className="mt-2 text-sm text-[#64748B]">
          La página o repuesto que buscas no está disponible. Regresa al inicio o explora todo nuestro catálogo original Suzuki.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-[#0A1F5C] px-6 py-3 text-sm font-bold text-white hover:bg-[#0B3C9E]"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al Inicio
          </Link>
          <Link
            to="/tienda"
            className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1] px-6 py-3 text-sm font-bold text-[#0A1F5C] hover:border-[#0B3C9E]"
          >
            <ShoppingBag className="h-4 w-4" />
            Ir a la Tienda
          </Link>
        </div>
      </div>
    </div>
  );
}
