import React from 'react';
import {
  Gamepad2,
  Music,
  Sliders,
  Sparkles,
  Shield,
  GraduationCap,
  MapPin,
} from 'lucide-react';
import { Reveal } from '../animations/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { FalkenbeastLabsBrand } from '../brand/FalkenbeastLabsBrand';
import { SITE_CONFIG } from '../../config/site';

function BeyondIcon({
  name,
}: {
  name: (typeof SITE_CONFIG.beyondTheCode)[number]['icon'];
}) {
  switch (name) {
    case 'gamepad':
      return <Gamepad2 className="h-4 w-4 text-[#00D9FF]" aria-hidden="true" />;
    case 'music':
      return <Music className="h-4 w-4 text-[#FF2B72]" aria-hidden="true" />;
    case 'sliders':
      return <Sliders className="h-4 w-4 text-[#168BFF]" aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className="h-4 w-4 text-[#00D9FF]" aria-hidden="true" />;
    case 'shield':
      return <Shield className="h-4 w-4 text-[#FF2B72]" aria-hidden="true" />;
  }
}

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-24 px-4 py-24 sm:px-8 sm:py-32"
    >
      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <div id="about-heading">
            <SectionHeading
              eyebrow="02 · About Me"
              title="Curious builder turning ideas into working software."
              accent="gradient"
            />
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Narrative & domains card */}
          <Reveal className="lg:col-span-7" delay={0.06}>
            <div className="glass-surface-strong flex h-full flex-col justify-between rounded-2xl p-6 sm:p-9">
              <div className="space-y-4 text-[15px] leading-[1.82] text-[#BCC5DE] sm:text-base">
                {SITE_CONFIG.aboutParagraphs.map((paragraph, index) => (
                  <p key={index} className={index === 0 ? 'text-[16px] font-medium text-[#EEF2FF] sm:text-[17.5px]' : ''}>
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-8 border-t border-[#F5F7FF]/10 pt-6">
                <p className="mb-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#7682A4] font-mono-tech">
                  Areas I&apos;ve Explored
                </p>
                <ul className="flex flex-wrap gap-2" role="list">
                  {SITE_CONFIG.exploredAreas.map((area) => (
                    <li
                      key={area}
                      className="rounded-lg border border-[#F5F7FF]/10 bg-[#050711]/75 px-3 py-1.5 text-xs text-[#CED6EB] sm:text-[13px]"
                    >
                      {area}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Right column: Studio Identity + Minimal Education + Open To */}
          <Reveal className="flex flex-col gap-5 lg:col-span-5" delay={0.12}>
            {/* Falkenbeast Labs integrated studio identity card */}
            <div className="glass-surface-strong relative overflow-hidden rounded-2xl p-6 sm:p-7">
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] signature-accent-line opacity-85"
                aria-hidden="true"
              />
              <p className="mb-4 text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#00D9FF] font-mono-tech">
                Studio Affiliation
              </p>

              <FalkenbeastLabsBrand variant="full" />

              <p className="mt-4 text-sm leading-relaxed text-[#A8B2CF]">
                My independent digital products studio under which selected software—including{' '}
                <span className="font-medium text-[#F5F7FF]">TrainTrack</span> and{' '}
                <span className="font-medium text-[#F5F7FF]">TraKacc</span>—is designed and built.
              </p>

              <div className="mt-5 flex items-center gap-2 border-t border-[#F5F7FF]/8 pt-4 text-xs text-[#8F9BBF]">
                <MapPin className="h-3.5 w-3.5 text-[#00D9FF]" aria-hidden="true" />
                <span>Based in {SITE_CONFIG.location}</span>
              </div>
            </div>

            {/* Minimal Education card (no CGPA/marks) */}
            <div className="glass-card rounded-2xl p-6">
              <div className="mb-3 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#9AA6C6] font-mono-tech">
                <GraduationCap className="h-4 w-4 text-[#168BFF]" aria-hidden="true" />
                <span>Education</span>
              </div>
              <h3 className="text-lg font-semibold text-[#F5F7FF]">
                {SITE_CONFIG.education.field}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#CBD3E8]">
                {SITE_CONFIG.education.degree}
              </p>
              <p className="mt-1 text-sm text-[#8F9BBF]">
                {SITE_CONFIG.education.institution}
              </p>
            </div>

            {/* Availability */}
            <div className="rounded-2xl border border-[#00D9FF]/18 bg-[#0A0E1B]/72 p-5 backdrop-blur-md">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#DCE3F5] font-mono-tech">
                Open To
              </p>
              <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-[#BCC5DE] sm:text-sm" role="list">
                {SITE_CONFIG.availability.map((item) => (
                  <li key={item} className="inline-flex items-center gap-1.5">
                    <span className="h-1 w-1 rounded-full bg-[#00D9FF]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Beyond the Code */}
        <Reveal className="mt-8" delay={0.16}>
          <div className="glass-surface-strong overflow-hidden rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#FF2B72] font-mono-tech">
                  Off the Keyboard (Mostly)
                </p>
                <h3 className="mt-1.5 text-2xl font-semibold text-[#F5F7FF]">
                  Beyond the Code
                </h3>
              </div>
              <p className="max-w-md text-sm text-[#95A1C3]">
                Not credentials—just the creative curiosities and interests that keep me exploring.
              </p>
            </div>

            <div className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
              {SITE_CONFIG.beyondTheCode.map((item) => (
                <div
                  key={item.title}
                  className="group rounded-xl border border-[#F5F7FF]/8 bg-[#050711]/72 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F5F7FF]/18"
                >
                  <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#F5F7FF]/10 bg-[#0A0E1B] transition-transform duration-200 group-hover:scale-105">
                    <BeyondIcon name={item.icon} />
                  </div>
                  <h4 className="text-sm font-semibold text-[#F5F7FF]">{item.title}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#95A1C3]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
