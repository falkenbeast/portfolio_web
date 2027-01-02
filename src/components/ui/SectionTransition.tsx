import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface SectionTransitionProps {
  /** Subtle accent color for the scroll-linked transition beam */
  accent?: 'crimson' | 'silver' | 'gradient';
}

/**
 * Connected hairline divider whose luminous pulse slides laterally as the visitor
 * scrolls across section boundaries.
 */
export const SectionTransition: React.FC<SectionTransitionProps> = ({
  accent = 'gradient',
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const x = useTransform(scrollYProgress, [0, 1], ['-35%', '135%']);

  const beamStyle =
    accent === 'crimson'
      ? 'linear-gradient(90deg, rgba(200,16,46,0) 0%, rgba(200,16,46,0.9) 50%, rgba(200,16,46,0) 100%)'
      : accent === 'silver'
        ? 'linear-gradient(90deg, rgba(200,200,200,0) 0%, rgba(200,200,200,0.65) 50%, rgba(200,200,200,0) 100%)'
        : 'linear-gradient(90deg, rgba(88,0,22,0) 0%, rgba(200,16,46,0.85) 35%, rgba(255,48,48,0.8) 54%, rgba(238,238,238,0.75) 75%, rgba(238,238,238,0) 100%)';

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative z-10 mx-auto h-px max-w-6xl overflow-hidden bg-[#C8C8C8]/[0.09]"
    >
      {!prefersReduced ? (
        <motion.div
          style={{ x, background: beamStyle }}
          className="h-full w-1/3"
        />
      ) : null}
    </div>
  );
};
