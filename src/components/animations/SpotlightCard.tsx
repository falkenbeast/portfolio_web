import React, { useRef } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  /** Enables subtle desktop-only 3D perspective tilt on hover. */
  tilt?: boolean;
  /** Max tilt angle in degrees. */
  maxTilt?: number;
}

/**
 * Architectural Obsidian card surface with cursor-reactive crimson spotlight sheen
 * and optional GPU-composited micro perspective tilt. Updates CSS vars directly
 * on the DOM node so pointer movement triggers zero React re-renders.
 */
export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  tilt = false,
  maxTilt = 3.2,
  onPointerMove,
  onPointerLeave,
  ...rest
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReduced = usePrefersReducedMotion();

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (el && !prefersReduced && event.pointerType === 'mouse') {
      const rect = el.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      el.style.setProperty('--mx', `${x.toFixed(1)}px`);
      el.style.setProperty('--my', `${y.toFixed(1)}px`);
      el.style.setProperty('--spot-opacity', '1');

      if (tilt && rect.width > 0 && rect.height > 0) {
        const px = x / rect.width - 0.5;
        const py = y / rect.height - 0.5;
        el.style.transform = `perspective(1000px) rotateX(${(-py * maxTilt).toFixed(2)}deg) rotateY(${(px * maxTilt).toFixed(2)}deg) translate3d(0, -2px, 0)`;
      }
    }
    onPointerMove?.(event);
  };

  const handleLeave = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (el) {
      el.style.setProperty('--spot-opacity', '0');
      if (tilt) {
        el.style.transform = '';
      }
    }
    onPointerLeave?.(event);
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`spotlight-surface transition-transform duration-200 ease-out ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
};
