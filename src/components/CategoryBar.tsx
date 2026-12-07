import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useStore } from '../store/useStore';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

export function CategoryBar() {
  const reducedMotion = useReducedMotionSafe();
  const categories = useStore((s) => s.categories);

  return (
    <section
      aria-label="Categorías de repuestos Suzuki"
      className="relative z-30 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 -mt-8 sm:-mt-10"
    >
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-[26px] bg-white/92 backdrop-blur-xl shadow-fortaleza border border-white/95 ring-1 ring-[#E5EAF3]/90 py-5 sm:py-6 px-3 sm:px-4"
      >
        <div className="flex lg:grid lg:grid-cols-7 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar divide-x divide-[#E5EAF3]">
          {categories.map((category, idx) => (
            <motion.div
              key={category.slug}
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.55,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="min-w-[152px] sm:min-w-[164px] lg:min-w-0 snap-center px-2.5"
            >
              <Link
                to={`/categoria/${category.slug}`}
                className="group flex flex-col items-center text-center py-1.5 rounded-2xl transition-colors"
              >
                <div className="relative h-[86px] w-[108px] sm:h-[94px] sm:w-[118px] flex items-center justify-center mb-2.5">
                  <img
                    src={category.image}
                    alt={category.name}
                    loading="lazy"
                    className="h-full w-full object-contain mix-blend-multiply transition-transform duration-300 ease-out group-hover:-translate-y-2 group-hover:scale-112 group-hover:rotate-[-3deg]"
                  />
                </div>

                <span className="font-display text-[13px] sm:text-sm font-extrabold leading-tight text-[#0F172A] group-hover:text-[#0B3C9E] transition-colors whitespace-pre-line">
                  {category.shortName}
                </span>

                <span className="mt-2 h-[2.5px] w-0 rounded-full bg-[#E10600] transition-all duration-300 ease-out group-hover:w-10" />
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
