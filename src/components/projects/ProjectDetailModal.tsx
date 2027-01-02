import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ArrowUpRight, AlertCircle, CheckCircle2, Clock, Github } from 'lucide-react';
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
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#050505]/86 p-4 backdrop-blur-md sm:p-6"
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
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] signature-accent-line opacity-95"
              aria-hidden="true"
            />

            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#9A9A9A] font-mono-tech">
                  <span>{project.categoryLabel}</span>
                  <span className="h-1 w-1 rounded-full bg-[#C8102E]" aria-hidden="true" />
                  <span>{project.status}</span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-2 text-2xl font-bold text-[#EEEEEE] sm:text-3xl"
                >
                  {project.name}
                </h3>
                {project.subtitle || project.tagline ? (
                  <p className="mt-1 text-sm font-medium text-[#FF5A6E]">
                    {project.tagline ?? project.subtitle}
                  </p>
                ) : null}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C8C8C8]/14 bg-[#070707] text-[#C8C8C8] transition-colors hover:border-[#C8102E]/60 hover:text-[#EEEEEE]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {project.id === 'traintrack' ? (
              <div className="mt-5 flex items-center justify-center rounded-xl border border-[#C8C8C8]/14 bg-[#050505] p-5">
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

            <p className="mt-5 text-[15px] leading-relaxed text-[#C8C8C8]">
              {project.description}
            </p>

            {project.disclaimer ? (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#C8102E]/35 bg-[#580016]/25 p-3.5 text-xs leading-relaxed text-[#E2BFC5]">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FF3030]" aria-hidden="true" />
                <span>{project.disclaimer}</span>
              </div>
            ) : null}

            <div className="mt-6">
              <h4 className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-[#8A8A8A] font-mono-tech">
                Key Highlights
              </h4>
              <ul className="grid gap-2 sm:grid-cols-2" role="list">
                {project.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2 text-sm text-[#C8C8C8]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#C8102E]"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h4 className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-[#8A8A8A] font-mono-tech">
                Technology Stack
              </h4>
              <ul className="flex flex-wrap gap-2" role="list">
                {project.techStack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-lg border border-[#C8C8C8]/12 bg-[#070707] px-3 py-1.5 text-xs font-medium text-[#EEEEEE]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#C8C8C8]/10 pt-5">
              {project.primaryLink?.url ? (
                <a
                  href={project.primaryLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#EEEEEE] px-5 py-2.5 text-sm font-semibold text-[#050505] transition-transform hover:-translate-y-0.5 hover:bg-white"
                >
                  <span>{project.primaryLink.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#C8102E]" aria-hidden="true" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-xl border border-[#C8C8C8]/14 bg-[#070707] px-4 py-2.5 text-xs font-medium text-[#9A9A9A]">
                  <Clock className="h-3.5 w-3.5 text-[#C8102E]" aria-hidden="true" />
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
                  className="inline-flex items-center gap-2 rounded-xl border border-[#C8C8C8]/18 bg-[#171717] px-4 py-2.5 text-sm font-medium text-[#EEEEEE] transition-colors hover:border-[#C8102E]/60 hover:bg-[#580016]/35"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>Source Code</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}

              <button
                type="button"
                onClick={onClose}
                className="ml-auto rounded-xl border border-[#C8C8C8]/14 px-4 py-2.5 text-sm font-medium text-[#C8C8C8] transition-colors hover:border-[#C8C8C8]/32 hover:text-[#EEEEEE]"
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
