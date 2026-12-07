import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandLogo } from './BrandLogo';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

let loaderSeenInMemory = false;

export function InitialLoader() {
  const reducedMotion = useReducedMotionSafe();
  const [visible, setVisible] = useState(() => !loaderSeenInMemory);

  useEffect(() => {
    if (!visible) return;
    if (reducedMotion) {
      loaderSeenInMemory = true;
      setVisible(false);
      return;
    }

    const timer = setTimeout(() => {
      loaderSeenInMemory = true;
      setVisible(false);
    }, 1150);

    return () => clearTimeout(timer);
  }, [visible, reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-white overflow-hidden"
          aria-hidden="true"
        >
          {/* Sweeping Diagonal Racing Curtain Stripes */}
          <motion.div
            initial={{ x: '-120%', skewX: -25 }}
            animate={{ x: '160%', skewX: -25 }}
            transition={{ duration: 0.95, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 w-40 bg-[#E10600] opacity-90 pointer-events-none"
          />
          <motion.div
            initial={{ x: '-140%', skewX: -25 }}
            animate={{ x: '165%', skewX: -25 }}
            transition={{ duration: 1.0, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 w-56 bg-[#0B3C9E] opacity-90 pointer-events-none"
          />

          {/* Official LA FORTALEZA Brand Logo Reveal */}
          <motion.div
            initial={{ scale: 0.82, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 1.08, opacity: 0 }}
            transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center gap-3 px-6"
          >
            <BrandLogo className="h-32 w-auto sm:h-40 max-w-[270px] drop-shadow-[0_12px_28px_rgba(10,31,92,0.18)]" />
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.22, duration: 0.38 }}
              className="font-display text-sm font-bold tracking-[0.18em] uppercase text-[#0A1F5C]/80"
            >
              Pasión por la ruta
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
