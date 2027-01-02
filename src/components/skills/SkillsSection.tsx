import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Code2,
  Layout,
  Server,
  Smartphone,
  Database,
  Terminal,
  Cpu,
  Compass,
  Grid,
} from 'lucide-react';
import { Reveal } from '../animations/Reveal';
import { SpotlightCard } from '../animations/SpotlightCard';
import { SectionHeading } from '../ui/SectionHeading';
import {
  SKILL_CATEGORIES,
  type SkillCategory,
  type SkillCategoryId,
} from '../../config/skills';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

function CategoryIcon({
  id,
  className = 'h-4 w-4',
}: {
  id: SkillCategoryId;
  className?: string;
}) {
  switch (id) {
    case 'languages':
      return <Code2 className={className} aria-hidden="true" />;
    case 'frontend':
      return <Layout className={className} aria-hidden="true" />;
    case 'backend':
      return <Server className={className} aria-hidden="true" />;
    case 'mobile':
      return <Smartphone className={className} aria-hidden="true" />;
    case 'databases':
      return <Database className={className} aria-hidden="true" />;
    case 'tools':
      return <Terminal className={className} aria-hidden="true" />;
    case 'fundamentals':
      return <Cpu className={className} aria-hidden="true" />;
    case 'interests':
      return <Compass className={className} aria-hidden="true" />;
  }
}

function accentColorClass(accent: SkillCategory['accent']): string {
  switch (accent) {
    case 'crimson':
      return 'text-[#C8102E]';
    case 'signal':
      return 'text-[#FF3030]';
    case 'silver':
      return 'text-[#C8C8C8]';
    case 'white':
      return 'text-[#EEEEEE]';
  }
}

function accentDotClass(accent: SkillCategory['accent']): string {
  switch (accent) {
    case 'crimson':
      return 'bg-[#C8102E]';
    case 'signal':
      return 'bg-[#FF3030]';
    case 'silver':
      return 'bg-[#C8C8C8]';
    case 'white':
      return 'bg-[#EEEEEE]';
  }
}

function accentBorderClass(accent: SkillCategory['accent']): string {
  switch (accent) {
    case 'crimson':
      return 'hover:border-[#C8102E]/48';
    case 'signal':
      return 'hover:border-[#FF3030]/42';
    case 'silver':
      return 'hover:border-[#C8C8C8]/30';
    case 'white':
      return 'hover:border-[#EEEEEE]/32';
  }
}

export const SkillsSection: React.FC = () => {
  const [selected, setSelected] = useState<'all' | SkillCategoryId>('languages');
  const prefersReduced = usePrefersReducedMotion();

  const activeCategory =
    selected === 'all'
      ? null
      : SKILL_CATEGORIES.find((cat) => cat.id === selected) ?? SKILL_CATEGORIES[0];

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative scroll-mt-24 px-4 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div id="skills-heading">
              <SectionHeading
                eyebrow="03 · Technical Stack"
                title="Tools, languages and foundations I build with."
                accent="crimson"
                description="Organized by engineering domain—no arbitrary rating bars, just the technologies I actively work with and explore."
              />
            </div>

            <button
              type="button"
              onClick={() => setSelected(selected === 'all' ? 'languages' : 'all')}
              aria-pressed={selected === 'all'}
              className={`inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-xl border px-4 py-2.5 text-xs font-medium backdrop-blur-md transition-colors sm:self-auto ${
                selected === 'all'
                  ? 'border-[#C8102E]/55 bg-[#C8102E]/15 text-[#EEEEEE]'
                  : 'border-[#C8C8C8]/14 bg-[#090909] text-[#C8C8C8] hover:border-[#C8102E]/45 hover:text-[#EEEEEE]'
              }`}
            >
              <Grid className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{selected === 'all' ? 'Dashboard View' : 'View All Categories'}</span>
            </button>
          </div>
        </Reveal>

        <Reveal className="mt-12" delay={0.08}>
          {selected === 'all' ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {SKILL_CATEGORIES.map((category) => (
                <SpotlightCard
                  key={category.id}
                  className={`glass-surface-strong flex flex-col rounded-2xl p-5 transition-transform duration-200 hover:-translate-y-0.5 ${accentBorderClass(category.accent)}`}
                >
                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#C8C8C8]/12 bg-[#070707] ${accentColorClass(category.accent)}`}
                      >
                        <CategoryIcon id={category.id} className="h-4 w-4" />
                      </span>
                      <span className="text-[11px] text-[#8A8A8A] font-mono-tech">
                        {String(category.items.length).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-[#EEEEEE]">
                      {category.label}
                    </h3>
                    <ul className="mt-3 flex flex-wrap gap-1.5" role="list">
                      {category.items.map((item) => (
                        <li
                          key={item.name}
                          className="rounded-md border border-[#C8C8C8]/10 bg-[#070707] px-2.5 py-1 text-xs text-[#C8C8C8]"
                        >
                          {item.name}
                        </li>
                      ))}
                    </ul>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          ) : (
            <div className="grid gap-6 lg:grid-cols-12">
              {/* Category selector rail */}
              <div
                role="tablist"
                aria-label="Technical skill categories"
                className="flex gap-2 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0"
              >
                {SKILL_CATEGORIES.map((category) => {
                  const isActive = selected === category.id;
                  return (
                    <button
                      key={category.id}
                      id={`skill-tab-${category.id}`}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      aria-controls={`skill-panel-${category.id}`}
                      onClick={() => setSelected(category.id)}
                      className={`relative flex shrink-0 items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left backdrop-blur-md transition-all lg:w-full ${
                        isActive
                          ? 'border-[#C8102E]/45 bg-[#121212] text-[#EEEEEE]'
                          : 'border-[#C8C8C8]/10 bg-[#090909]/80 text-[#9A9A9A] hover:border-[#C8C8C8]/22 hover:text-[#EEEEEE]'
                      }`}
                    >
                      {isActive && !prefersReduced ? (
                        <motion.span
                          layoutId="skills-active-bar"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                          className="absolute inset-y-2 left-0 w-[3px] rounded-full bg-[#C8102E]"
                          aria-hidden="true"
                        />
                      ) : null}
                      {isActive && prefersReduced ? (
                        <span
                          className="absolute inset-y-2 left-0 w-[3px] rounded-full bg-[#C8102E]"
                          aria-hidden="true"
                        />
                      ) : null}

                      <span className="flex items-center gap-3">
                        <span
                          className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#C8C8C8]/10 bg-[#070707] ${
                            isActive ? accentColorClass(category.accent) : 'text-[#8A8A8A]'
                          }`}
                        >
                          <CategoryIcon id={category.id} className="h-4 w-4" />
                        </span>
                        <span className="text-sm font-medium whitespace-nowrap">
                          {category.shortLabel}
                        </span>
                      </span>

                      <span className="hidden text-xs text-[#8A8A8A] font-mono-tech lg:inline">
                        {String(category.items.length).padStart(2, '0')}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active panel */}
              <div className="lg:col-span-8">
                <AnimatePresence mode="wait">
                  {activeCategory ? (
                    <motion.div
                      key={activeCategory.id}
                      id={`skill-panel-${activeCategory.id}`}
                      role="tabpanel"
                      aria-labelledby={`skill-tab-${activeCategory.id}`}
                      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                      transition={{ duration: 0.14, ease: 'easeOut' }}
                      className="glass-surface-strong flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8"
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#C8C8C8]/10 pb-5">
                          <div className="flex items-center gap-3.5">
                            <span
                              className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#C8C8C8]/14 bg-[#070707] ${accentColorClass(activeCategory.accent)}`}
                            >
                              <CategoryIcon id={activeCategory.id} className="h-5 w-5" />
                            </span>
                            <div>
                              <h3 className="text-xl font-semibold text-[#EEEEEE] sm:text-2xl">
                                {activeCategory.label}
                              </h3>
                              <p className="mt-1 text-sm text-[#9A9A9A]">
                                {activeCategory.summary}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="mt-6 grid gap-3 sm:grid-cols-2">
                          {activeCategory.items.map((item) => (
                            <div
                              key={item.name}
                              className={`group rounded-xl border border-[#C8C8C8]/10 bg-[#070707] p-4 transition-all duration-200 hover:-translate-y-0.5 ${accentBorderClass(activeCategory.accent)}`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[15px] font-semibold text-[#EEEEEE]">
                                  {item.name}
                                </span>
                                <span
                                  className={`h-1.5 w-1.5 rounded-full opacity-80 ${accentDotClass(activeCategory.accent)}`}
                                  aria-hidden="true"
                                />
                              </div>
                              {item.detail ? (
                                <p className="mt-1.5 text-xs leading-relaxed text-[#9A9A9A]">
                                  {item.detail}
                                </p>
                              ) : null}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-[#C8C8C8]/10 pt-4 text-xs text-[#8A8A8A] font-mono-tech">
                        <span>ecosystem://falkenbeast/skills/{activeCategory.id}</span>
                        <span>{activeCategory.items.length} entries</span>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
};
