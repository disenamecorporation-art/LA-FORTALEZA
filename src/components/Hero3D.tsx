import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ShoppingCart, ChevronRight, ChevronLeft } from 'lucide-react';
import { HERO_IMAGES } from '../data/images';
import { MagneticButton } from './MagneticButton';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

interface HeroSlide {
  id: number;
  code: string;
  modelName: string;
  titleLine1: string;
  titleLine2Prefix: string;
  titleLine2Accent: string;
  description: string;
  primaryCta: { label: string; to: string };
  secondaryCta: { label: string; to: string };
  image: string;
  imageAlt: string;
  bikeScaleClass: string;
  accentGlow: string;
}

const SLIDES: HeroSlide[] = [
  {
    id: 0,
    code: '01',
    modelName: 'GSX-R1000R',
    titleLine1: 'Mantén tu Suzuki',
    titleLine2Prefix: 'siempre ',
    titleLine2Accent: 'en marcha',
    description:
      'Repuestos de alta calidad, rendimiento garantizado y el respaldo oficial para dominar cada kilómetro.',
    primaryCta: { label: 'Comprar Ahora', to: '/tienda' },
    secondaryCta: { label: 'Ver Catálogo', to: '/tienda' },
    image: HERO_IMAGES.slide1,
    imageAlt: 'Motocicleta deportiva Suzuki GSX-R1000R sin fondo',
    bikeScaleClass: 'max-h-[165px] min-[420px]:max-h-[195px] sm:max-h-[300px] md:max-h-[380px] lg:max-h-[530px]',
    accentGlow: 'rgba(37, 99, 235, 0.55)',
  },
  {
    id: 1,
    code: '02',
    modelName: 'HAYABUSA',
    titleLine1: 'Frenos que detienen',
    titleLine2Prefix: 'con total ',
    titleLine2Accent: 'confianza',
    description:
      'Pastillas sinterizadas HH y discos flotantes perforados con precisión japonesa para frenadas firmes en cada curva.',
    primaryCta: { label: 'Explorar Frenos', to: '/categoria/frenos' },
    secondaryCta: { label: 'Ver Catálogo', to: '/tienda' },
    image: HERO_IMAGES.slide2,
    imageAlt: 'Suzuki Hayabusa GSX1300R sin fondo',
    bikeScaleClass: 'max-h-[160px] min-[420px]:max-h-[190px] sm:max-h-[290px] md:max-h-[370px] lg:max-h-[515px]',
    accentGlow: 'rgba(225, 6, 0, 0.42)',
  },
  {
    id: 2,
    code: '03',
    modelName: 'GSX-S1000',
    titleLine1: 'Potencia Suzuki',
    titleLine2Prefix: 'sin ',
    titleLine2Accent: 'límites',
    description:
      'Kits de arrastre reforzados D.I.D, filtros de alto flujo y lubricantes sintéticos ECSTAR listos para despachar hoy.',
    primaryCta: { label: 'Ver Transmisión', to: '/categoria/transmision' },
    secondaryCta: { label: 'Ver Catálogo', to: '/tienda' },
    image: HERO_IMAGES.slide3,
    imageAlt: 'Suzuki GSX-S1000 naked streetfighter sin fondo',
    bikeScaleClass: 'max-h-[155px] min-[420px]:max-h-[185px] sm:max-h-[285px] md:max-h-[360px] lg:max-h-[505px]',
    accentGlow: 'rgba(14, 165, 233, 0.48)',
  },
];

const SLIDE_DURATION_MS = 6500;
const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

export function Hero3D() {
  const reducedMotion = useReducedMotionSafe();
  const sectionRef = useRef<HTMLElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Scroll-linked cinematic parallax
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bikeScrollY = useTransform(scrollYProgress, [0, 1], [0, 72]);
  const textScrollY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const textScrollOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0.18]);
  const wedgeScrollX = useTransform(scrollYProgress, [0, 1], [0, 44]);

  // Interactive 3D Pointer Tracking
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const lightX = useMotionValue(74);
  const lightY = useMotionValue(44);

  const smoothX = useSpring(pointerX, { stiffness: 95, damping: 20, mass: 0.6 });
  const smoothY = useSpring(pointerY, { stiffness: 95, damping: 20, mass: 0.6 });
  const smoothLightX = useSpring(lightX, { stiffness: 80, damping: 24 });
  const smoothLightY = useSpring(lightY, { stiffness: 80, damping: 24 });

  const bikeRotateY = useTransform(smoothX, [-0.5, 0.5], [-13, 14]);
  const bikeRotateX = useTransform(smoothY, [-0.5, 0.5], [8, -8]);
  const bikeMoveX = useTransform(smoothX, [-0.5, 0.5], [-22, 22]);
  const bikeMoveY = useTransform(smoothY, [-0.5, 0.5], [-12, 12]);

  const bladesMoveX = useTransform(smoothX, [-0.5, 0.5], [20, -20]);
  const shadowMoveX = useTransform(smoothX, [-0.5, 0.5], [18, -18]);
  const shadowScaleX = useTransform(smoothY, [-0.5, 0.5], [1.06, 0.92]);

  const stageSpotlight = useMotionTemplate`radial-gradient(560px circle at ${smoothLightX}% ${smoothLightY}%, rgba(56, 189, 248, 0.34), rgba(11, 60, 158, 0.12) 45%, transparent 72%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const rx = (e.clientX - rect.left) / rect.width;
    const ry = (e.clientY - rect.top) / rect.height;
    pointerX.set(rx - 0.5);
    pointerY.set(ry - 0.5);
    lightX.set(rx * 100);
    lightY.set(ry * 100);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
    lightX.set(74);
    lightY.set(44);
    setIsPaused(false);
  };

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [isPaused]);

  const goPrev = () =>
    setActiveSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  const goNext = () => setActiveSlide((prev) => (prev + 1) % SLIDES.length);

  const slide = SLIDES[activeSlide];

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={handleMouseLeave}
      aria-label="Destacado principal LA FORTALEZA Suzuki"
      className="relative w-full overflow-hidden bg-[#FFFFFF] pt-5 pb-14 sm:pt-8 sm:pb-20 md:min-h-[470px] lg:min-h-[670px] xl:min-h-[710px] lg:pt-8 lg:pb-24 flex items-center"
    >
      {/* LEFT CLEAN LUMINOUS STUDIO BASE */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#FFFFFF] via-[#F9FBFF] to-[#EEF4FD]"
        aria-hidden="true"
      />

      {/* RIGHT SCULPTURAL DIAGONAL DEEP-NAVY MOTORSPORT STAGE (IDENTICAL ON MOBILE & DESKTOP) */}
      <motion.div
        style={reducedMotion ? undefined : { x: wedgeScrollX }}
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute inset-y-0 right-0 w-[56%] bg-gradient-to-br from-[#071642] via-[#0A1F5C] to-[#0B3C9E]"
          style={{
            clipPath: 'polygon(24% 0%, 100% 0%, 100% 100%, 4% 100%)',
          }}
        >
          {!reducedMotion && (
            <motion.div
              style={{ background: stageSpotlight }}
              className="absolute inset-0"
            />
          )}

          <motion.div
            key={`aura-${slide.id}`}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
            style={{
              background: `radial-gradient(circle at 58% 48%, ${slide.accentGlow} 0%, rgba(11, 60, 158, 0.16) 48%, transparent 72%)`,
            }}
            className="absolute inset-0"
          />

          <div
            className="absolute inset-0 opacity-[0.14]"
            style={{
              backgroundImage:
                'repeating-linear-gradient(-65deg, rgba(255,255,255,0.22) 0px, rgba(255,255,255,0.22) 1px, transparent 1px, transparent 36px)',
            }}
          />

          <div className="absolute inset-x-0 bottom-[18%] h-px bg-gradient-to-r from-transparent via-sky-300/35 to-transparent" />
        </div>
      </motion.div>

      {/* RAZOR-SHARP DIAGONAL RACING BLADES ALONG THE SPLIT (MOBILE + DESKTOP) */}
      <motion.div
        style={reducedMotion ? undefined : { x: bladesMoveX }}
        className="pointer-events-none absolute inset-0 overflow-hidden z-[5]"
        aria-hidden="true"
      >
        {/* Primary Crimson Slash right along the light/dark border */}
        <motion.div
          key={`crimson-blade-${slide.id}`}
          initial={reducedMotion ? false : { x: -70, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.72, ease: EASE_OUT_EXPO }}
          className="absolute -top-16 left-[52.2%] h-[140%] w-[7px] sm:w-[12px] lg:w-[18px] -skew-x-[15.5deg] bg-gradient-to-b from-[#FF2A24] via-[#E10600] to-[#9E0400] shadow-[0_0_24px_rgba(225,6,0,0.45)]"
        />

        {/* Crisp Pure White Accent Line */}
        <div className="absolute -top-16 left-[51.2%] sm:left-[51.4%] h-[140%] w-[2px] sm:w-[3.5px] lg:w-[5px] -skew-x-[15.5deg] bg-white" />

        {/* Frosted Translucent Glass Blade Catching Light */}
        <motion.div
          key={`glass-blade-${slide.id}`}
          initial={reducedMotion ? false : { x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.85, delay: 0.08, ease: EASE_OUT_EXPO }}
          className="absolute -top-16 left-[54.2%] h-[140%] w-[14px] sm:w-[24px] lg:w-[36px] -skew-x-[15.5deg] bg-white/10 backdrop-blur-[3px] border-x border-white/20"
        />

        {/* Secondary Electric Suzuki Blue Accent Line */}
        <div className="absolute -top-16 right-[7%] h-[140%] w-[2px] lg:w-[3px] -skew-x-[15.5deg] bg-sky-400/40" />

        {/* Fast Kinetic Light Pulses Shooting Along the Diagonal */}
        {!reducedMotion && (
          <>
            <motion.div
              animate={{ y: ['-20%', '130%'], opacity: [0, 1, 0] }}
              transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 1.6, ease: 'easeInOut' }}
              className="absolute top-0 left-[52.8%] h-24 sm:h-40 w-[2px] lg:w-[3px] -skew-x-[15.5deg] bg-gradient-to-b from-transparent via-white to-transparent"
            />
            <motion.div
              animate={{ y: ['120%', '-25%'], opacity: [0, 0.9, 0] }}
              transition={{ duration: 3.4, delay: 1.1, repeat: Infinity, repeatDelay: 2, ease: 'easeInOut' }}
              className="absolute top-0 right-[7%] h-28 sm:h-44 w-[2px] lg:w-[3px] -skew-x-[15.5deg] bg-gradient-to-b from-transparent via-[#38BDF8] to-transparent"
            />
          </>
        )}
      </motion.div>

      {/* PREV / NEXT GLASS ARROWS */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Motocicleta anterior"
        className="hidden sm:flex absolute left-3 lg:left-6 top-1/2 -translate-y-1/2 z-30 h-9 w-9 lg:h-11 lg:w-11 items-center justify-center rounded-full bg-white/85 backdrop-blur-xl text-[#0A1F5C] shadow-[0_8px_24px_rgba(10,31,92,0.14)] border border-[#E5EAF3] hover:bg-[#0B3C9E] hover:text-white hover:scale-105 transition-all cursor-pointer"
      >
        <ChevronLeft className="h-4 w-4 lg:h-5 lg:w-5" strokeWidth={2.4} />
      </button>

      <button
        type="button"
        onClick={goNext}
        aria-label="Siguiente motocicleta"
        className="hidden sm:flex absolute right-3 lg:right-6 top-1/2 -translate-y-1/2 z-30 h-9 w-9 lg:h-11 lg:w-11 items-center justify-center rounded-full bg-white/15 backdrop-blur-xl text-white shadow-[0_8px_24px_rgba(0,0,0,0.22)] border border-white/30 hover:bg-[#E10600] hover:border-[#E10600] hover:scale-105 transition-all cursor-pointer"
      >
        <ChevronRight className="h-4 w-4 lg:h-5 lg:w-5" strokeWidth={2.4} />
      </button>

      {/* MAIN CONTENT CONTAINER — ALWAYS 2-COLUMN SPLIT (MINIATURE ON MOBILE, FULL ON DESKTOP) */}
      <div className="relative z-20 mx-auto max-w-[1320px] w-full px-3 sm:px-8 lg:px-14">
        <div className="grid grid-cols-12 items-center gap-1 sm:gap-2 lg:gap-0">
          {/* LEFT COLUMN: CRISP EDITORIAL MOTORSPORT TYPOGRAPHY */}
          <motion.div
            style={
              reducedMotion
                ? undefined
                : { y: textScrollY, opacity: textScrollOpacity }
            }
            className="col-span-6 sm:col-span-5 relative z-30 pr-1.5 sm:pr-4 lg:pr-6"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={reducedMotion ? false : 'hidden'}
                animate="visible"
                exit={reducedMotion ? undefined : 'exit'}
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.08 } },
                  exit: { opacity: 0, y: -10, transition: { duration: 0.22 } },
                }}
              >
                {/* Masked 2-Line Display H1 scaled smoothly from mobile miniature to XL desktop */}
                <h1 className="font-display text-[21px] min-[400px]:text-[25px] sm:text-[36px] md:text-[46px] lg:text-[60px] xl:text-[70px] font-black leading-[1.03] tracking-[-0.035em] text-[#0A1F5C]">
                  <span className="block overflow-hidden pb-0.5 sm:pb-1">
                    <motion.span
                      className="block"
                      variants={{
                        hidden: { y: '108%', opacity: 0 },
                        visible: {
                          y: '0%',
                          opacity: 1,
                          transition: { duration: 0.72, ease: EASE_OUT_EXPO },
                        },
                      }}
                    >
                      {slide.titleLine1}
                    </motion.span>
                  </span>
                  <span className="block overflow-hidden pb-1 sm:pb-2">
                    <motion.span
                      className="block"
                      variants={{
                        hidden: { y: '108%', opacity: 0 },
                        visible: {
                          y: '0%',
                          opacity: 1,
                          transition: {
                            duration: 0.76,
                            delay: 0.08,
                            ease: EASE_OUT_EXPO,
                          },
                        },
                      }}
                    >
                      {slide.titleLine2Prefix}
                      <span className="hero-red-shimmer inline-block">
                        {slide.titleLine2Accent}
                      </span>
                    </motion.span>
                  </span>
                </h1>

                {/* Concise Subtitle */}
                <motion.p
                  variants={{
                    hidden: { opacity: 0, y: 14 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.58, ease: EASE_OUT_EXPO },
                    },
                  }}
                  className="mt-2 sm:mt-3.5 lg:mt-4 max-w-[440px] text-[10px] min-[400px]:text-[11px] sm:text-sm lg:text-[17px] leading-snug sm:leading-relaxed text-[#475569] font-medium line-clamp-3 sm:line-clamp-none"
                >
                  {slide.description}
                </motion.p>

                {/* Magnetic Primary & Secondary CTAs */}
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 14, scale: 0.96 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      transition: { duration: 0.52, ease: EASE_OUT_EXPO },
                    },
                  }}
                  className="mt-3 sm:mt-5 lg:mt-8 flex flex-wrap items-center gap-1.5 sm:gap-2.5 lg:gap-3.5"
                >
                  <MagneticButton>
                    <Link
                      to={slide.primaryCta.to}
                      className="btn-shimmer inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-gradient-to-r from-[#0A1F5C] to-[#0B3C9E] px-3 py-1.5 sm:px-5 sm:py-2.5 lg:px-7 lg:py-3.5 text-[10px] sm:text-xs lg:text-[15px] font-extrabold text-white shadow-[0_8px_22px_rgba(10,31,92,0.3)] hover:-translate-y-0.5 hover:shadow-[0_18px_38px_rgba(11,60,158,0.4)] transition-all whitespace-nowrap"
                    >
                      <ShoppingCart className="h-3 w-3 sm:h-3.5 sm:w-3.5 lg:h-4 lg:w-4" strokeWidth={2.4} />
                      <span>{slide.primaryCta.label}</span>
                    </Link>
                  </MagneticButton>

                  <MagneticButton strength={0.14}>
                    <Link
                      to={slide.secondaryCta.to}
                      className="inline-flex items-center gap-0.5 sm:gap-1.5 rounded-full bg-white border border-[#CBD5E1] px-2.5 py-1.5 sm:px-4 sm:py-2.5 lg:px-6 lg:py-3.5 text-[10px] sm:text-xs lg:text-[15px] font-bold text-[#0A1F5C] hover:border-[#0B3C9E] hover:text-[#0B3C9E] hover:-translate-y-0.5 shadow-xs transition-all whitespace-nowrap"
                    >
                      <span>{slide.secondaryCta.label}</span>
                      <ChevronRight className="h-3 w-3 sm:h-3.5 sm:w-3.5 lg:h-4 lg:w-4" strokeWidth={2.5} />
                    </Link>
                  </MagneticButton>
                </motion.div>

                {/* Quiet Precision Specs Strip — Miniature on mobile too */}
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.55, delay: 0.14, ease: EASE_OUT_EXPO },
                    },
                  }}
                  className="mt-3.5 sm:mt-6 lg:mt-9 pt-2.5 sm:pt-4 lg:pt-6 border-t border-[#E5EAF3] flex items-center gap-2.5 sm:gap-5 lg:gap-8"
                >
                  <div>
                    <p className="font-display text-xs sm:text-base lg:text-lg font-black text-[#0A1F5C] tabular-nums leading-none">
                      100%
                    </p>
                    <p className="text-[8px] sm:text-[10px] lg:text-[11px] font-semibold text-[#64748B] mt-0.5 sm:mt-1 whitespace-nowrap">
                      Original OEM
                    </p>
                  </div>
                  <div className="h-4 sm:h-6 lg:h-7 w-px bg-[#E5EAF3]" aria-hidden="true" />
                  <div>
                    <p className="font-display text-xs sm:text-base lg:text-lg font-black text-[#0B3C9E] tabular-nums leading-none">
                      24h
                    </p>
                    <p className="text-[8px] sm:text-[10px] lg:text-[11px] font-semibold text-[#64748B] mt-0.5 sm:mt-1 whitespace-nowrap">
                      Envío Nacional
                    </p>
                  </div>
                  <div className="h-4 sm:h-6 lg:h-7 w-px bg-[#E5EAF3]" aria-hidden="true" />
                  <div>
                    <p className="font-display text-xs sm:text-base lg:text-lg font-black text-[#E10600] tabular-nums leading-none">
                      24/7
                    </p>
                    <p className="text-[8px] sm:text-[10px] lg:text-[11px] font-semibold text-[#64748B] mt-0.5 sm:mt-1 whitespace-nowrap">
                      Soporte
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* RIGHT COLUMN: TRUE 3D TRANSPARENT PNG MOTORCYCLE SHOWCASE */}
          <div className="col-span-6 sm:col-span-7 relative perspective-stage flex flex-col items-end justify-center">
            {/* Model Name Top-Right on the Dark Navy Stage (also visible in miniature on mobile) */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`model-tag-${slide.id}`}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                className="flex flex-col items-end absolute right-0 sm:right-2 -top-1 sm:top-0 z-20 text-right pointer-events-none select-none"
              >
                <span className="font-display text-[11px] sm:text-base md:text-xl lg:text-2xl xl:text-3xl font-black tracking-tight text-white/95 whitespace-nowrap">
                  SUZUKI {slide.modelName}
                </span>
              </motion.div>
            </AnimatePresence>

            {/* 3D Interactive Floating Motorcycle Stage */}
            <motion.div
              style={
                reducedMotion
                  ? undefined
                  : {
                      y: bikeScrollY,
                      rotateX: bikeRotateX,
                      rotateY: bikeRotateY,
                      x: bikeMoveX,
                    }
              }
              className="preserve-3d relative w-full flex flex-col items-center justify-center pl-0 sm:pl-2 lg:pl-4 pt-4 sm:pt-6 lg:pt-10 select-none"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={`bike-${slide.id}`}
                  initial={
                    reducedMotion
                      ? { opacity: 1 }
                      : {
                          x: 110,
                          opacity: 0,
                          scale: 0.9,
                          rotate: -2.5,
                          filter: 'blur(8px)',
                        }
                  }
                  animate={{
                    x: 0,
                    opacity: 1,
                    scale: 1,
                    rotate: 0,
                    filter: 'blur(0px)',
                  }}
                  exit={
                    reducedMotion
                      ? { opacity: 0 }
                      : {
                          x: -85,
                          opacity: 0,
                          scale: 0.94,
                          filter: 'blur(6px)',
                        }
                  }
                  transition={{ duration: 0.78, ease: EASE_OUT_EXPO }}
                  style={
                    reducedMotion
                      ? undefined
                      : {
                          y: bikeMoveY,
                          transformStyle: 'preserve-3d',
                        }
                  }
                  className="relative z-20 flex items-center justify-center w-full"
                >
                  <motion.img
                    src={slide.image}
                    alt={slide.imageAlt}
                    animate={reducedMotion ? undefined : { y: [0, -7, 0] }}
                    transition={{
                      duration: 4.8,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    style={{ transform: 'translateZ(75px)' }}
                    className={`w-auto ${slide.bikeScaleClass} object-contain drop-shadow-[0_18px_22px_rgba(4,12,38,0.48)] lg:drop-shadow-[0_32px_36px_rgba(4,12,38,0.48)]`}
                  />
                </motion.div>
              </AnimatePresence>

              {/* Grounded Contact Shadow directly under Tires */}
              <motion.div
                style={
                  reducedMotion
                    ? undefined
                    : {
                        x: shadowMoveX,
                        scaleX: shadowScaleX,
                        transform: 'translateZ(-20px)',
                      }
                }
                className="pointer-events-none -mt-3 sm:-mt-5 lg:-mt-8 h-4 sm:h-7 lg:h-11 w-[78%] max-w-[540px] rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(3,10,32,0.58)_0%,rgba(6,18,54,0.24)_50%,transparent_76%)] blur-[4px] sm:blur-[7px]"
                aria-hidden="true"
              />
            </motion.div>

            {/* SLEEK GLASS MODEL SELECTOR BAR (Bottom-Right over Navy Stage — Miniature on Mobile) */}
            <div className="relative z-30 mt-2.5 sm:mt-4 flex flex-wrap items-center justify-end gap-1 sm:gap-2">
              {SLIDES.map((s, idx) => {
                const active = idx === activeSlide;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-current={active ? 'true' : undefined}
                    className={`group relative overflow-hidden rounded-full px-2 py-1 sm:px-3.5 sm:py-1.5 lg:px-4 lg:py-2 text-left transition-all duration-300 cursor-pointer backdrop-blur-xl border ${
                      active
                        ? 'bg-white/22 border-white/65 text-white shadow-[0_6px_18px_rgba(0,0,0,0.24)]'
                        : 'bg-white/10 border-white/20 text-white/75 hover:bg-white/18 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-1 sm:gap-2">
                      <span
                        className={`font-mono-num text-[8px] sm:text-[10px] lg:text-[11px] font-bold ${
                          active ? 'text-[#FF4B45]' : 'text-sky-300/80'
                        }`}
                      >
                        {s.code}
                      </span>
                      <span className="font-display text-[8px] sm:text-[11px] lg:text-xs font-extrabold tracking-wide whitespace-nowrap">
                        {s.modelName}
                      </span>
                    </div>

                    {active && (
                      <motion.span
                        key={`bar-${activeSlide}-${isPaused ? 'p' : 'r'}`}
                        initial={{ scaleX: isPaused ? 1 : 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{
                          duration: isPaused ? 0 : SLIDE_DURATION_MS / 1000,
                          ease: 'linear',
                        }}
                        className="absolute inset-x-0 bottom-0 h-[2px] sm:h-[3px] origin-left bg-gradient-to-r from-[#E10600] via-[#FF4B45] to-[#38BDF8]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
