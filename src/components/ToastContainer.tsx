import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';
import { useStore } from '../store/useStore';

export function ToastContainer() {
  const toasts = useStore((s) => s.toasts);
  const dismissToast = useStore((s) => s.dismissToast);
  const flyingItem = useStore((s) => s.flyingItem);
  const clearFlyingItem = useStore((s) => s.clearFlyingItem);

  useEffect(() => {
    if (!flyingItem) return;
    const t = setTimeout(() => clearFlyingItem(), 750);
    return () => clearTimeout(t);
  }, [flyingItem, clearFlyingItem]);

  // Compute cart icon target position if available
  const getTargetCoords = () => {
    if (typeof document === 'undefined') return { x: window.innerWidth - 60, y: 50 };
    const el = document.getElementById('navbar-cart-target');
    if (!el) return { x: window.innerWidth - 60, y: 50 };
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  };

  const target = flyingItem ? getTargetCoords() : { x: 0, y: 0 };

  return (
    <>
      {/* Flying item to cart animation */}
      <AnimatePresence>
        {flyingItem && (
          <motion.div
            key={flyingItem.id}
            initial={{
              position: 'fixed',
              left: flyingItem.fromX - 28,
              top: flyingItem.fromY - 28,
              scale: 1,
              opacity: 1,
              zIndex: 90,
            }}
            animate={{
              left: target.x - 16,
              top: target.y - 16,
              scale: 0.25,
              opacity: 0.25,
              rotate: 18,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none h-14 w-14 rounded-2xl bg-white p-1.5 shadow-xl border-2 border-[#0B3C9E] overflow-hidden"
          >
            <img
              src={flyingItem.image}
              alt=""
              className="h-full w-full object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Animated Toast Stack */}
      <div
        className="fixed bottom-5 right-5 z-[85] flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2.5rem)] pointer-events-none"
        aria-live="polite"
      >
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: 24, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, scale: 0.95 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto flex items-center gap-3 rounded-2xl bg-[#0A1F5C] px-4 py-3 text-white shadow-[0_14px_36px_rgba(10,31,92,0.28)] border border-white/10"
            >
              {toast.type === 'success' && (
                <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
              )}
              {toast.type === 'info' && (
                <Info className="h-5 w-5 text-sky-300 shrink-0" />
              )}
              {toast.type === 'error' && (
                <AlertCircle className="h-5 w-5 text-[#FF5A52] shrink-0" />
              )}
              <p className="text-sm font-medium leading-snug flex-1">{toast.message}</p>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                className="p-1 rounded-full hover:bg-white/10 transition-colors"
                aria-label="Cerrar notificación"
              >
                <X className="h-4 w-4 text-white/70" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}
