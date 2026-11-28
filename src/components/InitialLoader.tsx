import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

export function InitialLoader() {
  const reducedMotion = useReducedMotionSafe();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !sessionStorage.getItem('lf_loader_seen');
  });

  useEffect(() => {
    if (!visible) return;
    if (reducedMotion) {
      sessionStorage.setItem('lf_loader_seen', '1');
      setVisible(false);
      return;
    }

    const timer = setTimeout(() => {
      sessionStorage.setItem('lf_loader_seen', '1');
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

          {/* Shield Logo SVG Draw-on */}
          <motion.div
            initial={{ scale: 0.88, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.08, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center gap-4"
          >
            <svg viewBox="0 0 120 128" className="w-24 h-24" fill="none">
              <motion.path
                d="M18 32 C34 29 48 27 60 27 C72 27 86 29 102 32 L98 76 C96 96 79 112 60 121 C41 112 24 96 22 76 L18 32 Z"
                stroke="#0A1F5C"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.65, ease: 'easeInOut' }}
              />
              <motion.path
                d="M26 39 C37 37 49 35 59 35 L59 112 C44 104 32 92 30 75 L26 39 Z"
                fill="#E10600"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.32, duration: 0.35 }}
              />
              <motion.path
                d="M61 35 C71 35 83 37 94 39 L90 75 C88 92 76 104 61 112 L61 35 Z"
                fill="#0B3C9E"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.38, duration: 0.35 }}
              />
              <motion.path
                d="M78 52 L53 43 C44 45 38 51 39 59 C40 65 45 69 54 72 L67 76 C70 77 71 79 70 82 C69 84 65 85 60 84 L41 79 L36 90 L61 99 C72 98 81 91 82 81 C83 73 77 68 67 65 L54 61 C51 60 50 58 51 56 C52 54 56 53 61 54 L75 59 L78 52 Z"
                fill="#FFFFFF"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.45, duration: 0.3 }}
              />
            </svg>
            <div className="text-center">
              <p className="font-display text-xl font-extrabold tracking-tight text-[#0A1F5C]">
                LA FORTALEZA
              </p>
              <p className="text-xs font-medium tracking-widest uppercase text-[#64748B] mt-0.5">
                Pasión por la ruta
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
