import React, { useEffect, useState, useCallback } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';

// Minimum time the intro stays up (lets the full brand + tagline animation finish)
const AUTO_HIDE_MS = 4200;
// Safety cap so a slow network never traps visitors on the intro
const MAX_WAIT_MS = 9000;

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
    let minElapsed = false;
    let pageLoaded = document.readyState === 'complete';
    let lifted = false;
    const lift = () => {
      if (lifted) return;
      lifted = true;
      window.dispatchEvent(new Event('rebekon:curtain-lifted'));
      rawProgress.set(1);
    };
    const tryLift = () => {
      if (minElapsed && pageLoaded) lift();
    };
    const onLoad = () => {
      pageLoaded = true;
      tryLift();
    };
    window.addEventListener('load', onLoad);
    const minTimer = setTimeout(() => {
      minElapsed = true;
      tryLift();
    }, AUTO_HIDE_MS);
    const maxTimer = setTimeout(lift, MAX_WAIT_MS);
    return () => {
      clearTimeout(minTimer);
      clearTimeout(maxTimer);
      window.removeEventListener('load', onLoad);
    };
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
            {/* Animated Logo Stage */}
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.45, rotate: -18 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-32 h-32 sm:w-40 sm:h-40 flex items-center justify-center shrink-0"
            >
              <motion.div
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: [0.75, 1.35, 1.55], opacity: [0, 0.28, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut', delay: 0.3 }}
                className="absolute inset-0 rounded-full bg-[#009FE3]/25 blur-xl pointer-events-none"
              />
              <motion.div
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: [0.75, 1.35, 1.55], opacity: [0, 0.24, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut', delay: 1.3 }}
                className="absolute inset-0 rounded-full bg-[#EB008B]/25 blur-xl pointer-events-none"
              />

              <motion.div
                className="relative z-10 w-28 h-28 sm:w-36 sm:h-36 rounded-full shadow-[0_0_50px_rgba(0,159,227,0.22)] flex items-center justify-center"
                animate={{
                  scale: [1, 1.055, 1],
                  y: [0, -5, 0],
                  rotate: [0, 1.8, -1.2, 0],
                }}
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 0.85,
                }}
              >
                <img
                  src="/images/real/rebekon_emblem_new.png"
                  alt="Rebekon Consulting"
                  className="w-full h-full object-contain rounded-full"
                />
              </motion.div>
            </motion.div>

            {/* Brand Typography Arriving Smoothly Beside the Animated Logo */}
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 'auto', opacity: 1 }}
              transition={{
                width: { delay: 0.85, duration: 0.75, ease: [0.22, 1, 0.36, 1] },
                opacity: { delay: 0.95, duration: 0.4 },
              }}
              className="overflow-hidden"
            >
              <div className="text-center sm:text-left whitespace-nowrap py-2">
                <div className="flex items-center justify-center sm:justify-start overflow-hidden">
                  {brandLetters.map((char, idx) => (
                    <motion.span
                      key={idx}
                      initial={{ y: '115%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      transition={{
                        delay: 1.05 + idx * 0.07,
                        duration: 0.5,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="inline-block text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-[0.14em] text-[#F8FAFC] leading-none"
                    >
                      {char}
                    </motion.span>
                  ))}
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.75, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-3 text-xs sm:text-sm font-bold uppercase tracking-[0.32em] text-[#E2EEFA]"
                >
                  Consulting LLC
                </motion.div>

                <div className="mt-4 flex items-center justify-center sm:justify-start gap-3 text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em]">
                  <motion.span
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 2.05, duration: 0.4, ease: 'easeOut' }}
                    className="text-[#009FE3]"
                  >
                    Educate
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.4 }}
                    transition={{ delay: 2.25 }}
                  >
                    ·
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 2.35, duration: 0.4, ease: 'easeOut' }}
                    className="text-white"
                  >
                    Engage
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.4 }}
                    transition={{ delay: 2.55 }}
                  >
                    ·
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 2.65, duration: 0.4, ease: 'easeOut' }}
                    className="text-[#EB008B]"
                  >
                    Empower
                  </motion.span>
                </div>
              </div>
            </motion.div>
          </motion.div>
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
