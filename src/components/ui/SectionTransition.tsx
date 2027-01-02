import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface SectionTransitionProps {
  /** Subtle accent color for the scroll-linked transition beam */
  accent?: 'crimson' | 'silver' | 'gradient';
}

/**
 * Connected architectural hairline divider with opposing scroll-linked signal beams
 * and a centered crimson calibration node as visitors cross section boundaries.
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
  const leftX = useTransform(scrollYProgress, [0, 1], ['-110%', '30%']);
  const rightX = useTransform(scrollYProgress, [0, 1], ['110%', '-30%']);
  const nodeScale = useTransform(scrollYProgress, [0.2, 0.5, 0.8], [0.5, 1.35, 0.5]);

  const beamStyle =
    accent === 'crimson'
      ? 'linear-gradient(90deg, rgba(200,16,46,0) 0%, rgba(200,16,46,0.9) 50%, rgba(200,16,46,0) 100%)'
      : accent === 'silver'
        ? 'linear-gradient(90deg, rgba(200,200,200,0) 0%, rgba(200,200,200,0.65) 50%, rgba(200,200,200,0) 100%)'
        : 'linear-gradient(90deg, rgba(88,0,22,0) 0%, rgba(200,16,46,0.85) 35%, rgba(255,48,48,0.85) 54%, rgba(238,238,238,0.7) 75%, rgba(238,238,238,0) 100%)';

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative z-10 mx-auto flex h-6 max-w-6xl items-center justify-center px-4 sm:px-8"
    >
      <div className="relative h-px w-full overflow-hidden bg-[#C8C8C8]/[0.09]">
        {!prefersReduced ? (
          <>
            <motion.div
              style={{ x: leftX, background: beamStyle }}
              className="absolute inset-y-0 left-0 w-1/2"
            />
            <motion.div
              style={{ x: rightX, background: beamStyle }}
              className="absolute inset-y-0 right-0 w-1/2 opacity-60"
            />
          </>
        ) : null}
      </div>
      <motion.span
        style={prefersReduced ? undefined : { scale: nodeScale }}
        className="absolute h-1.5 w-1.5 rotate-45 border border-[#FF3030]/80 bg-[#050505]"
      />
    </div>
  );
};
