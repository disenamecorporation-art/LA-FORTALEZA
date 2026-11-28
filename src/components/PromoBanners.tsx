import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { BANNER_IMAGES } from '../data/images';
import { BrandLogo } from './BrandLogo';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

export function PromoBanners() {
  const reducedMotion = useReducedMotionSafe();
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <section
      ref={containerRef}
      aria-label="Promociones destacadas LA FORTALEZA"
      className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 mt-10 sm:mt-12"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* LEFT BANNER: Deep Navy + Glowing Blue Suzuki GSX-R Fairing */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link
            to="/tienda"
            className="group relative block h-[215px] sm:h-[230px] rounded-[24px] overflow-hidden bg-[#061642] shadow-fortaleza hover:shadow-fortaleza-hover transition-shadow duration-300"
          >
            {/* Parallax Background Photo */}
            <motion.img
              src={BANNER_IMAGES.calidadSuzuki}
              alt="Calidad Suzuki en cada repuesto"
              loading="lazy"
              style={reducedMotion ? undefined : { y: imgY }}
              className="absolute inset-0 h-[120%] w-full -top-[10%] object-cover object-right transition-transform duration-700 ease-out group-hover:scale-106"
            />
            {/* Scrim for high text legibility */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#061642]/95 via-[#0A1F5C]/75 to-transparent" />

            {/* Subtle blue diagonal sheen */}
            <div className="pointer-events-none absolute -right-12 -top-12 h-72 w-24 -skew-x-[25deg] bg-sky-400/10" />

            <div className="relative z-10 flex h-full flex-col justify-center px-7 sm:px-9 max-w-[330px]">
              <h3 className="font-display text-[28px] sm:text-[32px] font-extrabold leading-[1.08] text-white">
                Calidad Suzuki
                <span className="block font-semibold text-white/92 text-[22px] sm:text-[26px] mt-1">
                  en cada repuesto
                </span>
              </h3>

              <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-white group-hover:text-sky-300 transition-colors">
                <span>Explorar Tienda</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
              </span>
            </div>
          </Link>
        </motion.div>

        {/* RIGHT BANNER: Luminous Ice-Blue + Diagonal Red/Blue Stripes + Shield Logo + Red Taillight */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link
            to="/tienda?orden=popularidad"
            className="group relative block h-[215px] sm:h-[230px] rounded-[24px] overflow-hidden bg-gradient-to-r from-[#E5F0FE] via-[#EEF5FF] to-[#FFFFFF] shadow-fortaleza border border-[#DCE9FB] hover:shadow-fortaleza-hover transition-shadow duration-300"
          >
            {/* Right-side Taillight Photo with Parallax */}
            <motion.img
              src={BANNER_IMAGES.rendimientoLuz}
              alt="Repuestos Suzuki rendimiento sin límites"
              loading="lazy"
              style={reducedMotion ? undefined : { y: imgY }}
              className="absolute right-0 -top-[10%] h-[120%] w-[64%] object-cover object-center transition-transform duration-700 ease-out group-hover:scale-106"
            />

            {/* Diagonal Divider Mask + Racing Stripes */}
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#DCE9FB] via-[#EBF3FE] via-[54%] to-transparent"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -top-8 left-[56%] h-[140%] w-6 -skew-x-[25deg] bg-[#0B3C9E]/85 shadow-sm"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -top-8 left-[60%] h-[140%] w-3.5 -skew-x-[25deg] bg-[#E10600]"
              aria-hidden="true"
            />

            {/* Left Content: Brand Shield + Copy */}
            <div className="relative z-10 flex h-full items-center gap-4 sm:gap-5 px-6 sm:px-8 max-w-[380px]">
              <div className="shrink-0 transition-transform duration-300 group-hover:scale-106 group-hover:-rotate-3">
                <BrandLogo className="h-20 w-auto sm:h-24 max-w-[120px]" />
              </div>
              <div>
                <h3 className="font-display text-xl sm:text-[23px] font-extrabold leading-tight text-[#0A1F5C]">
                  Repuestos Suzuki
                </h3>
                <p className="mt-1 text-sm sm:text-[15px] font-medium text-[#334155]">
                  Rendimiento sin límites
                </p>
              </div>
            </div>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
