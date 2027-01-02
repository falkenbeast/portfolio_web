import React from 'react';
import { ArrowDownRight } from 'lucide-react';
import { Reveal } from '../animations/Reveal';
import { FalkenbeastLabsBrand } from './FalkenbeastLabsBrand';

/**
 * Dedicated prominent showcase for Falkenbeast Labs, placed immediately below
 * the Hero/About introduction and before Skills/Projects.
 */
export const FalkenbeastLabsSection: React.FC = () => {
  return (
    <section
      id="falkenbeast-labs"
      aria-labelledby="falkenbeast-labs-heading"
      className="relative scroll-mt-24 px-4 py-16 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="glass-surface-strong relative overflow-hidden rounded-3xl px-6 py-12 text-center sm:px-12 sm:py-16 lg:px-16 lg:py-20">
            {/* Signature crimson-to-silver hairline */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] signature-accent-line opacity-95"
              aria-hidden="true"
            />

            {/* Controlled obsidian + burgundy lighting */}
            <div
              className="pointer-events-none absolute -left-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full opacity-35 blur-3xl"
              style={{ background: '#580016' }}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -right-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full opacity-22 blur-3xl"
              style={{ background: '#C8102E' }}
              aria-hidden="true"
            />

            <div className="relative z-10 flex flex-col items-center">
              <p
                id="falkenbeast-labs-heading"
                className="mb-8 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.24em] text-[#C8C8C8] font-mono-tech sm:mb-10"
              >
                <span className="h-[2px] w-7 rounded-full signature-accent-line" aria-hidden="true" />
                <span>Independent Digital Products Studio</span>
                <span className="h-[2px] w-7 rounded-full signature-accent-line" aria-hidden="true" />
              </p>

              {/* Prominent official full main logo (1080x360, exact 3:1 proportions) */}
              <div className="w-full max-w-[680px] rounded-2xl border border-[#C8C8C8]/10 bg-[#050505]/70 px-4 py-6 sm:px-8 sm:py-8">
                <FalkenbeastLabsBrand variant="showcase" className="mx-auto" />
              </div>

              <p className="mt-8 max-w-2xl text-sm leading-relaxed text-[#B2B2B2] sm:mt-10 sm:text-[15.5px]">
                Falkenbeast Labs is the independent studio identity behind practical software
                products—including{' '}
                <span className="font-medium text-[#EEEEEE]">TrainTrack</span> and{' '}
                <span className="font-medium text-[#EEEEEE]">TraKacc</span>—built with focus on
                clarity, reliability and thoughtful engineering.
              </p>

              {/* Grounded studio metadata strip */}
              <div className="mt-7 grid w-full max-w-2xl grid-cols-1 gap-3 border-y border-[#C8C8C8]/10 py-5 text-xs sm:grid-cols-3">
                <div className="flex flex-col items-center gap-1">
                  <span className="font-mono-tech uppercase tracking-[0.18em] text-[#8A8A8A]">
                    Identity
                  </span>
                  <span className="font-semibold text-[#EEEEEE]">Falkenbeast Labs</span>
                </div>
                <div className="flex flex-col items-center gap-1 border-y border-[#C8C8C8]/10 py-3 sm:border-x sm:border-y-0 sm:py-0">
                  <span className="font-mono-tech uppercase tracking-[0.18em] text-[#8A8A8A]">
                    Focus
                  </span>
                  <span className="font-semibold text-[#EEEEEE]">Web · Android · AI</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <span className="font-mono-tech uppercase tracking-[0.18em] text-[#8A8A8A]">
                    Flagship
                  </span>
                  <span className="font-semibold text-[#EEEEEE]">TrainTrack</span>
                </div>
              </div>

              <a
                href="#projects"
                className="group mt-8 inline-flex items-center gap-2 rounded-xl border border-[#C8102E]/45 bg-[#171717]/80 px-5 py-2.5 text-xs font-semibold text-[#EEEEEE] transition-all hover:border-[#FF3030]/75 hover:bg-[#C8102E] sm:text-sm"
              >
                <span>View Studio Projects</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
