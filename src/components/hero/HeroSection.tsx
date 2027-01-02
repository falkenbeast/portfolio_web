import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowDown, MapPin } from 'lucide-react';
import { SocialIcon } from '../ui/SocialIcon';
import { MagneticButton } from '../animations/MagneticButton';
import { SITE_CONFIG } from '../../config/site';
import { getHeroSocialLinks } from '../../config/social';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = usePrefersReducedMotion();
  const heroSocials = getHeroSocialLinks();

  // Scroll-linked cinematic depth & reticle expansion into About
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -64]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0.12]);
  const reticleScale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const reticleOpacity = useTransform(scrollYProgress, [0, 0.8], [0.55, 0]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);

  // Direct CSS var pointer-reactive volumetric lighting (zero React re-renders)
  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el || prefersReduced || event.pointerType !== 'mouse') return;
    const rect = el.getBoundingClientRect();
    const xPct = ((event.clientX - rect.left) / rect.width) * 100;
    const yPct = ((event.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--hx', `${xPct.toFixed(1)}%`);
    el.style.setProperty('--hy', `${yPct.toFixed(1)}%`);
  };

  const itemMotion = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-label="Introduction"
      onPointerMove={handlePointerMove}
      className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-x-clip px-4 pt-24 pb-20 sm:px-8 sm:pt-28"
      style={{ '--hx': '50%', '--hy': '42%' } as React.CSSProperties}
    >
      {/* Pointer-responsive volumetric crimson key light */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 46% 38% at var(--hx) var(--hy), rgba(200, 16, 46, 0.17) 0%, rgba(88, 0, 22, 0.22) 38%, rgba(5, 5, 5, 0) 74%)',
        }}
      />

      {/* Precision architectural calibration rings & ticks (GPU transform-only) */}
      <motion.div
        style={prefersReduced ? undefined : { scale: reticleScale, opacity: reticleOpacity }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
        aria-hidden="true"
      >
        <div className="relative h-[440px] w-[440px] sm:h-[620px] sm:w-[620px] lg:h-[760px] lg:w-[760px]">
          <svg
            viewBox="0 0 600 600"
            className="slow-orbit h-full w-full text-[#C8C8C8]/[0.09]"
            fill="none"
          >
            <circle cx="300" cy="300" r="286" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 10" />
            <path d="M300 4v18M300 578v18M4 300h18M578 300h18" stroke="#C8102E" strokeOpacity="0.65" strokeWidth="1.2" />
          </svg>
          <svg
            viewBox="0 0 600 600"
            className="slow-orbit-reverse absolute inset-0 h-full w-full text-[#C8102E]/[0.18]"
            fill="none"
          >
            <circle cx="300" cy="300" r="228" stroke="currentColor" strokeWidth="0.9" strokeDasharray="56 260" />
            <circle cx="300" cy="300" r="228" stroke="#EEEEEE" strokeOpacity="0.12" strokeWidth="0.6" strokeDasharray="4 42" />
          </svg>
        </div>
      </motion.div>

      {/* Subtle architectural vignette preserving razor-sharp text contrast */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 58% 48% at 50% 45%, rgba(5, 5, 5, 0.56) 0%, rgba(5, 5, 5, 0.22) 66%, rgba(5, 5, 5, 0) 100%)',
        }}
      />

      {/* Subtle outer corner telemetry ticks (desktop) */}
      <div className="pointer-events-none absolute inset-x-8 top-24 hidden justify-between text-[10px] tracking-[0.22em] text-[#8A8A8A]/70 font-mono-tech lg:flex" aria-hidden="true">
        <span className="inline-flex items-center gap-2">
          <span className="h-1 w-1 rounded-full bg-[#C8102E]" />
          <span>SYS.PORTFOLIO // V2.7</span>
        </span>
        <span>26.8467° N · 80.9462° E</span>
      </div>

      {/* Main identity composition */}
      <motion.div
        style={prefersReduced ? undefined : { y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center"
      >
        {/* Status signal pill with animated sweep */}
        <motion.div
          {...itemMotion(0.05)}
          className="relative mb-8 inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-[#C8C8C8]/16 bg-[#090909]/88 px-4 py-1.5 text-xs font-medium tracking-wide text-[#C8C8C8] backdrop-blur-md"
        >
          <span
            className="signal-sweep pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-[#C8102E]/25 to-transparent"
            aria-hidden="true"
          />
          <span className="status-dot-pulse relative h-2 w-2 rounded-full bg-[#FF3030]" aria-hidden="true" />
          <span className="relative">Open to opportunities</span>
        </motion.div>

        {/* Primary Identity Heading */}
        <motion.h1
          {...itemMotion(0.12)}
          className="text-[2.45rem] font-bold leading-[1.03] tracking-[-0.035em] text-[#EEEEEE] sm:text-5xl md:text-6xl lg:text-[5rem]"
        >
          <span className="block">{SITE_CONFIG.name.toUpperCase()}</span>
          <span className="mt-4 flex items-center justify-center gap-3 text-base font-semibold tracking-[0.34em] sm:gap-5 sm:text-xl md:text-2xl">
            <span
              className="h-px w-8 bg-gradient-to-r from-transparent via-[#C8102E] to-[#FF3030] sm:w-16"
              aria-hidden="true"
            />
            <span className="signature-gradient-text drop-shadow-[0_0_24px_rgba(200,16,46,0.35)]">
              {SITE_CONFIG.alias.toUpperCase()}
            </span>
            <span
              className="h-px w-8 bg-gradient-to-l from-transparent via-[#C8102E] to-[#FF3030] sm:w-16"
              aria-hidden="true"
            />
          </span>
        </motion.h1>

        {/* Role & Studio Identity */}
        <motion.p
          {...itemMotion(0.22)}
          className="mt-6 text-sm font-medium tracking-[0.07em] text-[#EEEEEE] sm:text-lg md:text-[1.22rem]"
        >
          {SITE_CONFIG.heroRole}
        </motion.p>

        {/* Concise engineering introduction */}
        <motion.p
          {...itemMotion(0.28)}
          className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#B2B2B2] sm:text-[17px]"
        >
          {SITE_CONFIG.heroTagline}
        </motion.p>

        {/* Minimal engineering coordinate strip */}
        <motion.div
          {...itemMotion(0.34)}
          className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-full border border-[#C8C8C8]/12 bg-[#090909]/80 px-4 py-2 text-xs text-[#C8C8C8] backdrop-blur-sm sm:text-[13px]"
        >
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[#C8102E]" aria-hidden="true" />
            <span>{SITE_CONFIG.location}</span>
          </span>
          <span className="hidden h-1 w-1 rounded-full bg-[#C8C8C8]/30 sm:inline-block" aria-hidden="true" />
          <span className="text-[#A0A0A0]">{SITE_CONFIG.academicStatus}</span>
        </motion.div>

        {/* Magnetic Primary & Secondary CTAs */}
        <motion.div
          {...itemMotion(0.4)}
          className="mt-10 flex w-full max-w-sm flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row sm:items-center sm:gap-4"
        >
          <MagneticButton className="w-full sm:w-auto">
            <a
              href="#projects"
              data-cursor="button"
              className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#EEEEEE] px-7 py-3.5 text-sm font-semibold text-[#050505] shadow-[0_14px_34px_-14px_rgba(200,16,46,0.8)] transition-colors duration-200 hover:bg-white sm:w-auto"
            >
              <span
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] signature-accent-line"
                aria-hidden="true"
              />
              <span>Explore My Work</span>
              <ArrowDownRight
                className="h-4 w-4 text-[#C8102E] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </MagneticButton>

          <MagneticButton className="w-full sm:w-auto" strength={0.12}>
            <a
              href="#contact"
              data-cursor="button"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#C8C8C8]/22 bg-[#171717]/80 px-7 py-3.5 text-sm font-semibold text-[#EEEEEE] backdrop-blur-md transition-colors duration-200 hover:border-[#C8102E]/75 hover:bg-[#580016]/35 sm:w-auto"
            >
              <span>Get In Touch</span>
            </a>
          </MagneticButton>
        </motion.div>

        {/* Verified social profile links */}
        {heroSocials.length > 0 ? (
          <motion.div
            {...itemMotion(0.46)}
            className="mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
          >
            {heroSocials.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#C8C8C8]/12 bg-[#090909]/82 px-3.5 py-2 text-xs font-medium text-[#C8C8C8] backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-[#C8102E]/60 hover:bg-[#171717] hover:text-[#EEEEEE]"
              >
                <SocialIcon id={link.id} className="h-3.5 w-3.5" />
                <span>{link.label}</span>
              </a>
            ))}
          </motion.div>
        ) : null}
      </motion.div>

      {/* Scroll-driven story cue */}
      <motion.div
        style={prefersReduced ? undefined : { opacity: cueOpacity }}
        className="absolute inset-x-0 bottom-7 z-10 flex justify-center"
      >
        <a
          href="#about"
          aria-label="Scroll to begin story"
          className="group inline-flex flex-col items-center gap-1.5 text-[10.5px] font-medium uppercase tracking-[0.26em] text-[#8A8A8A] font-mono-tech transition-colors hover:text-[#FF3030]"
        >
          <span>Scroll to Explore</span>
          <ArrowDown
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </motion.div>
    </section>
  );
};
