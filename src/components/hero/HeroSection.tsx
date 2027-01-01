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
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -56]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0.15]);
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
      {/* Subtle readability shield centered over the scroll-driven wave */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 58% 48% at 50% 42%, rgba(5, 7, 17, 0.66) 0%, rgba(5, 7, 17, 0.26) 62%, rgba(5, 7, 17, 0) 100%)',
        }}
      />

      {/* Main identity composition */}
      <motion.div
        style={prefersReduced ? undefined : { y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center"
      >
        {/* Developer status pill */}
        <motion.div
          {...itemMotion(0.05)}
          className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-[#F5F7FF]/12 bg-[#0A0E1B]/72 px-4 py-1.5 text-xs font-medium text-[#DCE3F5] backdrop-blur-md"
        >
          <span className="h-2 w-2 rounded-full bg-[#00D9FF]" aria-hidden="true" />
          <span>Open to opportunities</span>
        </motion.div>

        {/* Identity Heading */}
        <motion.h1
          {...itemMotion(0.12)}
          className="text-[2.2rem] font-bold leading-[1.05] tracking-[-0.03em] text-[#F5F7FF] sm:text-5xl md:text-6xl lg:text-[4.5rem]"
        >
          <span className="block">{SITE_CONFIG.name.toUpperCase()}</span>
          <span className="mt-2.5 block text-lg font-semibold tracking-[0.18em] sm:text-2xl md:text-[1.7rem]">
            <span className="signature-gradient-text">
              ({SITE_CONFIG.alias.toUpperCase()})
            </span>
          </span>
        </motion.h1>

        {/* Professional title */}
        <motion.p
          {...itemMotion(0.2)}
          className="mt-5 text-base font-medium tracking-[0.04em] text-[#E3E8F8] sm:text-lg md:text-xl"
        >
          {SITE_CONFIG.title}
        </motion.p>

        {/* Concise engineering introduction */}
        <motion.p
          {...itemMotion(0.26)}
          className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#B2BCD6] sm:text-[17px]"
        >
          {SITE_CONFIG.heroTagline}
        </motion.p>

        {/* Minimal engineering coordinate strip */}
        <motion.div
          {...itemMotion(0.32)}
          className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-full border border-[#F5F7FF]/10 bg-[#050711]/55 px-4 py-2 text-xs text-[#A8B2CF] backdrop-blur-sm sm:text-[13px]"
        >
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[#00D9FF]" aria-hidden="true" />
            <span>{SITE_CONFIG.location}</span>
          </span>
          <span className="hidden h-1 w-1 rounded-full bg-[#F5F7FF]/25 sm:inline-block" aria-hidden="true" />
          <span>{SITE_CONFIG.academicStatus}</span>
        </motion.div>

        {/* Primary CTA buttons */}
        <motion.div
          {...itemMotion(0.38)}
          className="mt-9 flex w-full max-w-sm flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row sm:items-center sm:gap-4"
        >
          <a
            href="#projects"
            className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#F5F7FF] px-6 py-3.5 text-sm font-semibold text-[#050711] shadow-[0_0_28px_-12px_rgba(0,217,255,0.55)] transition-transform duration-200 hover:-translate-y-0.5"
          >
            <span
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] signature-accent-line"
              aria-hidden="true"
            />
            <span>Explore My Work</span>
            <ArrowDownRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#F5F7FF]/18 bg-[#0A0E1B]/72 px-6 py-3.5 text-sm font-semibold text-[#F5F7FF] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00D9FF]/45 hover:bg-[#0A0E1B]/90"
          >
            <span>Get In Touch</span>
          </a>
        </motion.div>

        {/* Verified social profile links */}
        {heroSocials.length > 0 ? (
          <motion.div
            {...itemMotion(0.45)}
            className="mt-7 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
          >
            {heroSocials.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#F5F7FF]/10 bg-[#0A0E1B]/60 px-3.5 py-2 text-xs font-medium text-[#B8C1DB] backdrop-blur-sm transition-colors hover:border-[#00D9FF]/35 hover:text-[#F5F7FF]"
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
          className="group inline-flex flex-col items-center gap-1.5 text-[10.5px] font-medium uppercase tracking-[0.22em] text-[#8F9BBF] font-mono-tech transition-colors hover:text-[#00D9FF]"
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
