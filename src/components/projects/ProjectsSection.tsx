import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronDown,
  Info,
  AlertCircle,
  Sparkles,
  Smartphone,
  Cpu,
  BarChart3,
  Code2,
  Github,
} from 'lucide-react';
import { Reveal } from '../animations/Reveal';
import { SpotlightCard } from '../animations/SpotlightCard';
import { MagneticButton } from '../animations/MagneticButton';
import { SectionHeading } from '../ui/SectionHeading';
import { TrainTrackLogo } from '../brand/TrainTrackLogo';
import { FalkenbeastLabsBrand } from '../brand/FalkenbeastLabsBrand';
import {
  FEATURED_PROJECTS,
  MORE_EXPERIMENTS,
  type ProjectItem,
} from '../../config/projects';
import { ProjectDetailModal } from './ProjectDetailModal';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

function accentClasses(accent: ProjectItem['accent']) {
  switch (accent) {
    case 'magenta':
      return {
        dot: 'bg-[#FF3030]',
        line: 'from-[#FF3030]/80 via-[#C8102E]/30 to-transparent',
        hover: 'hover:border-[#FF3030]/42',
        pill: 'text-[#FF6B6B]',
        iconBg: 'border-[#FF3030]/30 bg-[#580016]/35 text-[#FF6B6B]',
      };
    case 'blue':
      return {
        dot: 'bg-[#C8C8C8]',
        line: 'from-[#C8C8C8]/75 via-[#C8C8C8]/20 to-transparent',
        hover: 'hover:border-[#C8C8C8]/34',
        pill: 'text-[#C8C8C8]',
        iconBg: 'border-[#C8C8C8]/22 bg-[#171717] text-[#EEEEEE]',
      };
    default:
      return {
        dot: 'bg-[#C8102E]',
        line: 'from-[#C8102E]/90 via-[#580016]/45 to-transparent',
        hover: 'hover:border-[#C8102E]/50',
        pill: 'text-[#FF5A6E]',
        iconBg: 'border-[#C8102E]/35 bg-[#580016]/40 text-[#FF5A6E]',
      };
  }
}

function ProjectEmblem({ id }: { id: string }) {
  switch (id) {
    case 'trakacc':
      return <Smartphone className="h-5 w-5" aria-hidden="true" />;
    case 'cervical-cancer-detection':
      return <Cpu className="h-5 w-5" aria-hidden="true" />;
    case 'autoq':
      return <BarChart3 className="h-5 w-5" aria-hidden="true" />;
    default:
      return <Code2 className="h-5 w-5" aria-hidden="true" />;
  }
}

export const ProjectsSection: React.FC = () => {
  const [showMoreExperiments, setShowMoreExperiments] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const prefersReduced = usePrefersReducedMotion();

  const mainProject = FEATURED_PROJECTS.find((project) => project.isMain);
  const secondaryFeatured = FEATURED_PROJECTS.filter((project) => !project.isMain);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative scroll-mt-24 px-4 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div id="projects-heading">
            <SectionHeading
              eyebrow="04 · Selected Work"
              title="Projects built from ideas into real systems."
              accent="crimson"
              description="Featured software across geospatial web platforms, native Android apps, computer vision and AI-assisted tooling. Selected releases live under Falkenbeast Labs."
            />
          </div>
        </Reveal>

        {/* Flagship Main Project: TrainTrack */}
        {mainProject ? (
          <Reveal className="mt-12" delay={0.08}>
            <SpotlightCard tilt maxTilt={1.8} className="rounded-3xl">
              <article
                data-cursor="card"
                className="glass-surface-strong corner-ticks group relative overflow-hidden rounded-3xl border-[#C8102E]/32 p-6 transition-all duration-300 hover:border-[#C8102E]/62 sm:p-8 lg:p-10"
              >
              {/* Signature crimson-to-silver top hairline */}
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] signature-accent-line opacity-95"
                aria-hidden="true"
              />

              {/* Restrained burgundy atmospheric wash */}
              <div
                className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-25 blur-3xl"
                style={{ background: '#580016' }}
                aria-hidden="true"
              />

              <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
                <div className="lg:col-span-7">
                  {/* Status + Falkenbeast Labs affiliation */}
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C8102E]/45 bg-[#580016]/55 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#EEEEEE] font-mono-tech">
                      <Sparkles className="h-3 w-3 text-[#FF3030]" aria-hidden="true" />
                      {mainProject.status}
                    </span>
                    {mainProject.organization ? <FalkenbeastLabsBrand variant="inline" /> : null}
                  </div>

                  {/* Title row with compact TrainTrack railway emblem */}
                  <div className="mt-6 flex items-center gap-4">
                    <TrainTrackLogo
                      variant="emblem"
                      className="h-12 w-12 border border-[#C8C8C8]/18 bg-[#050505]"
                    />
                    <div>
                      <h3 className="text-3xl font-bold tracking-tight text-[#EEEEEE] sm:text-4xl lg:text-[2.65rem]">
                        {mainProject.name}
                      </h3>
                      {mainProject.tagline ? (
                        <p className="mt-1 text-sm font-medium text-[#C8C8C8] sm:text-base">
                          {mainProject.tagline}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[#B8B8B8]">
                    {mainProject.description}
                  </p>

                  {/* Highlights */}
                  <ul
                    className="mt-6 grid gap-x-5 gap-y-2.5 text-sm text-[#DEDEDE] sm:grid-cols-2"
                    role="list"
                  >
                    {mainProject.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-center gap-2.5">
                        <span
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C8102E]"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech stack */}
                  <ul
                    className="mt-6 flex flex-wrap gap-2"
                    role="list"
                    aria-label="TrainTrack technologies"
                  >
                    {mainProject.techStack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-lg border border-[#C8C8C8]/12 bg-[#070707] px-2.5 py-1 text-xs font-medium text-[#C8C8C8]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  {/* Action buttons */}
                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    {mainProject.primaryLink?.url ? (
                      <MagneticButton>
                        <a
                          href={mainProject.primaryLink.url}
                          data-cursor="button"
                          className="group/btn relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-[#EEEEEE] px-6 py-3 text-sm font-semibold text-[#050505] shadow-[0_12px_28px_-14px_rgba(200,16,46,0.8)] transition-colors duration-200 hover:bg-white"
                        >
                          <span
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] signature-accent-line"
                            aria-hidden="true"
                          />
                          <span>{mainProject.primaryLink.label}</span>
                          <ArrowUpRight
                            className="h-4 w-4 text-[#C8102E] transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </a>
                      </MagneticButton>
                    ) : null}

                    {mainProject.repoUrl ? (
                      <a
                        href={mainProject.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-[#C8C8C8]/20 bg-[#171717] px-4 py-3 text-sm font-medium text-[#EEEEEE] transition-colors hover:border-[#C8102E]/60 hover:bg-[#580016]/35"
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                        <span>Source Code</span>
                      </a>
                    ) : null}

                    <button
                      type="button"
                      onClick={() => setSelectedProject(mainProject)}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#C8C8C8]/14 bg-[#090909] px-4 py-3 text-sm font-medium text-[#C8C8C8] transition-colors hover:border-[#C8102E]/45 hover:text-[#EEEEEE]"
                    >
                      <Info className="h-4 w-4 text-[#C8102E]" aria-hidden="true" />
                      <span>Project Overview</span>
                    </button>
                  </div>
                </div>

                {/* Official TrainTrack showcase panel */}
                <div className="lg:col-span-5">
                  <div className="relative overflow-hidden rounded-2xl border border-[#C8C8C8]/14 bg-[#050505]">
                    <div className="flex items-center justify-between border-b border-[#C8C8C8]/10 bg-[#0D0D0D] px-4 py-2.5 text-[11px] font-mono-tech text-[#8A8A8A]">
                      <span>{mainProject.categoryLabel}</span>
                      <span className="inline-flex items-center gap-1.5 text-[#C8C8C8]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#FF3030]" aria-hidden="true" />
                        <span>Live</span>
                      </span>
                    </div>

                    <div className="relative flex items-center justify-center p-6 sm:p-8">
                      <div
                        className="pointer-events-none absolute inset-0 opacity-60"
                        aria-hidden="true"
                        style={{
                          background:
                            'radial-gradient(circle at 50% 48%, rgba(88, 0, 22, 0.32) 0%, rgba(5, 5, 5, 0) 70%)',
                        }}
                      />
                      <div className="relative z-10 w-full max-w-[300px] sm:max-w-[340px]">
                        <TrainTrackLogo variant="full" />
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#C8C8C8]/10 bg-[#0A0A0A] px-4 py-2.5 text-[11px] font-mono-tech text-[#8A8A8A]">
                      <span>falkenbeast.in/traintrack/</span>
                      <span>by Falkenbeast Labs</span>
                    </div>
                  </div>
                </div>
              </div>
              </article>
            </SpotlightCard>
          </Reveal>
        ) : null}

        {/* Remaining Featured Projects */}
        {secondaryFeatured.length > 0 ? (
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {secondaryFeatured.map((project, index) => {
              const accent = accentClasses(project.accent);
              return (
                <Reveal key={project.id} delay={0.06 * (index + 1)}>
                  <SpotlightCard tilt maxTilt={3} className="h-full rounded-2xl">
                    <article
                      data-cursor="card"
                      className={`glass-surface-strong group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-6 transition-all duration-200 sm:p-7 ${accent.hover}`}
                    >
                    <div
                      className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${accent.line}`}
                      aria-hidden="true"
                    />

                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#8A8A8A] font-mono-tech">
                          {project.categoryLabel}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[11px] text-[#A8A8A8]">
                          <span className={`h-1.5 w-1.5 rounded-full ${accent.dot}`} aria-hidden="true" />
                          <span>{project.status}</span>
                        </span>
                      </div>

                      <div className="mt-5 flex items-start justify-between gap-4">
                        <div className="flex items-start gap-3.5">
                          <span
                            className={`mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${accent.iconBg}`}
                          >
                            <ProjectEmblem id={project.id} />
                          </span>
                          <div>
                            <h3 className="text-2xl font-bold tracking-tight text-[#EEEEEE]">
                              {project.name}
                            </h3>
                            {project.subtitle ? (
                              <p className={`mt-0.5 text-sm font-medium ${accent.pill}`}>
                                {project.subtitle}
                              </p>
                            ) : null}
                          </div>
                        </div>

                        {project.organization ? (
                          <FalkenbeastLabsBrand variant="inline" className="shrink-0" />
                        ) : null}
                      </div>

                      <p className="mt-4 text-[14.5px] leading-relaxed text-[#B2B2B2]">
                        {project.description}
                      </p>

                      {project.disclaimer ? (
                        <p className="mt-3 flex items-start gap-2 rounded-lg border border-[#C8102E]/30 bg-[#580016]/25 px-3 py-2 text-xs leading-relaxed text-[#E2BFC5]">
                          <AlertCircle
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF3030]"
                            aria-hidden="true"
                          />
                          <span>{project.disclaimer}</span>
                        </p>
                      ) : null}

                      <ul className="mt-4 space-y-1.5 text-xs text-[#A8A8A8]" role="list">
                        {project.highlights.slice(0, 3).map((item) => (
                          <li key={item} className="flex items-center gap-2">
                            <span className={`h-1 w-1 rounded-full ${accent.dot}`} aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 border-t border-[#C8C8C8]/10 pt-5">
                      <ul
                        className="flex flex-wrap gap-1.5"
                        role="list"
                        aria-label={`${project.name} technologies`}
                      >
                        {project.techStack.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-md border border-[#C8C8C8]/10 bg-[#070707] px-2.5 py-1 text-[11.5px] text-[#C8C8C8]"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#C8C8C8]/16 bg-[#171717] px-3.5 py-2 text-xs font-medium text-[#EEEEEE] transition-colors hover:border-[#C8102E]/55 hover:bg-[#580016]/35"
                        >
                          <span>View Details</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>

                        {project.primaryLink?.url ? (
                          <a
                            href={project.primaryLink.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FF5A6E] hover:text-[#EEEEEE] hover:underline"
                          >
                            <span>{project.primaryLink.label}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ) : null}

                        {project.repoUrl ? (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C8C8C8] hover:text-[#EEEEEE]"
                          >
                            <Github className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Source Code</span>
                          </a>
                        ) : null}
                      </div>
                    </div>
                    </article>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        ) : null}

        {/* Expandable More Experiments */}
        <Reveal className="mt-10" delay={0.1}>
          <div className="glass-surface-strong overflow-hidden rounded-2xl">
            <button
              type="button"
              onClick={() => setShowMoreExperiments((prev) => !prev)}
              aria-expanded={showMoreExperiments}
              aria-controls="more-experiments-panel"
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#171717]/60 sm:px-8"
            >
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8A8A8A] font-mono-tech">
                  Other Projects &amp; Sandbox
                </p>
                <h3 className="mt-1 text-lg font-semibold text-[#EEEEEE] sm:text-xl">
                  More Experiments ({MORE_EXPERIMENTS.length})
                </h3>
              </div>

              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C8C8C8]/14 bg-[#070707] text-[#EEEEEE]">
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    showMoreExperiments ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {showMoreExperiments ? (
                <motion.div
                  id="more-experiments-panel"
                  initial={prefersReduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: prefersReduced ? 0.01 : 0.26, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden border-t border-[#C8C8C8]/10"
                >
                  <div className="grid gap-4 p-6 sm:grid-cols-2 sm:p-8 lg:grid-cols-4">
                    {MORE_EXPERIMENTS.map((exp) => (
                      <div
                        key={exp.id}
                        className="flex flex-col justify-between rounded-xl border border-[#C8C8C8]/10 bg-[#070707] p-4 transition-colors hover:border-[#C8102E]/40"
                      >
                        <div>
                          <span className="text-[10.5px] uppercase tracking-[0.14em] text-[#8A8A8A] font-mono-tech">
                            {exp.categoryLabel}
                          </span>
                          <h4 className="mt-2 text-base font-semibold text-[#EEEEEE]">
                            {exp.name}
                          </h4>
                          <p className="mt-2 text-xs leading-relaxed text-[#9A9A9A]">
                            {exp.summary}
                          </p>
                        </div>

                        <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-[#C8C8C8]/10 pt-3">
                          {exp.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded border border-[#C8C8C8]/10 bg-[#171717] px-2 py-0.5 text-[10.5px] text-[#C8C8C8]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>

      {/* Interactive Project Detail Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
