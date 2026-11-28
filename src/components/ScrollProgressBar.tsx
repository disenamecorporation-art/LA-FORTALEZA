import { motion, useScroll, useSpring } from 'framer-motion';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });
  const reducedMotion = useReducedMotionSafe();

  if (reducedMotion) return null;

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-[80] h-[3px] origin-left bg-gradient-to-r from-[#E10600] via-[#0B3C9E] to-[#0A1F5C] pointer-events-none"
      aria-hidden="true"
    />
  );
}
