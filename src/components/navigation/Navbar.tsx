import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { useActiveSection } from '../../hooks/useActiveSection';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

const SECTION_IDS = SITE_CONFIG.navItems.map((item) => item.id);

export const Navbar: React.FC = () => {
  const activeId = useActiveSection(SECTION_IDS);
  const prefersReduced = usePrefersReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const navProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'px-3 pt-3 sm:px-6' : 'px-4 pt-4 sm:px-8 sm:pt-5'
      }`}
    >
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <nav
        aria-label="Primary navigation"
        className={`relative mx-auto flex max-w-6xl items-center justify-between overflow-hidden rounded-2xl px-4 py-2.5 transition-all duration-300 sm:px-5 ${
          scrolled
            ? 'glass-surface-strong border-[#C8C8C8]/14 shadow-[0_18px_48px_-20px_rgba(0,0,0,0.92)]'
            : 'border border-transparent bg-transparent'
        }`}
      >
        {scrolled ? (
          <motion.span
            style={{ scaleX: prefersReduced ? scrollYProgress : navProgress }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left signature-accent-line opacity-85"
            aria-hidden="true"
          />
        ) : null}
        {/* Minimal brand monogram */}
        <a
          href="#home"
          className="group inline-flex items-center gap-3 rounded-lg py-1 pr-2 text-[#EEEEEE] transition-opacity hover:opacity-90"
          aria-label={`${SITE_CONFIG.name} — Back to top`}
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#C8C8C8]/16 bg-[#090909] text-xs font-bold tracking-[0.12em] text-[#EEEEEE] font-mono-tech transition-colors group-hover:border-[#C8102E]/60">
            <span
              className="pointer-events-none absolute inset-x-1.5 bottom-0 h-[2px] rounded-full bg-[#C8102E]"
              aria-hidden="true"
            />
            {SITE_CONFIG.monogram}
          </span>
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="text-sm font-semibold tracking-tight text-[#EEEEEE]">
              {SITE_CONFIG.alias}
            </span>
            <span className="text-[11px] text-[#8A8A8A] font-mono-tech">falkenbeast.in</span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex" role="list">
          {SITE_CONFIG.navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#EEEEEE]'
                      : 'text-[#A8A8A8] hover:text-[#EEEEEE]'
                  }`}
                >
                  {isActive ? (
                    prefersReduced ? (
                      <span
                        className="absolute inset-0 -z-10 rounded-xl border border-[#C8102E]/45 bg-[#C8102E]/12"
                        aria-hidden="true"
                      />
                    ) : (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 -z-10 rounded-xl border border-[#C8102E]/45 bg-gradient-to-r from-[#580016]/55 via-[#C8102E]/18 to-[#171717]/40"
                        aria-hidden="true"
                      />
                    )
                  ) : null}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right subtle status CTA on desktop + mobile menu toggle */}
        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden rounded-xl border border-[#C8102E]/45 bg-[#C8102E]/12 px-4 py-2 text-xs font-semibold tracking-wide text-[#EEEEEE] transition-all duration-200 hover:border-[#FF3030]/75 hover:bg-[#C8102E] md:inline-flex"
          >
            Let&apos;s Talk
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#C8C8C8]/16 bg-[#090909] text-[#EEEEEE] transition-colors hover:border-[#C8102E]/60 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="glass-surface-strong mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl p-3 shadow-2xl md:hidden"
          >
            <ul className="flex flex-col gap-1" role="list">
              {SITE_CONFIG.navItems.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={isActive ? 'true' : undefined}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                        isActive
                          ? 'border border-[#C8102E]/45 bg-[#C8102E]/14 text-[#EEEEEE]'
                          : 'text-[#C8C8C8] hover:bg-[#171717] hover:text-[#EEEEEE]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive ? (
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[#FF3030]"
                          aria-hidden="true"
                        />
                      ) : null}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
};
