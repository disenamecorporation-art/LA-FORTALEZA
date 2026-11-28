import { useRef, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { BANNER_IMAGES } from '../data/images';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

/**
 * Official Suzuki Motor Corporation "S" emblem vector path (Wikimedia Commons exact geometry).
 * Bounding box: x [142.02..229.04], y [79.89..166.90] -> centered in viewBox="134 72 103 103".
 */
const OFFICIAL_SUZUKI_S_PATH =
  'm 229.03885,140.36372 c 0,0 -8.11688,2.35257 -23.845,12.01832 -14.1287,8.68639 -19.66415,14.5199 -19.66415,14.5199 l -43.51448,-30.07505 c 0,0 18.30956,-13.46604 33.61188,-3.15095 l 20.52108,14.07813 2.49893,-1.64997 -56.63189,-39.66896 c 0,0 8.1435,-2.35255 23.87428,-12.020963 14.12871,-8.686393 19.6402,-14.522567 19.6402,-14.522567 l 43.53577,30.07771 c 0,0 -18.30957,13.46871 -33.61188,3.15095 l -20.51842,-14.075475 -2.49894,1.642005 56.60262,39.67692 z';

const SUZUKI_VIEWBOX = '134 72 103 103';

interface ElectroSuzukiEmblemProps {
  reducedMotion: boolean;
  tiltX: ReturnType<typeof useSpring>;
  tiltY: ReturnType<typeof useSpring>;
  shiftX: ReturnType<typeof useSpring>;
  shiftY: ReturnType<typeof useSpring>;
}

function ElectroSuzukiEmblem({
  reducedMotion,
  tiltX,
  tiltY,
  shiftX,
  shiftY,
}: ElectroSuzukiEmblemProps) {
  return (
    <div
      className="relative flex items-center justify-center w-56 h-56 sm:w-68 sm:h-68 lg:w-80 lg:h-80 select-none"
      style={{ perspective: '1000px' }}
      aria-hidden="true"
    >
      {/* Matching crimson LED atmospheric glow */}
      <motion.div
        animate={
          reducedMotion
            ? undefined
            : {
                scale: [0.92, 1.1, 0.92],
                opacity: [0.45, 0.8, 0.45],
              }
        }
        transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-4 rounded-full blur-[56px]"
        style={{
          background:
            'radial-gradient(circle, rgba(225,6,0,0.58) 0%, rgba(225,6,0,0.16) 45%, rgba(0,0,0,0) 75%)',
        }}
      />

      {/* Interactive magnetic tilt stage */}
      <motion.div
        style={{
          rotateX: reducedMotion ? 0 : tiltX,
          rotateY: reducedMotion ? 0 : tiltY,
          transformStyle: 'preserve-3d',
        }}
        animate={
          reducedMotion
            ? undefined
            : {
                y: [-5, 5, -5],
              }
        }
        transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
        className="relative w-48 h-48 sm:w-60 sm:h-60 lg:w-72 lg:h-72"
      >
        {/* Speed-echo ghost 1 (Crimson wireframe trail shifting diagonally) */}
        <motion.div
          className="pointer-events-none absolute inset-0"
          style={{
            x: reducedMotion ? 0 : shiftX,
            y: reducedMotion ? 0 : shiftY,
            transform: 'translateZ(-28px)',
          }}
        >
          <motion.svg
            viewBox={SUZUKI_VIEWBOX}
            className="w-full h-full"
            animate={
              reducedMotion
                ? undefined
                : {
                    x: [-10, 12, -10],
                    y: [7, -7, 7],
                    opacity: [0.22, 0.58, 0.22],
                  }
            }
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path
              d={OFFICIAL_SUZUKI_S_PATH}
              fill="none"
              stroke="#E10600"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
          </motion.svg>
        </motion.div>

        {/* Speed-echo ghost 2 (Silver-blue holographic offset trail) */}
        <motion.svg
          viewBox={SUZUKI_VIEWBOX}
          className="pointer-events-none absolute inset-0 w-full h-full opacity-40"
          style={{ transform: 'translateZ(-16px)' }}
          animate={
            reducedMotion
              ? undefined
              : {
                  x: [10, -10, 10],
                  y: [-6, 6, -6],
                  opacity: [0.16, 0.42, 0.16],
                }
          }
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d={OFFICIAL_SUZUKI_S_PATH}
            fill="none"
            stroke="#94A3B8"
            strokeWidth="1.1"
            strokeDasharray="6 4"
          />
        </motion.svg>

        {/* Main Official Suzuki "S" — Liquid-Chrome + Deep Crimson Metallic + Live Laser-Trace */}
        <svg
          viewBox={SUZUKI_VIEWBOX}
          className="relative w-full h-full drop-shadow-[0_18px_38px_rgba(225,6,0,0.52)]"
          style={{ transform: 'translateZ(18px)' }}
        >
          <defs>
            {/* Deep anodized crimson + brushed chrome metallic core */}
            <linearGradient id="officialSuzukiCore" x1="12%" y1="5%" x2="88%" y2="95%">
              <stop offset="0%" stopColor="#FF3B30" />
              <stop offset="32%" stopColor="#E10600" />
              <stop offset="68%" stopColor="#990400" />
              <stop offset="100%" stopColor="#E10600" />
            </linearGradient>

            {/* Chrome-bevel outer stroke gradient */}
            <linearGradient id="officialSuzukiRim" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="42%" stopColor="#FCA5A5" stopOpacity="0.65" />
              <stop offset="70%" stopColor="#CBD5E1" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.9" />
            </linearGradient>

            {/* Clip path exact to the official Suzuki S for the sweeping chrome light reflection */}
            <clipPath id="officialSuzukiClip">
              <path d={OFFICIAL_SUZUKI_S_PATH} />
            </clipPath>

            {/* Sweeping liquid-chrome light sheen */}
            <linearGradient id="liquidChromeSheen" x1="0%" y1="0%" x2="100%" y2="25%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="42%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.82" />
              <stop offset="58%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>

            {/* Soft neon plasma glow filter for the live laser-trace stroke */}
            <filter id="laserGlow" x="-25%" y="-25%" width="150%" height="150%">
              <feGaussianBlur stdDeviation="1.9" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Subtle dark sculpted shadow depth offset directly behind the official S */}
          <path
            d={OFFICIAL_SUZUKI_S_PATH}
            transform="translate(2.2, 3.2)"
            fill="#140101"
            opacity="0.85"
          />

          {/* Official Suzuki S Metallic Crimson Base */}
          <path
            d={OFFICIAL_SUZUKI_S_PATH}
            fill="url(#officialSuzukiCore)"
            stroke="url(#officialSuzukiRim)"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />

          {/* Sweeping liquid-chrome studio reflection gliding diagonally across the emblem */}
          <g clipPath="url(#officialSuzukiClip)">
            <motion.rect
              x="70"
              y="50"
              width="75"
              height="150"
              fill="url(#liquidChromeSheen)"
              transform="skewX(-24)"
              animate={
                reducedMotion
                  ? undefined
                  : {
                      x: [60, 265],
                    }
              }
              transition={{
                duration: 2.8,
                repeat: Infinity,
                repeatDelay: 1.4,
                ease: 'easeInOut',
              }}
            />
          </g>

          {/* Continuous electrified white-crimson laser beam tracing the official S contour */}
          {!reducedMotion && (
            <motion.path
              d={OFFICIAL_SUZUKI_S_PATH}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#laserGlow)"
              strokeDasharray="58 310"
              animate={{
                strokeDashoffset: [368, 0],
              }}
              transition={{
                duration: 2.6,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          )}
        </svg>
      </motion.div>

      {/* Subtle crimson reflection glow on the black floor beneath the emblem */}
      <div
        className="pointer-events-none absolute -bottom-1 left-1/2 -translate-x-1/2 h-4 w-36 sm:w-48 rounded-full blur-xl opacity-80"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(225,6,0,0.75) 0%, rgba(225,6,0,0.18) 55%, rgba(0,0,0,0) 85%)',
        }}
      />
    </div>
  );
}

export function SuzukiDarkShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotionSafe();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], reducedMotion ? [1, 1] : [1.07, 1.0]);
  const bgY = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [-14, 14]);

  // Interactive cursor-driven spring physics for the emblem tilt
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const rawShiftX = useMotionValue(0);
  const rawShiftY = useMotionValue(0);

  const tiltX = useSpring(rawTiltX, { stiffness: 160, damping: 20 });
  const tiltY = useSpring(rawTiltY, { stiffness: 160, damping: 20 });
  const shiftX = useSpring(rawShiftX, { stiffness: 140, damping: 22 });
  const shiftY = useSpring(rawShiftY, { stiffness: 140, damping: 22 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawTiltY.set(nx * 24);
    rawTiltX.set(-ny * 20);
    rawShiftX.set(-nx * 16);
    rawShiftY.set(-ny * 14);
  };

  const handleMouseLeave = () => {
    rawTiltX.set(0);
    rawTiltY.set(0);
    rawShiftX.set(0);
    rawShiftY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="dark-suzuki-showcase-heading"
      className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 mt-6 mb-14"
    >
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative overflow-hidden rounded-[28px] bg-[#000000] border border-white/10 shadow-[0_24px_70px_rgba(0,0,0,0.5)] min-h-[360px] sm:min-h-[410px] lg:min-h-[450px] flex items-center"
      >
        {/* Real Matte-Black Suzuki GSX-R Wallpaper Background */}
        <motion.div
          style={{ scale: bgScale, y: bgY }}
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
        >
          <img
            src={BANNER_IMAGES.darkShowcase}
            alt=""
            className="h-full w-full object-cover object-[52%_58%] sm:object-[50%_60%] opacity-95"
            loading="lazy"
          />
          {/* Clean directional contrast vignette: keeps matte-black GSX-R vivid in center while ensuring crisp text & glowing S */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.48) 36%, rgba(0,0,0,0.12) 56%, rgba(0,0,0,0.72) 84%, rgba(0,0,0,0.92) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 25%, rgba(0,0,0,0) 75%, rgba(0,0,0,0.78) 100%)',
            }}
          />
        </motion.div>

        {/* Bottom red-cobalt racing accent hairline */}
        <div
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-[3px]"
          style={{
            background:
              'linear-gradient(90deg, #E10600 0%, #E10600 40%, #0B3C9E 78%, transparent 100%)',
          }}
          aria-hidden="true"
        />

        {/* Foreground Content Grid */}
        <div className="relative z-10 w-full grid grid-cols-1 md:grid-cols-12 items-center gap-8 px-7 py-10 sm:px-11 sm:py-12 lg:px-14 lg:py-14">
          {/* Left Copy (No mini eyebrow text above title) */}
          <div className="md:col-span-7 flex flex-col items-start text-left max-w-xl">
            <div className="h-[3.5px] w-14 rounded-full bg-[#E10600] mb-4" aria-hidden="true" />
            <h2
              id="dark-suzuki-showcase-heading"
              className="font-display text-[32px] sm:text-[42px] lg:text-[52px] font-extrabold leading-[1.04] tracking-tight text-white drop-shadow-[0_6px_26px_rgba(0,0,0,0.85)]"
            >
              Los mejores repuestos{' '}
              <span className="bg-gradient-to-r from-[#FF3B30] via-[#E10600] to-[#FF6B66] bg-clip-text text-transparent">
                Suzuki
              </span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-200 max-w-md leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
              Ingeniería japonesa, precisión de fábrica y respaldo total para exprimir cada kilómetro en la ruta.
            </p>
            <div className="mt-7">
              <Link
                to="/tienda"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#E10600] px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_30px_rgba(225,6,0,0.45)] hover:bg-[#ff1912] hover:-translate-y-0.5 transition-all"
              >
                <span>Ver Catálogo Completo</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  strokeWidth={2.5}
                />
              </Link>
            </div>
          </div>

          {/* Right Official Suzuki "S" — Electro-Chrome Laser-Trace & Magnetic Tilt */}
          <div className="md:col-span-5 flex items-center justify-center md:justify-end">
            <ElectroSuzukiEmblem
              reducedMotion={reducedMotion}
              tiltX={tiltX}
              tiltY={tiltY}
              shiftX={shiftX}
              shiftY={shiftY}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
