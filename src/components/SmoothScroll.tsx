import React, { useEffect } from 'react';
import Lenis from 'lenis';

export const SmoothScroll: React.FC = () => {
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
      prevent: (node) =>
        document.documentElement.dataset.curtainOpen === 'true' ||
        Boolean(node?.closest?.('[data-lenis-prevent]')),
    });

    const syncScrollLock = () => {
      const locked =
        document.documentElement.dataset.curtainOpen === 'true' ||
        document.documentElement.dataset.menuOpen === 'true';
      if (locked) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };

    syncScrollLock();

    const lockObserver = new MutationObserver(syncScrollLock);
    lockObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-curtain-open', 'data-menu-open'],
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      lockObserver.disconnect();
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return null;
};

export default SmoothScroll;
