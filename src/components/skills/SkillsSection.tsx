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
    case 'cyan':
      return 'text-[#00D9FF]';
    case 'blue':
      return 'text-[#168BFF]';
    case 'magenta':
      return 'text-[#FF2B72]';
    case 'white':
      return 'text-[#F5F7FF]';
  }
}

function accentBorderClass(accent: SkillCategory['accent']): string {
  switch (accent) {
    case 'cyan':
      return 'hover:border-[#00D9FF]/35';
    case 'blue':
      return 'hover:border-[#168BFF]/35';
    case 'magenta':
      return 'hover:border-[#FF2B72]/35';
    case 'white':
      return 'hover:border-[#F5F7FF]/28';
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
                accent="cyan"
                description="Organized by engineering domain—no arbitrary rating bars, just the technologies I actively work with and explore."
              />
            </div>

            <button
              type="button"
              onClick={() => setSelected(selected === 'all' ? 'languages' : 'all')}
              aria-pressed={selected === 'all'}
              className={`inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-xl border px-4 py-2.5 text-xs font-medium backdrop-blur-md transition-colors sm:self-auto ${
                selected === 'all'
                  ? 'border-[#00D9FF]/45 bg-[#00D9FF]/12 text-[#F5F7FF]'
                  : 'border-[#F5F7FF]/12 bg-[#0A0E1B]/72 text-[#A8B2CF] hover:border-[#F5F7FF]/24 hover:text-[#F5F7FF]'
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
                <div
                  key={category.id}
                  className={`glass-surface-strong flex flex-col rounded-2xl p-5 transition-transform duration-200 hover:-translate-y-0.5 ${accentBorderClass(category.accent)}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#F5F7FF]/10 bg-[#050711] ${accentColorClass(category.accent)}`}
                    >
                      <CategoryIcon id={category.id} className="h-4 w-4" />
                    </span>
                    <span className="text-[11px] text-[#7682A4] font-mono-tech">
                      {String(category.items.length).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-[#F5F7FF]">
                    {category.label}
                  </h3>
                  <ul className="mt-3 flex flex-wrap gap-1.5" role="list">
                    {category.items.map((item) => (
                      <li
                        key={item.name}
                        className="rounded-md border border-[#F5F7FF]/8 bg-[#050711]/85 px-2.5 py-1 text-xs text-[#C7CFE6]"
                      >
                        {item.name}
                      </li>
                    ))}
                  </ul>
                </div>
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
                          ? 'border-[#00D9FF]/38 bg-[#0A0E1B]/90 text-[#F5F7FF]'
                          : 'border-[#F5F7FF]/8 bg-[#050711]/58 text-[#9AA6C6] hover:border-[#F5F7FF]/18 hover:text-[#F5F7FF]'
                      }`}
                    >
                      {isActive && !prefersReduced ? (
                        <motion.span
                          layoutId="skills-active-bar"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                          className="absolute inset-y-2 left-0 w-[3px] rounded-full signature-accent-line"
                          aria-hidden="true"
                        />
                      ) : null}
                      {isActive && prefersReduced ? (
                        <span
                          className="absolute inset-y-2 left-0 w-[3px] rounded-full signature-accent-line"
                          aria-hidden="true"
                        />
                      ) : null}

                      <span className="flex items-center gap-3">
                        <span
                          className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#F5F7FF]/10 bg-[#050711] ${
                            isActive ? accentColorClass(category.accent) : 'text-[#7682A4]'
                          }`}
                        >
                          <CategoryIcon id={category.id} className="h-4 w-4" />
                        </span>
                        <span className="text-sm font-medium whitespace-nowrap">
                          {category.shortLabel}
                        </span>
                      </span>

                      <span className="hidden text-xs text-[#7682A4] font-mono-tech lg:inline">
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
                        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F5F7FF]/10 pb-5">
                          <div className="flex items-center gap-3.5">
                            <span
                              className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#F5F7FF]/12 bg-[#050711] ${accentColorClass(activeCategory.accent)}`}
                            >
                              <CategoryIcon id={activeCategory.id} className="h-5 w-5" />
                            </span>
                            <div>
                              <h3 className="text-xl font-semibold text-[#F5F7FF] sm:text-2xl">
                                {activeCategory.label}
                              </h3>
                              <p className="mt-1 text-sm text-[#95A1C3]">
                                {activeCategory.summary}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="mt-6 grid gap-3 sm:grid-cols-2">
                          {activeCategory.items.map((item) => (
                            <div
                              key={item.name}
                              className={`group rounded-xl border border-[#F5F7FF]/8 bg-[#050711]/78 p-4 transition-all duration-200 hover:-translate-y-0.5 ${accentBorderClass(activeCategory.accent)}`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[15px] font-semibold text-[#F5F7FF]">
                                  {item.name}
                                </span>
                                <span
                                  className={`h-1.5 w-1.5 rounded-full opacity-75 ${
                                    activeCategory.accent === 'magenta'
                                      ? 'bg-[#FF2B72]'
                                      : activeCategory.accent === 'blue'
                                        ? 'bg-[#168BFF]'
                                        : activeCategory.accent === 'white'
                                          ? 'bg-[#F5F7FF]'
                                          : 'bg-[#00D9FF]'
                                  }`}
                                  aria-hidden="true"
                                />
                              </div>
                              {item.detail ? (
                                <p className="mt-1.5 text-xs leading-relaxed text-[#8F9BBF]">
                                  {item.detail}
                                </p>
                              ) : null}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-[#F5F7FF]/8 pt-4 text-xs text-[#7682A4] font-mono-tech">
                        <span>domain://{activeCategory.id}</span>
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
