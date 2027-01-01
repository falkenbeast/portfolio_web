import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface SectionTransitionProps {
  /** Subtle accent color for the scroll-linked transition beam */
  accent?: 'cyan' | 'magenta' | 'gradient';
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
    accent === 'cyan'
      ? 'linear-gradient(90deg, rgba(0,217,255,0) 0%, rgba(0,217,255,0.8) 50%, rgba(0,217,255,0) 100%)'
      : accent === 'magenta'
        ? 'linear-gradient(90deg, rgba(255,43,114,0) 0%, rgba(255,43,114,0.8) 50%, rgba(255,43,114,0) 100%)'
        : 'linear-gradient(90deg, rgba(0,217,255,0) 0%, rgba(0,217,255,0.8) 28%, rgba(245,247,255,0.85) 50%, rgba(255,43,114,0.8) 72%, rgba(255,43,114,0) 100%)';

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative z-10 mx-auto h-px max-w-6xl overflow-hidden bg-[#F5F7FF]/[0.07]"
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
