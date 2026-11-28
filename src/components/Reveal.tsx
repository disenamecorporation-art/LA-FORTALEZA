import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

export type RevealVariant = 'fade-up' | 'fade-left' | 'fade-right' | 'scale-in' | 'clip-reveal';

interface RevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  className?: string;
}

const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  variant = 'fade-up',
  delay = 0,
  duration = 0.85,
  className = '',
}: RevealProps) {
  const reducedMotion = useReducedMotionSafe();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const variants = {
    'fade-up': {
      hidden: { opacity: 0, y: 28 },
      visible: { opacity: 1, y: 0 },
    },
    'fade-left': {
      hidden: { opacity: 0, x: -34 },
      visible: { opacity: 1, x: 0 },
    },
    'fade-right': {
      hidden: { opacity: 0, x: 34 },
      visible: { opacity: 1, x: 0 },
    },
    'scale-in': {
      hidden: { opacity: 0, scale: 0.94, y: 14 },
      visible: { opacity: 1, scale: 1, y: 0 },
    },
    'clip-reveal': {
      hidden: { opacity: 0, clipPath: 'inset(0 0 100% 0)', y: 16 },
      visible: { opacity: 1, clipPath: 'inset(0 0 0% 0)', y: 0 },
    },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.14 }}
      variants={variants[variant]}
      transition={{ duration, delay, ease: EASE_PREMIUM }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
