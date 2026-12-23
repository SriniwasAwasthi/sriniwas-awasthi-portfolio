'use client';

import * as React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  yOffset?: number;
  xOffset?: number;
  width?: 'w-full' | 'w-auto';
  className?: string;
}

/**
 * Hydration-safe, zero-black-screen reveal container.
 *
 * Content always renders at opacity: 1 so direct URL hash navigation
 * (/#about, /#projects, /#contact), fast scrolling, and SSR crawlers
 * never encounter invisible sections trapped at opacity: 0.
 * When motion is enabled, a subtle GPU transform settles on mount without
 * hiding text or blocking interaction.
 */
export function Reveal({
  children,
  delay = 0,
  duration = 0.35,
  yOffset = 12,
  xOffset = 0,
  width = 'w-full',
  className = '',
}: RevealProps) {
  const [mounted, setMounted] = React.useState(false);
  const prefersReduced = useReducedMotion();

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const shouldReduceMotion = mounted ? Boolean(prefersReduced) : true;

  return (
    <motion.div
      initial={false}
      whileInView={
        shouldReduceMotion
          ? undefined
          : {
              y: 0,
              x: 0,
            }
      }
      viewport={{ once: true, amount: 0.01 }}
      transition={{
        duration: shouldReduceMotion ? 0 : duration,
        delay: shouldReduceMotion ? 0 : Math.min(delay, 0.2),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`${width} ${className}`.trim()}
      style={{ opacity: 1, transform: `translate3d(0, 0, 0)`, willChange: shouldReduceMotion ? 'auto' : 'transform' }}
      data-y-offset={yOffset}
      data-x-offset={xOffset}
    >
      {children}
    </motion.div>
  );
}
