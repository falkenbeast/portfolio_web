import React, { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

type CursorMode = 'default' | 'link' | 'button' | 'card';

/**
 * Subtle desktop-only crimson optical reticle that follows the native cursor
 * without hiding it or intercepting pointer events. Stops animating when idle.
 */
export const InteractiveCursor: React.FC = () => {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReduced) return;
    const isFinePointer = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
    if (!isFinePointer) return;

    const ring = ringRef.current;
    const glow = glowRef.current;
    if (!ring || !glow) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let glowX = targetX;
    let glowY = targetY;
    let visible = false;
    let rafId = 0;
    let mode: CursorMode = 'default';

    const applyModeStyles = (nextMode: CursorMode) => {
      if (mode === nextMode) return;
      mode = nextMode;
      ring.dataset.cursorMode = nextMode;
      if (nextMode === 'button') {
        ring.style.width = '44px';
        ring.style.height = '44px';
        ring.style.borderRadius = '12px';
        ring.style.borderColor = 'rgba(255, 48, 48, 0.72)';
        ring.style.backgroundColor = 'rgba(200, 16, 46, 0.08)';
      } else if (nextMode === 'link') {
        ring.style.width = '34px';
        ring.style.height = '34px';
        ring.style.borderRadius = '9999px';
        ring.style.borderColor = 'rgba(200, 16, 46, 0.78)';
        ring.style.backgroundColor = 'rgba(200, 16, 46, 0.05)';
      } else if (nextMode === 'card') {
        ring.style.width = '50px';
        ring.style.height = '50px';
        ring.style.borderRadius = '14px';
        ring.style.borderColor = 'rgba(200, 200, 200, 0.38)';
        ring.style.backgroundColor = 'transparent';
      } else {
        ring.style.width = '24px';
        ring.style.height = '24px';
        ring.style.borderRadius = '9999px';
        ring.style.borderColor = 'rgba(200, 16, 46, 0.42)';
        ring.style.backgroundColor = 'transparent';
      }
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const tick = () => {
      const dx = targetX - currentX;
      const dy = targetY - currentY;
      const gdx = targetX - glowX;
      const gdy = targetY - glowY;

      currentX += dx * 0.22;
      currentY += dy * 0.22;
      glowX += gdx * 0.09;
      glowY += gdy * 0.09;

      ring.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0) translate(-50%, -50%)`;
      glow.style.transform = `translate3d(${glowX.toFixed(1)}px, ${glowY.toFixed(1)}px, 0) translate(-50%, -50%)`;

      if (
        Math.abs(dx) < 0.25 &&
        Math.abs(dy) < 0.25 &&
        Math.abs(gdx) < 0.5 &&
        Math.abs(gdy) < 0.5
      ) {
        stopLoop();
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        visible = true;
        currentX = targetX;
        currentY = targetY;
        glowX = targetX;
        glowY = targetY;
        ring.style.opacity = '1';
        glow.style.opacity = '1';
      }
      startLoop();
    };

    const onPointerOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const explicit = target.closest('[data-cursor]') as HTMLElement | null;
      if (explicit) {
        const val = explicit.dataset.cursor as CursorMode;
        applyModeStyles(val);
        return;
      }
      if (target.closest('button, [role="tab"]')) {
        applyModeStyles('button');
      } else if (target.closest('a')) {
        applyModeStyles('link');
      } else if (target.closest('article')) {
        applyModeStyles('card');
      } else {
        applyModeStyles('default');
      }
    };

    const onPointerLeave = () => {
      visible = false;
      ring.style.opacity = '0';
      glow.style.opacity = '0';
      stopLoop();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerover', onPointerOver, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);

    return () => {
      stopLoop();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerover', onPointerOver);
      document.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [prefersReduced]);

  if (prefersReduced) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] hidden md:block" aria-hidden="true">
      {/* Ambient crimson cursor glow */}
      <div
        ref={glowRef}
        className="pointer-events-none fixed left-0 top-0 h-[280px] w-[280px] rounded-full opacity-0 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(circle, rgba(200, 16, 46, 0.11) 0%, rgba(88, 0, 22, 0.04) 40%, transparent 72%)',
          willChange: 'transform',
        }}
      />
      {/* Precision optical reticle ring */}
      <div
        ref={ringRef}
        data-cursor-mode="default"
        className="pointer-events-none fixed left-0 top-0 h-6 w-6 rounded-full border border-[#C8102E]/42 opacity-0 transition-[width,height,border-radius,border-color,background-color,opacity] duration-200"
        style={{ willChange: 'transform' }}
      />
    </div>
  );
};
