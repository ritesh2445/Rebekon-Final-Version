import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getLenis } from './SmoothScroll';

export const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const lenis = getLenis();

    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        if (lenis) {
          lenis.scrollTo(target, { immediate: true, force: true });
        } else {
          target.scrollIntoView({ behavior: 'auto' });
        }
        return;
      }
    }

    if (lenis) {
      lenis.reset();
      lenis.scrollTo(0, { immediate: true, force: true });
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });

    const rafId = requestAnimationFrame(() => {
      getLenis()?.resize();
    });

    return () => cancelAnimationFrame(rafId);
  }, [pathname, hash]);

  return null;
};
