import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ArrowUpRight, AlertCircle, CheckCircle2, Clock } from 'lucide-react';
import type { ProjectItem } from '../../config/projects';
import { TrainTrackLogo } from '../brand/TrainTrackLogo';
import { FalkenbeastLabsBrand } from '../brand/FalkenbeastLabsBrand';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
}) => {
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    if (!project) return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0.01 : 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#050711]/84 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: prefersReduced ? 0.01 : 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="glass-surface-strong relative max-h-[88svh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 shadow-2xl sm:p-8"
          >
            <div
              className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-85 ${
                project.id === 'traintrack'
                  ? 'bg-gradient-to-r from-[#00D9FF] via-[#F5F7FF] to-[#00D9FF]/40'
                  : 'signature-accent-line'
              }`}
              aria-hidden="true"
            />

            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#95A1C3] font-mono-tech">
                  <span>{project.categoryLabel}</span>
                  <span className="h-1 w-1 rounded-full bg-[#F5F7FF]/25" aria-hidden="true" />
                  <span>{project.status}</span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-2 text-2xl font-bold text-[#F5F7FF] sm:text-3xl"
                >
                  {project.name}
                </h3>
                {project.subtitle || project.tagline ? (
                  <p className="mt-1 text-sm font-medium text-[#00D9FF]">
                    {project.tagline ?? project.subtitle}
                  </p>
                ) : null}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F5F7FF]/12 bg-[#050711]/75 text-[#A8B2CF] transition-colors hover:border-[#F5F7FF]/28 hover:text-[#F5F7FF]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {project.id === 'traintrack' ? (
              <div className="mt-5 flex items-center justify-center rounded-xl border border-[#00D9FF]/18 bg-[#030818] p-5">
                <div className="w-full max-w-[230px]">
                  <TrainTrackLogo variant="full" />
                </div>
              </div>
            ) : null}

            {project.organization ? (
              <div className="mt-4">
                <FalkenbeastLabsBrand variant="inline" />
              </div>
            ) : null}

            <p className="mt-5 text-[15px] leading-relaxed text-[#C7CFE6]">
              {project.description}
            </p>

            {project.disclaimer ? (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#FF2B72]/25 bg-[#FF2B72]/[0.06] p-3.5 text-xs leading-relaxed text-[#E4B8C9]">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FF2B72]" aria-hidden="true" />
                <span>{project.disclaimer}</span>
              </div>
            ) : null}

            <div className="mt-6">
              <h4 className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-[#7682A4] font-mono-tech">
                Key Highlights
              </h4>
              <ul className="grid gap-2 sm:grid-cols-2" role="list">
                {project.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2 text-sm text-[#B8C1DB]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h4 className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-[#7682A4] font-mono-tech">
                Technology Stack
              </h4>
              <ul className="flex flex-wrap gap-2" role="list">
                {project.techStack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-lg border border-[#F5F7FF]/10 bg-[#050711]/90 px-3 py-1.5 text-xs font-medium text-[#DCE3F5]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#F5F7FF]/10 pt-5">
              {project.primaryLink?.url ? (
                <a
                  href={project.primaryLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#F5F7FF] px-5 py-2.5 text-sm font-semibold text-[#050711] transition-transform hover:-translate-y-0.5"
                >
                  <span>{project.primaryLink.label}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-xl border border-[#F5F7FF]/12 bg-[#050711]/75 px-4 py-2.5 text-xs font-medium text-[#95A1C3]">
                  <Clock className="h-3.5 w-3.5 text-[#00D9FF]" aria-hidden="true" />
                  <span>
                    {project.primaryLink?.pendingNote ?? 'Public link not published yet.'}
                  </span>
                </span>
              )}

              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#F5F7FF]/16 px-4 py-2.5 text-sm font-medium text-[#F5F7FF] transition-colors hover:border-[#00D9FF]/45"
                >
                  <span>Source Code</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}

              <button
                type="button"
                onClick={onClose}
                className="ml-auto rounded-xl border border-[#F5F7FF]/12 px-4 py-2.5 text-sm font-medium text-[#A8B2CF] transition-colors hover:border-[#F5F7FF]/28 hover:text-[#F5F7FF]"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};
