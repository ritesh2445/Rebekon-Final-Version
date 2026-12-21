import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

/**
 * Editorial Masked Reveal — slides headlines smoothly out of an invisible baseline mask.
 */
interface MaskedRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export const MaskedReveal: React.FC<MaskedRevealProps> = ({
  children,
  className = '',
  delay = 0,
}) => {
  const outerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(outerRef, { once: true, amount: 0.1 });

  return (
    <div ref={outerRef} className={`overflow-hidden pb-3.5 -mb-3.5 ${className}`}>
      <motion.div
        initial={{ y: '100%', opacity: 0 }}
        animate={inView ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0 }}
        transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
};

/**
 * Cursor-Reactive Spotlight Card — tracks mouse position via CSS variables (zero re-renders, 60fps).
 */
interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  accent?: 'pink' | 'blue';
  onClick?: () => void;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  accent = 'blue',
  onClick,
}) => {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const glowColor =
    accent === 'pink' ? 'rgba(235, 0, 139, 0.22)' : 'rgba(0, 159, 227, 0.22)';

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      className={`relative group overflow-hidden ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
        style={{
          background: `radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), ${glowColor}, transparent 68%)`,
        }}
      />
      {children}
    </div>
  );
};

/**
 * Apple-Style Keynote Reveal — smooth spring rise + subtle scale + blur-to-sharp entrance.
 */
interface AppleRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export const AppleReveal: React.FC<AppleRevealProps> = ({
  children,
  className = '',
  delay = 0,
  y = 26,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y, scale: 0.975 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        type: 'spring',
        stiffness: 180,
        damping: 24,
        mass: 0.85,
        delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Scroll-Triggered Animated KPI Value — smoothly counts numeric substrings (e.g. "30+", "Top 20", "2018").
 */
interface AnimatedStatValueProps {
  value: string;
  className?: string;
}

export const AnimatedStatValue: React.FC<AnimatedStatValueProps> = ({
  value,
  className = '',
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView) return;
    const match = value.match(/(\d+)/);
    if (!match) {
      setDisplay(value);
      return;
    }

    const target = parseInt(match[1], 10);
    const prefix = value.slice(0, match.index ?? 0);
    const suffix = value.slice((match.index ?? 0) + match[1].length);
    const startVal = target > 1000 ? target - 28 : 0;
    const duration = 950;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = Math.round(startVal + (target - startVal) * eased);
      setDisplay(`${prefix}${current}${suffix}`);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
};
