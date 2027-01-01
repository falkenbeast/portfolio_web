import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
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
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 sm:px-5 ${
          scrolled
            ? 'glass-surface-strong shadow-[0_14px_40px_-16px_rgba(0,0,0,0.8)]'
            : 'border border-transparent bg-transparent'
        }`}
      >
        {/* Minimal brand monogram */}
        <a
          href="#home"
          className="group inline-flex items-center gap-2.5 rounded-lg py-1 pr-2 text-[#F5F7FF] transition-opacity hover:opacity-90"
          aria-label={`${SITE_CONFIG.name} — Back to top`}
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#F5F7FF]/14 bg-[#0A0E1B]/90 text-xs font-bold tracking-wider text-[#F5F7FF] font-mono-tech">
            <span
              className="pointer-events-none absolute inset-x-1.5 bottom-0 h-[1.5px] rounded-full signature-accent-line opacity-85"
              aria-hidden="true"
            />
            {SITE_CONFIG.monogram}
          </span>
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="text-sm font-semibold tracking-tight text-[#F5F7FF]">
              {SITE_CONFIG.alias}
            </span>
            <span className="text-[11px] text-[#7682A4] font-mono-tech">falkenbeast.in</span>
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
                      ? 'text-[#F5F7FF]'
                      : 'text-[#A8B2CF] hover:text-[#F5F7FF]'
                  }`}
                >
                  {isActive ? (
                    prefersReduced ? (
                      <span
                        className="absolute inset-0 -z-10 rounded-xl border border-[#00D9FF]/30 bg-[#00D9FF]/10"
                        aria-hidden="true"
                      />
                    ) : (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 -z-10 rounded-xl border border-[#00D9FF]/28 bg-gradient-to-r from-[#00D9FF]/12 via-[#168BFF]/10 to-[#FF2B72]/10"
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
            className="hidden rounded-xl border border-[#F5F7FF]/12 bg-[#F5F7FF]/[0.04] px-3.5 py-2 text-xs font-medium text-[#F5F7FF] transition-colors hover:border-[#00D9FF]/40 hover:bg-[#00D9FF]/10 md:inline-flex"
          >
            Let&apos;s Talk
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#F5F7FF]/12 bg-[#0A0E1B]/85 text-[#F5F7FF] transition-colors hover:border-[#00D9FF]/40 md:hidden"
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
                          ? 'border border-[#00D9FF]/28 bg-[#00D9FF]/10 text-[#F5F7FF]'
                          : 'text-[#A8B2CF] hover:bg-[#F5F7FF]/[0.04] hover:text-[#F5F7FF]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive ? (
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[#00D9FF]"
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
