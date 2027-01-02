import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowDown, MapPin } from 'lucide-react';
import { SocialIcon } from '../ui/SocialIcon';
import { SITE_CONFIG } from '../../config/site';
import { getHeroSocialLinks } from '../../config/social';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = usePrefersReducedMotion();
  const heroSocials = getHeroSocialLinks();

  // Gentle scroll-linked lift & fade as visitor moves from Hero into About
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -52]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0.14]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);

  const itemMotion = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-x-clip px-4 pt-24 pb-20 sm:px-8 sm:pt-28"
    >
      {/* Architectural crimson key light from behind the identity composition */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 52% 42% at 50% 42%, rgba(88, 0, 22, 0.36) 0%, rgba(9, 9, 9, 0.34) 52%, rgba(5, 5, 5, 0) 100%)',
        }}
      />

      {/* Precision readability vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 58% 48% at 50% 45%, rgba(5, 5, 5, 0.52) 0%, rgba(5, 5, 5, 0.18) 65%, rgba(5, 5, 5, 0) 100%)',
        }}
      />

      {/* Main identity composition */}
      <motion.div
        style={prefersReduced ? undefined : { y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center"
      >
        {/* Subtle developer status badge */}
        <motion.div
          {...itemMotion(0.05)}
          className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-[#C8C8C8]/14 bg-[#090909]/85 px-4 py-1.5 text-xs font-medium tracking-wide text-[#C8C8C8] backdrop-blur-md"
        >
          <span className="status-dot-pulse h-2 w-2 rounded-full bg-[#FF3030]" aria-hidden="true" />
          <span>Open to opportunities</span>
        </motion.div>

        {/* Primary Identity Heading */}
        <motion.h1
          {...itemMotion(0.12)}
          className="text-[2.35rem] font-bold leading-[1.04] tracking-[-0.035em] text-[#EEEEEE] sm:text-5xl md:text-6xl lg:text-[4.8rem]"
        >
          <span className="block">{SITE_CONFIG.name.toUpperCase()}</span>
          <span className="mt-3 flex items-center justify-center gap-3 text-base font-semibold tracking-[0.28em] sm:mt-4 sm:gap-4 sm:text-xl md:text-2xl">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#C8102E] sm:w-14" aria-hidden="true" />
            <span className="signature-gradient-text">
              {SITE_CONFIG.alias.toUpperCase()}
            </span>
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#C8102E] sm:w-14" aria-hidden="true" />
          </span>
        </motion.h1>

        {/* Role & Studio Identity */}
        <motion.p
          {...itemMotion(0.2)}
          className="mt-6 text-sm font-medium tracking-[0.06em] text-[#EEEEEE] sm:text-lg md:text-[1.2rem]"
        >
          {SITE_CONFIG.heroRole}
        </motion.p>

        {/* Concise engineering introduction */}
        <motion.p
          {...itemMotion(0.26)}
          className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#B2B2B2] sm:text-[17px]"
        >
          {SITE_CONFIG.heroTagline}
        </motion.p>

        {/* Minimal engineering coordinate strip */}
        <motion.div
          {...itemMotion(0.32)}
          className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-full border border-[#C8C8C8]/12 bg-[#090909]/78 px-4 py-2 text-xs text-[#C8C8C8] backdrop-blur-sm sm:text-[13px]"
        >
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[#C8102E]" aria-hidden="true" />
            <span>{SITE_CONFIG.location}</span>
          </span>
          <span className="hidden h-1 w-1 rounded-full bg-[#C8C8C8]/30 sm:inline-block" aria-hidden="true" />
          <span className="text-[#A0A0A0]">{SITE_CONFIG.academicStatus}</span>
        </motion.div>

        {/* Primary & Secondary CTAs */}
        <motion.div
          {...itemMotion(0.38)}
          className="mt-10 flex w-full max-w-sm flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row sm:items-center sm:gap-4"
        >
          <a
            href="#projects"
            className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#EEEEEE] px-7 py-3.5 text-sm font-semibold text-[#050505] shadow-[0_12px_32px_-16px_rgba(200,16,46,0.75)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white"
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

          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#C8C8C8]/20 bg-[#171717]/75 px-7 py-3.5 text-sm font-semibold text-[#EEEEEE] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C8102E]/70 hover:bg-[#580016]/30"
          >
            <span>Get In Touch</span>
          </a>
        </motion.div>

        {/* Verified social profile links */}
        {heroSocials.length > 0 ? (
          <motion.div
            {...itemMotion(0.45)}
            className="mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
          >
            {heroSocials.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#C8C8C8]/12 bg-[#090909]/80 px-3.5 py-2 text-xs font-medium text-[#C8C8C8] backdrop-blur-sm transition-all hover:border-[#C8102E]/55 hover:bg-[#171717] hover:text-[#EEEEEE]"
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
          className="group inline-flex flex-col items-center gap-1.5 text-[10.5px] font-medium uppercase tracking-[0.24em] text-[#8A8A8A] font-mono-tech transition-colors hover:text-[#FF3030]"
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
