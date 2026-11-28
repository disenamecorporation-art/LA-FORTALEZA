import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

interface PageTransitionProps {
  children: ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  const reducedMotion = useReducedMotionSafe();

  if (reducedMotion) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      {/* Subtle diagonal crimson flash stripe on route entry */}
      <motion.div
        initial={{ x: '-120%', skewX: -25, opacity: 0.85 }}
        animate={{ x: '220%', skewX: -25, opacity: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none fixed inset-y-0 left-0 z-[70] w-24 bg-gradient-to-r from-[#E10600]/80 via-[#E10600]/50 to-transparent"
        aria-hidden="true"
      />
      {children}
    </motion.div>
  );
}
