import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Compass, Cpu, Layers, ShieldAlert, RefreshCw } from 'lucide-react';
import { Reveal } from '../animations/Reveal';
import { SpotlightCard } from '../animations/SpotlightCard';
import { MagneticButton } from '../animations/MagneticButton';
import { FalkenbeastLabsBrand } from './FalkenbeastLabsBrand';
import { STUDIO_ECOSYSTEM } from '../../config/projects';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

const STUDIO_PILLARS = [
  {
    title: 'Practical Software',
    description: 'Solving everyday friction with focused tools that stay calm, clear and genuinely useful.',
    icon: Compass,
  },
  {
    title: 'Engineering-First',
    description: 'Clean architecture, honest handling of incomplete data and performance-aware interfaces.',
    icon: Cpu,
  },
  {
    title: 'Product Experimentation',
    description: 'Exploring web platforms, native Android apps and AI-assisted systems by actually shipping prototypes.',
    icon: Layers,
  },
  {
    title: 'Continuous Improvement',
    description: 'Treating every release as a living system refined through real use and feedback.',
    icon: RefreshCw,
  },
] as const;

const IDENTITY_HIERARCHY = [
  { label: 'Person', value: 'Ayush Srivastava' },
  { label: 'Developer Identity', value: 'Falkenbeast' },
  { label: 'Software Studio', value: 'Falkenbeast Labs' },
  { label: 'Flagship Product', value: 'TrainTrack' },
] as const;

/**
 * Phase 3 dedicated Falkenbeast Labs studio showcase:
 * Official brand presentation, identity hierarchy, engineering philosophy and product ecosystem.
 */
export const FalkenbeastLabsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const logoScale = useTransform(scrollYProgress, [0.05, 0.45], [0.94, 1]);

  const flagshipItem = STUDIO_ECOSYSTEM.find((item) => item.tier === 'flagship');
  const plannedMajor = STUDIO_ECOSYSTEM.find((item) => item.tier === 'planned-major');
  const otherProducts = STUDIO_ECOSYSTEM.filter((item) => item.tier === 'product');

  return (
    <section
      ref={sectionRef}
      id="falkenbeast-labs"
      aria-labelledby="falkenbeast-labs-heading"
      className="relative scroll-mt-24 px-4 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SpotlightCard className="glass-surface-strong corner-ticks relative overflow-hidden rounded-3xl px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-18">
            {/* Signature crimson-to-silver top hairline */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] signature-accent-line opacity-95"
              aria-hidden="true"
            />

            {/* Restrained volumetric burgundy glow */}
            <div
              className="pointer-events-none absolute -left-24 top-1/4 h-72 w-72 rounded-full opacity-38 blur-3xl"
              style={{ background: '#580016' }}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -right-24 bottom-1/4 h-72 w-72 rounded-full opacity-22 blur-3xl"
              style={{ background: '#C8102E' }}
              aria-hidden="true"
            />

            <div className="relative z-10 flex flex-col items-center text-center">
              <p
                id="falkenbeast-labs-heading"
                className="mb-8 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.26em] text-[#C8C8C8] font-mono-tech"
              >
                <span className="h-[2px] w-7 rounded-full signature-accent-line" aria-hidden="true" />
                <span>Studio Identity · Falkenbeast Labs</span>
                <span className="h-[2px] w-7 rounded-full signature-accent-line" aria-hidden="true" />
              </p>

              {/* Official full logo pedestal */}
              <motion.div
                style={prefersReduced ? undefined : { scale: logoScale }}
                className="relative w-full max-w-[680px] overflow-hidden rounded-2xl border border-[#C8C8C8]/12 bg-[#050505]/85 px-5 py-7 sm:px-10 sm:py-9"
              >
                <span
                  className="signal-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#C8102E]/10 to-transparent"
                  aria-hidden="true"
                />
                <FalkenbeastLabsBrand variant="showcase" className="relative z-10 mx-auto" />
              </motion.div>

              <p className="mt-8 max-w-2xl text-sm leading-relaxed text-[#B8B8B8] sm:text-[16px]">
                Falkenbeast Labs is an independent software studio focused on turning real-world
                ideas into dependable digital products. Rather than building disposable demos, the
                studio treats each release as an evolving piece of engineering across web platforms,
                Android applications and AI-assisted tooling.
              </p>

              {/* Clear 4-tier Identity Hierarchy */}
              <div className="mt-8 grid w-full grid-cols-2 gap-3 rounded-2xl border border-[#C8C8C8]/10 bg-[#070707]/85 p-4 text-left sm:grid-cols-4 sm:p-5">
                {IDENTITY_HIERARCHY.map((row) => (
                  <div key={row.label} className="flex flex-col gap-1 px-1">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#8A8A8A] font-mono-tech">
                      {row.label}
                    </span>
                    <span className="text-sm font-semibold text-[#EEEEEE]">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Studio Philosophy Grid */}
            <div className="relative z-10 mt-10 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              {STUDIO_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-xl border border-[#C8C8C8]/10 bg-[#080808]/90 p-5 text-left transition-colors hover:border-[#C8102E]/45"
                  >
                    <span className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#C8102E]/30 bg-[#580016]/30 text-[#FF3030]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="text-sm font-semibold text-[#EEEEEE]">{pillar.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#9A9A9A]">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Product Ecosystem */}
            <div className="relative z-10 mt-12 border-t border-[#C8C8C8]/10 pt-10">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#FF3030] font-mono-tech">
                    Product Ecosystem
                  </p>
                  <h3 className="mt-1.5 text-2xl font-semibold text-[#EEEEEE]">
                    Software built and planned under Falkenbeast Labs.
                  </h3>
                </div>
                <span className="text-xs font-mono-tech text-[#8A8A8A]">
                  ecosystem://falkenbeast-labs
                </span>
              </div>

              {/* Major Projects */}
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {flagshipItem ? (
                  <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#C8102E]/40 bg-[#0A0A0A] p-6">
                    <div
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] signature-accent-line"
                      aria-hidden="true"
                    />
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C8102E]/45 bg-[#580016]/55 px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#EEEEEE] font-mono-tech">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#FF3030]" aria-hidden="true" />
                          {flagshipItem.status}
                        </span>
                        <span className="text-[11px] font-mono-tech text-[#8A8A8A]">
                          {flagshipItem.category}
                        </span>
                      </div>
                      <h4 className="mt-4 text-2xl font-bold text-[#EEEEEE]">{flagshipItem.name}</h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#B2B2B2]">
                        {flagshipItem.summary}
                      </p>
                    </div>
                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      {flagshipItem.url ? (
                        <a
                          href={flagshipItem.url}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#EEEEEE] px-4 py-2 text-xs font-semibold text-[#050505] transition-colors hover:bg-white"
                        >
                          <span>Open TrainTrack</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#C8102E]" aria-hidden="true" />
                        </a>
                      ) : null}
                      {flagshipItem.repoUrl ? (
                        <a
                          href={flagshipItem.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#C8C8C8]/18 bg-[#171717] px-3.5 py-2 text-xs font-medium text-[#EEEEEE] transition-colors hover:border-[#C8102E]/55"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                ) : null}

                {plannedMajor ? (
                  <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-dashed border-[#C8C8C8]/22 bg-[#070707] p-6">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C8C8C8]/24 bg-[#171717] px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#C8C8C8] font-mono-tech">
                          <ShieldAlert className="h-3 w-3 text-[#C8102E]" aria-hidden="true" />
                          {plannedMajor.status}
                        </span>
                        <span className="text-[11px] font-mono-tech text-[#8A8A8A]">
                          {plannedMajor.category}
                        </span>
                      </div>
                      <h4 className="mt-4 text-2xl font-bold text-[#EEEEEE]">{plannedMajor.name}</h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#A0A0A0]">
                        {plannedMajor.summary}
                      </p>
                    </div>
                    <p className="mt-5 text-[11px] font-mono-tech uppercase tracking-[0.16em] text-[#8A8A8A]">
                      Status: Concept &amp; Roadmap — Not yet released
                    </p>
                  </div>
                ) : null}
              </div>

              {/* Other Studio Projects */}
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {otherProducts.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-start justify-between gap-4 rounded-xl border border-[#C8C8C8]/10 bg-[#080808]/90 p-4 transition-colors hover:border-[#C8102E]/40"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="text-base font-semibold text-[#EEEEEE]">{product.name}</h4>
                        <span className="rounded border border-[#C8C8C8]/12 bg-[#171717] px-2 py-0.5 text-[10px] font-mono-tech text-[#C8C8C8]">
                          {product.status}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#9A9A9A]">
                        {product.summary}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex justify-center">
                <MagneticButton>
                  <a
                    href="#projects"
                    data-cursor="button"
                    className="group inline-flex items-center gap-2 rounded-xl border border-[#C8102E]/45 bg-[#171717]/85 px-6 py-2.5 text-xs font-semibold text-[#EEEEEE] transition-colors hover:border-[#FF3030]/75 hover:bg-[#C8102E] sm:text-sm"
                  >
                    <span>Explore Full Project Showcase</span>
                    <ArrowDownRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </MagneticButton>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
};
