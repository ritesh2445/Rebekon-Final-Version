import React, { useEffect, useState, useCallback } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';

const AUTO_HIDE_MS = 2500;

export const Preloader: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [dismissed, setDismissed] = useState(false);

  const rawProgress = useMotionValue(0);
  const smoothProgress = useSpring(rawProgress, {
    stiffness: 65,
    damping: 20,
    mass: 0.85,
  });

  const curtainY = useTransform(smoothProgress, [0, 1], ['0%', '-100%']);
  const contentY = useTransform(smoothProgress, [0, 1], ['0px', '-48px']);
  const contentOpacity = useTransform(smoothProgress, [0, 0.7, 1], [1, 0.35, 0]);
  const backdropOpacity = useTransform(smoothProgress, [0, 0.85, 1], [0.35, 0.1, 0]);

  const triggerOpen = useCallback(() => {
    window.dispatchEvent(new Event('rebekon:curtain-lifted'));
    rawProgress.set(1);
  }, [rawProgress]);

  // Automatically lift curtain after a few seconds (or bypass immediately for reduced motion)
  useEffect(() => {
    if (dismissed) return;
    if (prefersReducedMotion) {
      window.dispatchEvent(new Event('rebekon:curtain-lifted'));
      setDismissed(true);
      return;
    }
    const timer = setTimeout(() => {
      window.dispatchEvent(new Event('rebekon:curtain-lifted'));
      rawProgress.set(1);
    }, AUTO_HIDE_MS);
    return () => clearTimeout(timer);
  }, [dismissed, prefersReducedMotion, rawProgress]);

  // Keep page pinned at top while curtain is active; unlock cleanly once lifted
  useEffect(() => {
    if (dismissed) {
      delete document.documentElement.dataset.curtainOpen;
      document.body.style.overflow = '';
      window.scrollTo(0, 0);
      return;
    }

    document.documentElement.dataset.curtainOpen = 'true';
    document.body.style.overflow = 'hidden';
    window.scrollTo(0, 0);

    const unsubscribe = smoothProgress.on('change', (latest) => {
      if (latest >= 0.992) {
        delete document.documentElement.dataset.curtainOpen;
        document.body.style.overflow = '';
        window.scrollTo(0, 0);
        setDismissed(true);
      }
    });

    const preventWheel = (e: WheelEvent) => {
      e.preventDefault();
      e.stopImmediatePropagation();
    };

    window.addEventListener('wheel', preventWheel, { passive: false, capture: true });

    return () => {
      unsubscribe();
      delete document.documentElement.dataset.curtainOpen;
      document.body.style.overflow = '';
      window.removeEventListener('wheel', preventWheel, { capture: true });
    };
  }, [dismissed, smoothProgress]);

  if (dismissed) return null;

  return (
    <>
      {/* Soft shadow scrim behind curtain */}
      <motion.div
        style={{ opacity: backdropOpacity }}
        className="fixed inset-0 z-[99] bg-[#0B1221] pointer-events-none"
      />

      {/* Ultra-Clean Deep Ink Cinema Curtain */}
      <motion.div
        style={{ y: curtainY }}
        className="fixed inset-0 z-[100] bg-[#0B1221] text-white flex flex-col items-center justify-center px-6 select-none overflow-hidden shadow-[0_24px_80px_rgba(5,10,20,0.65)] will-change-transform"
        role="dialog"
        aria-label="Rebekon Consulting intro"
      >
        <motion.div
          style={{ y: contentY, opacity: contentOpacity }}
          className="relative flex flex-col items-center justify-center gap-7"
        >
          {/* Official Logo Animated Reveal (Zero Duplicate Text) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.82, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: [0.85, 1.2, 1.35], opacity: [0, 0.25, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut', delay: 0.2 }}
              className="absolute inset-0 rounded-2xl bg-[#009FE3]/25 blur-2xl pointer-events-none"
            />
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: [0.85, 1.2, 1.35], opacity: [0, 0.22, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut', delay: 1.2 }}
              className="absolute inset-0 rounded-2xl bg-[#EB008B]/25 blur-2xl pointer-events-none"
            />

            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
              className="relative z-10 bg-white px-7 py-5 sm:px-10 sm:py-6 rounded-2xl shadow-2xl"
            >
              <img
                src="/images/real/rebekon_official_logo.jpg"
                alt="Rebekon Consulting LLC"
                className="h-14 sm:h-20 w-auto object-contain block"
              />
            </motion.div>
          </motion.div>

          {/* Subtle Tagline Beneath */}
          <div className="flex items-center justify-center gap-3 text-xs sm:text-sm font-extrabold uppercase tracking-[0.24em]">
            <motion.span
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85, duration: 0.45 }}
              className="text-[#009FE3]"
            >
              Educate
            </motion.span>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              transition={{ delay: 1.05 }}
            >
              ·
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.15, duration: 0.45 }}
              className="text-white"
            >
              Engage
            </motion.span>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              transition={{ delay: 1.35 }}
            >
              ·
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.45, duration: 0.45 }}
              className="text-[#EB008B]"
            >
              Empower
            </motion.span>
          </div>
        </motion.div>

        {/* Subtle Skip button for immediate entry */}
        <button
          type="button"
          onClick={triggerOpen}
          className="absolute right-6 sm:right-12 bottom-8 text-[11px] font-bold uppercase tracking-[0.2em] text-[#E2EEFA]/75 hover:text-white transition-colors cursor-pointer"
        >
          Skip
        </button>
      </motion.div>
    </>
  );
};

export default Preloader;
