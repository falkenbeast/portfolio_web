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
} from 'lucide-react';
import { Reveal } from '../animations/Reveal';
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
        dot: 'bg-[#FF2B72]',
        line: 'from-[#FF2B72]/80 via-[#FF2B72]/25 to-transparent',
        hover: 'hover:border-[#FF2B72]/38',
        pill: 'text-[#FF6B9C]',
        iconBg: 'border-[#FF2B72]/25 bg-[#FF2B72]/[0.08] text-[#FF6B9C]',
      };
    case 'blue':
      return {
        dot: 'bg-[#168BFF]',
        line: 'from-[#168BFF]/80 via-[#168BFF]/25 to-transparent',
        hover: 'hover:border-[#168BFF]/38',
        pill: 'text-[#5BAEFF]',
        iconBg: 'border-[#168BFF]/25 bg-[#168BFF]/[0.08] text-[#5BAEFF]',
      };
    default:
      return {
        dot: 'bg-[#00D9FF]',
        line: 'from-[#00D9FF]/80 via-[#00D9FF]/25 to-transparent',
        hover: 'hover:border-[#00D9FF]/38',
        pill: 'text-[#3CE2FF]',
        iconBg: 'border-[#00D9FF]/25 bg-[#00D9FF]/[0.08] text-[#3CE2FF]',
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
              accent="magenta"
              description="Featured software across geospatial web platforms, native Android apps, computer vision and AI-assisted tooling. Selected releases live under Falkenbeast Labs."
            />
          </div>
        </Reveal>

        {/* Flagship Main Project: TrainTrack */}
        {mainProject ? (
          <Reveal className="mt-12" delay={0.08}>
            <article className="glass-surface-strong group relative overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:border-[#00D9FF]/40 sm:p-8 lg:p-10">
              {/* Restrained cyan-white signature hairline matching TrainTrack identity */}
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#00D9FF] via-[#F5F7FF] to-[#00D9FF]/40 opacity-90"
                aria-hidden="true"
              />

              <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
                <div className="lg:col-span-7">
                  {/* Status + Falkenbeast Labs affiliation */}
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00D9FF]/30 bg-[#00D9FF]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#3CE2FF] font-mono-tech">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      {mainProject.status}
                    </span>
                    {mainProject.organization ? <FalkenbeastLabsBrand variant="inline" /> : null}
                  </div>

                  {/* Title row with compact TrainTrack railway emblem */}
                  <div className="mt-5 flex items-center gap-3.5">
                    <TrainTrackLogo variant="emblem" className="h-11 w-11 border border-[#00D9FF]/20" />
                    <div>
                      <h3 className="text-3xl font-bold tracking-tight text-[#F5F7FF] sm:text-4xl">
                        {mainProject.name}
                      </h3>
                      {mainProject.tagline ? (
                        <p className="mt-0.5 text-sm font-medium text-[#00D9FF] sm:text-base">
                          {mainProject.tagline}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[#BCC5DE]">
                    {mainProject.description}
                  </p>

                  {/* Highlights */}
                  <ul className="mt-5 grid gap-x-4 gap-y-2 text-sm text-[#DCE3F5] sm:grid-cols-2" role="list">
                    {mainProject.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#00D9FF]" aria-hidden="true" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech stack */}
                  <ul className="mt-6 flex flex-wrap gap-2" role="list" aria-label="TrainTrack technologies">
                    {mainProject.techStack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-lg border border-[#F5F7FF]/10 bg-[#050711]/90 px-2.5 py-1 text-xs font-medium text-[#CED6EB]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  {/* Action buttons */}
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    {mainProject.primaryLink?.url ? (
                      <a
                        href={mainProject.primaryLink.url}
                        className="group/btn relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-[#F5F7FF] px-6 py-3 text-sm font-semibold text-[#050711] shadow-[0_0_24px_-10px_rgba(0,217,255,0.55)] transition-transform duration-200 hover:-translate-y-0.5"
                      >
                        <span
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] signature-accent-line"
                          aria-hidden="true"
                        />
                        <span>{mainProject.primaryLink.label}</span>
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    ) : null}

                    <button
                      type="button"
                      onClick={() => setSelectedProject(mainProject)}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#F5F7FF]/14 bg-[#050711]/75 px-4 py-3 text-sm font-medium text-[#DCE3F5] transition-colors hover:border-[#00D9FF]/45 hover:text-[#F5F7FF]"
                    >
                      <Info className="h-4 w-4 text-[#00D9FF]" aria-hidden="true" />
                      <span>Project Overview</span>
                    </button>
                  </div>
                </div>

                {/* Official full TrainTrack logo showcase panel */}
                <div className="lg:col-span-5">
                  <div className="relative flex items-center justify-center overflow-hidden rounded-2xl border border-[#00D9FF]/18 bg-[#030818] p-6 sm:p-8">
                    {/* Restrained cyan radial pool */}
                    <div
                      className="pointer-events-none absolute inset-0 opacity-55"
                      aria-hidden="true"
                      style={{
                        background:
                          'radial-gradient(circle at 50% 48%, rgba(0, 217, 255, 0.14) 0%, rgba(3, 8, 24, 0) 70%)',
                      }}
                    />
                    <div className="relative z-10 w-full max-w-[300px] sm:max-w-[340px]">
                      <TrainTrackLogo variant="full" />
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        ) : null}

        {/* Remaining Featured Projects */}
        {secondaryFeatured.length > 0 ? (
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {secondaryFeatured.map((project, index) => {
              const accent = accentClasses(project.accent);
              return (
                <Reveal key={project.id} delay={0.06 * (index + 1)}>
                  <article
                    className={`glass-surface-strong group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-6 transition-all duration-200 hover:-translate-y-0.5 sm:p-7 ${accent.hover}`}
                  >
                    <div
                      className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${accent.line}`}
                      aria-hidden="true"
                    />

                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#8F9BBF] font-mono-tech">
                          {project.categoryLabel}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[11px] text-[#95A1C3]">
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
                            <h3 className="text-2xl font-bold tracking-tight text-[#F5F7FF]">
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

                      <p className="mt-4 text-[14.5px] leading-relaxed text-[#B4BED8]">
                        {project.description}
                      </p>

                      {project.disclaimer ? (
                        <p className="mt-3 flex items-start gap-2 rounded-lg border border-[#FF2B72]/20 bg-[#FF2B72]/[0.05] px-3 py-2 text-xs leading-relaxed text-[#DEB0C1]">
                          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF2B72]" aria-hidden="true" />
                          <span>{project.disclaimer}</span>
                        </p>
                      ) : null}

                      <ul className="mt-4 space-y-1.5 text-xs text-[#9AA6C6]" role="list">
                        {project.highlights.slice(0, 3).map((item) => (
                          <li key={item} className="flex items-center gap-2">
                            <span className={`h-1 w-1 rounded-full ${accent.dot}`} aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 border-t border-[#F5F7FF]/8 pt-5">
                      <ul className="flex flex-wrap gap-1.5" role="list" aria-label={`${project.name} technologies`}>
                        {project.techStack.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-md border border-[#F5F7FF]/8 bg-[#050711]/85 px-2.5 py-1 text-[11.5px] text-[#C7CFE6]"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#F5F7FF]/14 bg-[#050711]/80 px-3.5 py-2 text-xs font-medium text-[#F5F7FF] transition-colors hover:border-[#00D9FF]/40 hover:bg-[#00D9FF]/10"
                        >
                          <span>View Details</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>

                        {project.primaryLink?.url ? (
                          <a
                            href={project.primaryLink.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#00D9FF] hover:underline"
                          >
                            <span>{project.primaryLink.label}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </article>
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
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#F5F7FF]/[0.02] sm:px-8"
            >
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#7682A4] font-mono-tech">
                  Other Projects &amp; Sandbox
                </p>
                <h3 className="mt-1 text-lg font-semibold text-[#F5F7FF] sm:text-xl">
                  More Experiments ({MORE_EXPERIMENTS.length})
                </h3>
              </div>

              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F5F7FF]/12 bg-[#050711]/75 text-[#DCE3F5]">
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
                  className="overflow-hidden border-t border-[#F5F7FF]/8"
                >
                  <div className="grid gap-4 p-6 sm:grid-cols-2 sm:p-8 lg:grid-cols-4">
                    {MORE_EXPERIMENTS.map((exp) => (
                      <div
                        key={exp.id}
                        className="flex flex-col justify-between rounded-xl border border-[#F5F7FF]/8 bg-[#050711]/75 p-4 transition-colors hover:border-[#F5F7FF]/18"
                      >
                        <div>
                          <span className="text-[10.5px] uppercase tracking-[0.14em] text-[#7682A4] font-mono-tech">
                            {exp.categoryLabel}
                          </span>
                          <h4 className="mt-2 text-base font-semibold text-[#F5F7FF]">
                            {exp.name}
                          </h4>
                          <p className="mt-2 text-xs leading-relaxed text-[#95A1C3]">
                            {exp.summary}
                          </p>
                        </div>

                        <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-[#F5F7FF]/8 pt-3">
                          {exp.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded border border-[#F5F7FF]/8 bg-[#0A0E1B] px-2 py-0.5 text-[10.5px] text-[#A8B2CF]"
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
