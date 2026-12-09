import React, { useEffect, useState, useRef, useCallback } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const INTRO_DURATION_MS = 5000;

export const Preloader: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [dismissed, setDismissed] = useState(false);
  const [readyToOpen, setReadyToOpen] = useState(false);

  // Continuous scroll progress (0 = closed, 1 = fully opened)
  const targetProgressRef = useRef(0);
  const rawProgress = useMotionValue(0);
  const smoothProgress = useSpring(rawProgress, {
    stiffness: 90,
    damping: 22,
    mass: 0.75,
  });

  const curtainY = useTransform(smoothProgress, [0, 1], ['0%', '-100%']);
  const contentY = useTransform(smoothProgress, [0, 1], ['0px', '-50px']);
  const contentOpacity = useTransform(smoothProgress, [0, 0.75, 1], [1, 0.4, 0]);
  const backdropOpacity = useTransform(smoothProgress, [0, 0.85, 1], [0.35, 0.1, 0]);

  const touchStartY = useRef<number | null>(null);

  const triggerOpen = useCallback(() => {
    setReadyToOpen(true);
    targetProgressRef.current = 1;
    rawProgress.set(1);
  }, [rawProgress]);

  // 5-second clean video-style title sequence timer (or immediate if reduced motion)
  useEffect(() => {
    if (dismissed) return;
    if (prefersReducedMotion) {
      setDismissed(true);
      return;
    }
    const timer = setTimeout(() => {
      setReadyToOpen(true);
    }, INTRO_DURATION_MS);
    return () => clearTimeout(timer);
  }, [dismissed, prefersReducedMotion]);

  // Continuous scroll-driven curtain mechanics
  useEffect(() => {
    if (dismissed) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';

    const unsubscribe = smoothProgress.on('change', (latest) => {
      if (latest >= 0.992 && readyToOpen) {
        setDismissed(true);
      }
    });

    const updateProgress = (delta: number) => {
      if (!readyToOpen) return;
      const next = Math.max(0, Math.min(1, targetProgressRef.current + delta / 850));
      targetProgressRef.current = next;
      rawProgress.set(next);
    };

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      updateProgress(e.deltaY);
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0]?.clientY ?? null;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (touchStartY.current === null) return;
      const currentY = e.touches[0]?.clientY ?? touchStartY.current;
      const delta = (touchStartY.current - currentY) * 1.4;
      touchStartY.current = currentY;
      updateProgress(delta);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (!readyToOpen) return;
      if (e.code === 'ArrowDown' || e.code === 'PageDown') {
        e.preventDefault();
        updateProgress(220);
      } else if (e.code === 'ArrowUp' || e.code === 'PageUp') {
        e.preventDefault();
        updateProgress(-220);
      } else if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        targetProgressRef.current = 1;
        rawProgress.set(1);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      unsubscribe();
      document.body.style.overflow = '';
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [dismissed, readyToOpen, rawProgress, smoothProgress]);

  if (dismissed) return null;

  const brandLetters = 'REBEKON'.split('');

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
          className="relative flex flex-col items-center justify-center"
        >
          {/* Horizontal Video Title Lockup */}
          <motion.div
            layout
            className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10"
          >
            {/* Animated Logo Stage (Zero box, seamless on white) */}
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.45, rotate: -18 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-32 h-32 sm:w-40 sm:h-40 flex items-center justify-center shrink-0"
            >
              {/* Soft expanding color pulse waves (Blue & Pink) */}
              <motion.div
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: [0.75, 1.35, 1.55], opacity: [0, 0.25, 0] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeOut', delay: 0.6 }}
                className="absolute inset-0 rounded-full bg-[#009FE3]/20 blur-xl pointer-events-none"
              />
              <motion.div
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: [0.75, 1.35, 1.55], opacity: [0, 0.22, 0] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeOut', delay: 1.9 }}
                className="absolute inset-0 rounded-full bg-[#EB008B]/20 blur-xl pointer-events-none"
              />

              {/* Living, breathing logo motion */}
              <motion.div
                className="relative z-10 w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-[#F1F4F8] p-4 shadow-[0_0_50px_rgba(0,159,227,0.22)] flex items-center justify-center"
                animate={{
                  scale: [1, 1.055, 1],
                  y: [0, -5, 0],
                  rotate: [0, 1.8, -1.2, 0],
                }}
                transition={{
                  duration: 3.4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 1.2,
                }}
              >
                <img
                  src="/images/real/rebekon_emblem.png"
                  alt="Rebekon Consulting"
                  className="w-full h-full object-contain mix-blend-multiply"
                />
              </motion.div>
            </motion.div>

            {/* Brand Typography Arriving Smoothly Beside the Animated Logo */}
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 'auto', opacity: 1 }}
              transition={{
                width: { delay: 1.5, duration: 1.0, ease: [0.22, 1, 0.36, 1] },
                opacity: { delay: 1.65, duration: 0.5 },
              }}
              className="overflow-hidden"
            >
              <div className="text-center sm:text-left whitespace-nowrap py-2">
                {/* Letter-by-letter REBEKON reveal */}
                <div className="flex items-center justify-center sm:justify-start overflow-hidden">
                  {brandLetters.map((char, idx) => (
                    <motion.span
                      key={idx}
                      initial={{ y: '115%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      transition={{
                        delay: 1.8 + idx * 0.1,
                        duration: 0.65,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="inline-block text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-[0.14em] text-[#F8FAFC] leading-none"
                    >
                      {char}
                    </motion.span>
                  ))}
                </div>

                {/* Consulting LLC subtitle */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 2.75, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-3 text-xs sm:text-sm font-bold uppercase tracking-[0.32em] text-slate-300"
                >
                  Consulting LLC
                </motion.div>

                {/* Sequential Educate · Engage · Empower */}
                <div className="mt-4 flex items-center justify-center sm:justify-start gap-3 text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em]">
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 3.3, duration: 0.55, ease: 'easeOut' }}
                    className="text-[#009FE3]"
                  >
                    Educate
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.3 }}
                    transition={{ delay: 3.6 }}
                  >
                    ·
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 3.75, duration: 0.55, ease: 'easeOut' }}
                    className="text-white"
                  >
                    Engage
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.3 }}
                    transition={{ delay: 4.05 }}
                  >
                    ·
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 4.2, duration: 0.55, ease: 'easeOut' }}
                    className="text-[#EB008B]"
                  >
                    Empower
                  </motion.span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Clean Minimal Scroll Cue (appears smoothly at 5.0s) + Subtle Skip */}
        <div className="absolute bottom-10 inset-x-0 flex items-center justify-center px-6">
          <AnimatePresence>
            {readyToOpen && (
              <motion.button
                type="button"
                onClick={triggerOpen}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
                className="flex flex-col items-center gap-1.5 text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em]">
                  Scroll or Click to Open
                </span>
                <motion.div
                  animate={{ y: [0, 5, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                  className="text-[#EB008B]"
                >
                  <ChevronDown className="w-4 h-4" />
                </motion.div>
              </motion.button>
            )}
          </AnimatePresence>

          <button
            type="button"
            onClick={triggerOpen}
            className="absolute right-6 sm:right-12 bottom-0 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500 hover:text-white transition-colors cursor-pointer"
          >
            Skip
          </button>
        </div>
      </motion.div>
    </>
  );
};

export default Preloader;
