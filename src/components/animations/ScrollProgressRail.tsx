import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { SITE_CONFIG } from '../../config/site';
import { useActiveSection } from '../../hooks/useActiveSection';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

const SECTION_IDS = SITE_CONFIG.navItems.map((item) => item.id);

/**
 * Slim scroll progress bar at the very top of the viewport + discreet chapter indicator
 * on wide desktop displays so visitors feel the continuous scroll-driven journey.
 */
export const ScrollProgressRail: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });
  const activeId = useActiveSection(SECTION_IDS);
  const prefersReduced = usePrefersReducedMotion();

  return (
    <>
      {/* Top gradient progress hairline */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] bg-[#C8C8C8]/[0.06]"
        aria-hidden="true"
      >
        <motion.div
          className="h-full origin-left signature-accent-line"
          style={{ scaleX: prefersReduced ? scrollYProgress : scaleX }}
        />
      </div>

      {/* Discreet right-edge section story indicator (xl+ desktops only) */}
      <aside
        aria-label="Page section progress"
        className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
      >
        {SITE_CONFIG.navItems.map((item, idx) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              aria-label={`Jump to ${item.label}`}
              aria-current={isActive ? 'true' : undefined}
              className="group flex items-center gap-2.5"
            >
              <span
                className={`text-[10px] uppercase tracking-[0.2em] font-mono-tech transition-all duration-200 ${
                  isActive
                    ? 'translate-x-0 text-[#EEEEEE] opacity-100'
                    : 'translate-x-1 text-[#8A8A8A] opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                }`}
              >
                0{idx + 1} · {item.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-200 ${
                  isActive
                    ? 'h-5 w-[3px] bg-[#C8102E] shadow-[0_0_12px_rgba(200,16,46,0.65)]'
                    : 'h-2 w-[3px] bg-[#C8C8C8]/25 group-hover:bg-[#FF3030]/80'
                }`}
              />
            </a>
          );
        })}
      </aside>
    </>
  );
};
