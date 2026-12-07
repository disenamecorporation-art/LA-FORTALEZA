import { Link } from 'react-router-dom';
import { ShieldCheck, Award, Truck, Wrench, ArrowRight } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { TrustBar } from '../components/TrustBar';
import { BANNER_IMAGES } from '../data/images';
import { usePageMeta } from '../hooks/usePageMeta';

export function AboutPage() {
  usePageMeta(
    'Nosotros — LA FORTALEZA',
    'Conoce la historia de LA FORTALEZA, especialistas en repuestos originales para motocicletas Suzuki.'
  );

  return (
    <div className="bg-white">
      {/* Hero Header */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#F4F8FF] to-[#E2EEFD] border-b border-[#E5EAF3] py-14 sm:py-20">
        <div className="pointer-events-none absolute -top-10 right-[10%] h-[150%] w-10 -skew-x-[25deg] bg-[#E10600]/85 hidden md:block" />
        <div className="pointer-events-none absolute -top-10 right-[7%] h-[150%] w-6 -skew-x-[25deg] bg-[#0B3C9E]/90 hidden md:block" />

        <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="h-[3.5px] w-11 rounded-full bg-[#E10600] mb-3" />
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#0A1F5C] leading-tight">
              Pasión por la ruta, respaldo{' '}
              <span className="text-[#E10600]">100% Suzuki</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#475569] leading-relaxed">
              En <strong>LA FORTALEZA</strong> llevamos más de una década dedicados exclusivamente al mantenimiento y rendimiento de motocicletas Suzuki, desde la agilidad urbana de una Gixxer hasta la ingeniería superbike de la GSX-R1000R y Hayabusa.
            </p>
          </div>
        </div>
      </section>

      {/* Story + Visual Split */}
      <section className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal variant="fade-left" className="lg:col-span-6">
            <div className="relative rounded-[26px] overflow-hidden shadow-fortaleza">
              <img
                src={BANNER_IMAGES.calidadSuzuki}
                alt="Motocicleta Suzuki en LA FORTALEZA"
                className="w-full h-[340px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F5C]/80 via-transparent to-transparent flex items-end p-6">
                <p className="font-display text-xl font-extrabold text-white">
                  +12,500 motociclistas Suzuki confían en nuestro inventario OEM
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal variant="fade-right" className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-3xl font-extrabold text-[#0A1F5C]">
              ¿Por qué elegir <span className="text-[#0B3C9E]">LA FORTALEZA</span>?
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Sabemos que cada componente importa cuando vas a 100 km/h en carretera. Por eso verificamos cada número de parte OEM y trabajamos únicamente con aliados líderes como ECSTAR, NGK, D.I.D, Brembo, Yoshimura y Yuasa.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {[
                {
                  Icon: ShieldCheck,
                  title: 'Autenticidad Garantizada',
                  text: 'Piezas originales con número de parte trazable y garantía directa.',
                },
                {
                  Icon: Wrench,
                  title: 'Asesoría Mecánica Real',
                  text: 'Te orientamos para elegir el repuesto correcto para tu moto.',
                },
                {
                  Icon: Truck,
                  title: 'Despacho en 24 Horas',
                  text: 'Embalaje reforzado con cobertura segura a nivel nacional.',
                },
                {
                  Icon: Award,
                  title: 'Stock Especializado',
                  text: 'Consumibles, frenos, transmisión y electricidad siempre disponibles.',
                },
              ].map(({ Icon, title, text }) => (
                <div
                  key={title}
                  className="rounded-2xl bg-[#F6F8FC] border border-[#E5EAF3] p-4"
                >
                  <Icon className="h-5 w-5 text-[#0B3C9E] mb-2" />
                  <h3 className="font-display text-sm font-extrabold text-[#0A1F5C]">
                    {title}
                  </h3>
                  <p className="text-xs text-[#64748B] mt-1 leading-relaxed">{text}</p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                to="/tienda"
                className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-[#0A1F5C] px-7 py-3.5 text-sm font-bold text-white hover:bg-[#0B3C9E]"
              >
                Explorar catálogo original
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <TrustBar />
    </div>
  );
}
