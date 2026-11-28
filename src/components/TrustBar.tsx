import { motion } from 'framer-motion';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

const TRUST_ITEMS = [
  {
    id: 'compra-segura',
    title: 'Compra Segura',
    subtitle: 'Tus datos protegidos',
    svgPath: (
      <>
        <motion.path
          d="M12 2.5L4.5 5.8v5.7c0 4.9 3.2 9.4 7.5 10.8 4.3-1.4 7.5-5.9 7.5-10.8V5.8L12 2.5z"
          stroke="#0B3C9E"
          strokeWidth="2"
          fill="#EEF4FD"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: 'easeInOut' }}
        />
        <motion.path
          d="M8.8 12.2l2.2 2.2 4.4-4.6"
          stroke="#0B3C9E"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.35 }}
        />
      </>
    ),
  },
  {
    id: 'envios-nacionales',
    title: 'Envíos Nacionales',
    subtitle: 'Rápidos y confiables',
    svgPath: (
      <>
        <motion.path
          d="M3 6h11v10H3V6zm11 3h4.2l2.8 3.2V16h-7V9z"
          stroke="#0B3C9E"
          strokeWidth="2"
          strokeLinejoin="round"
          fill="#EEF4FD"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1 }}
        />
        <motion.circle
          cx="7.5"
          cy="17.5"
          r="2"
          stroke="#0B3C9E"
          strokeWidth="2"
          fill="#FFFFFF"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.45 }}
        />
        <motion.circle
          cx="17.5"
          cy="17.5"
          r="2"
          stroke="#0B3C9E"
          strokeWidth="2"
          fill="#FFFFFF"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.52 }}
        />
      </>
    ),
  },
  {
    id: 'soporte-24-7',
    title: 'Soporte 24/7',
    subtitle: 'Estamos para ayudarte',
    svgPath: (
      <>
        <motion.path
          d="M4 13v-1a8 8 0 0 1 16 0v1"
          stroke="#0B3C9E"
          strokeWidth="2.1"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, delay: 0.15 }}
        />
        <motion.rect
          x="3"
          y="12.5"
          width="3.5"
          height="6"
          rx="1.5"
          fill="#0B3C9E"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        />
        <motion.rect
          x="17.5"
          y="12.5"
          width="3.5"
          height="6"
          rx="1.5"
          fill="#0B3C9E"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.48 }}
        />
        <motion.path
          d="M19 18.5c0 1.8-1.4 3-3.5 3H13"
          stroke="#0B3C9E"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.55 }}
        />
      </>
    ),
  },
  {
    id: 'garantia-suzuki',
    title: 'Garantía Suzuki',
    subtitle: 'Calidad respaldada',
    svgPath: (
      <motion.path
        d="M12 2.8l2.8 5.7 6.3.9-4.6 4.5 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.4l6.3-.9L12 2.8z"
        stroke="#0B3C9E"
        strokeWidth="2"
        strokeLinejoin="round"
        fill="#EEF4FD"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.95, delay: 0.2 }}
      />
    ),
  },
];

export function TrustBar() {
  const reducedMotion = useReducedMotionSafe();

  return (
    <section
      aria-label="Beneficios y garantía LA FORTALEZA"
      className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 mt-8 sm:mt-10 mb-14 sm:mb-16"
    >
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-[22px] bg-white shadow-fortaleza border border-[#E5EAF3]/90 py-5 px-4 sm:px-6"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#E5EAF3]">
          {TRUST_ITEMS.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-start sm:justify-center gap-3.5 py-3.5 sm:py-2 px-4"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F6F9FF]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-7 w-7"
                  aria-hidden="true"
                >
                  {item.svgPath}
                </svg>
              </div>
              <div>
                <p className="font-display text-[15px] font-extrabold text-[#0A1F5C] leading-tight">
                  {item.title}
                </p>
                <p className="text-xs font-medium text-[#64748B] mt-0.5">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
