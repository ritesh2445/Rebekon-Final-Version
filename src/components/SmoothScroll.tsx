import React, { useEffect } from 'react';
import Lenis from 'lenis';

let activeLenis: Lenis | null = null;

export const getLenis = () => activeLenis;

export const SmoothScroll: React.FC = () => {
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
      anchors: true,
      stopInertiaOnNavigate: true,
      naiveDimensions: true,
      prevent: (node) =>
        document.documentElement.dataset.curtainOpen === 'true' ||
        document.documentElement.dataset.menuOpen === 'true' ||
        Boolean(node?.closest?.('[data-lenis-prevent]')),
    });

    activeLenis = lenis;

    const syncScrollLock = () => {
      const locked =
        document.documentElement.dataset.curtainOpen === 'true' ||
        document.documentElement.dataset.menuOpen === 'true';
      if (locked) {
        lenis.stop();
      } else {
        lenis.start();
        lenis.resize();
      }
    };

    syncScrollLock();

    const lockObserver = new MutationObserver(syncScrollLock);
    lockObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-curtain-open', 'data-menu-open'],
    });

    // Keep Lenis dimensions in sync when lazy-loaded pages or accordions resize <main>
    const mainEl = document.querySelector('main');
    const resizeObserver = new ResizeObserver(() => {
      lenis.resize();
    });
    if (mainEl) {
      resizeObserver.observe(mainEl);
    } else if (document.body) {
      resizeObserver.observe(document.body);
    }

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      lockObserver.disconnect();
      resizeObserver.disconnect();
      cancelAnimationFrame(rafId);
      if (activeLenis === lenis) {
        activeLenis = null;
      }
      lenis.destroy();
    };
  }, []);

  return null;
};

export default SmoothScroll;
