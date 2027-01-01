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
            {/* Restrained signature top hairline */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] signature-accent-line opacity-85"
              aria-hidden="true"
            />

            {/* Soft balanced background pools matching established palette */}
            <div
              className="pointer-events-none absolute -left-24 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full opacity-18 blur-3xl"
              style={{ background: '#00D9FF' }}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -right-24 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full opacity-16 blur-3xl"
              style={{ background: '#FF2B72' }}
              aria-hidden="true"
            />

            <div className="relative z-10 flex flex-col items-center">
              <p
                id="falkenbeast-labs-heading"
                className="mb-8 inline-flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#A8B2CF] font-mono-tech sm:mb-10"
              >
                <span className="h-1.5 w-6 rounded-full signature-accent-line" aria-hidden="true" />
                <span>Independent Digital Products Studio</span>
                <span className="h-1.5 w-6 rounded-full signature-accent-line" aria-hidden="true" />
              </p>

              {/* Prominent official full main logo (1080x360, exact 3:1 proportions) */}
              <div className="w-full max-w-[700px] px-2 sm:px-4">
                <FalkenbeastLabsBrand variant="showcase" className="mx-auto" />
              </div>

              <p className="mt-8 max-w-2xl text-sm leading-relaxed text-[#A8B2CF] sm:mt-10 sm:text-[15.5px]">
                Selected digital products in this portfolio—including{' '}
                <span className="font-medium text-[#F5F7FF]">TrainTrack</span> and{' '}
                <span className="font-medium text-[#F5F7FF]">TraKacc</span>—are designed and built
                under Falkenbeast Labs.
              </p>

              <a
                href="#projects"
                className="group mt-7 inline-flex items-center gap-2 rounded-xl border border-[#F5F7FF]/14 bg-[#050711]/75 px-5 py-2.5 text-xs font-medium text-[#DCE3F5] transition-colors hover:border-[#00D9FF]/45 hover:bg-[#00D9FF]/10 hover:text-[#F5F7FF] sm:text-sm"
              >
                <span>View Studio Projects</span>
                <ArrowDownRight
                  className="h-4 w-4 text-[#00D9FF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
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
