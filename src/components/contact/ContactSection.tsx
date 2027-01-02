import React, { useState } from 'react';
import { Mail, Copy, Check, ArrowUpRight, MapPin } from 'lucide-react';
import { Reveal } from '../animations/Reveal';
import { SpotlightCard } from '../animations/SpotlightCard';
import { MagneticButton } from '../animations/MagneticButton';
import { SocialIcon } from '../ui/SocialIcon';
import { SITE_CONFIG } from '../../config/site';
import { getConfiguredSocialLinks } from '../../config/social';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const socialLinks = getConfiguredSocialLinks();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-24 overflow-x-clip px-4 py-24 sm:px-8 sm:py-32"
    >
      <div className="relative z-10 mx-auto max-w-4xl">
        <Reveal>
          <SpotlightCard className="glass-surface-strong corner-ticks relative overflow-hidden rounded-3xl border-[#C8102E]/28">
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] signature-accent-line opacity-95"
              aria-hidden="true"
            />

            {/* Digital communication terminal header strip */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-[#C8C8C8]/10 bg-[#0A0A0A]/90 px-6 py-3 text-[11px] font-mono-tech text-[#8A8A8A]">
              <span className="inline-flex items-center gap-2 text-[#C8C8C8]">
                <span className="status-dot-pulse h-2 w-2 rounded-full bg-[#FF3030]" aria-hidden="true" />
                <span>COMMS // DIRECT CHANNEL</span>
              </span>
              <span>IST (UTC+05:30)</span>
            </div>

            <div className="relative p-7 text-center sm:p-12 lg:p-14">
              <div
                className="pointer-events-none absolute -bottom-24 left-1/2 h-56 w-[70%] -translate-x-1/2 rounded-full opacity-35 blur-3xl"
                style={{
                  background:
                    'linear-gradient(90deg, #580016 0%, #C8102E 50%, #580016 100%)',
                }}
                aria-hidden="true"
              />

              <div className="relative z-10">
                <div className="relative mb-5 inline-flex items-center gap-2 overflow-hidden rounded-full border border-[#C8C8C8]/14 bg-[#070707] px-4 py-1.5 text-xs font-medium text-[#EEEEEE] font-mono-tech">
                  <span
                    className="signal-sweep pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-[#C8102E]/25 to-transparent"
                    aria-hidden="true"
                  />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF3030]" aria-hidden="true" />
                  <span className="relative">05 · Get In Touch</span>
                </div>

                <h2
                  id="contact-heading"
                  className="mx-auto max-w-2xl text-2xl font-bold leading-snug tracking-tight text-[#EEEEEE] sm:text-4xl"
                >
                  {SITE_CONFIG.contactPrompt}
                </h2>

                <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#B2B2B2] sm:text-[15px]">
                  Open to freelance opportunities, internships, software development roles,
                  collaborations and interesting technical projects.
                </p>

                {/* Email actions */}
                <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                  <MagneticButton className="w-full sm:w-auto">
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      data-cursor="button"
                      className="group relative inline-flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-[#EEEEEE] px-6 py-3.5 text-sm font-semibold text-[#050505] shadow-[0_12px_28px_-14px_rgba(200,16,46,0.75)] transition-colors duration-200 hover:bg-white sm:w-auto"
                    >
                      <span
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] signature-accent-line"
                        aria-hidden="true"
                      />
                      <Mail className="h-4 w-4 text-[#C8102E]" aria-hidden="true" />
                      <span className="break-all sm:break-normal">{SITE_CONFIG.email}</span>
                    </a>
                  </MagneticButton>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#C8C8C8]/18 bg-[#171717] px-5 py-3.5 text-sm font-medium text-[#EEEEEE] transition-colors hover:border-[#C8102E]/60 hover:bg-[#580016]/35"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[#FF3030]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-[#C8C8C8]" aria-hidden="true" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Verified social profile links */}
                {socialLinks.length > 0 ? (
                  <div className="mt-8 flex flex-wrap items-center justify-center gap-3 border-t border-[#C8C8C8]/10 pt-7">
                    {socialLinks.map((link) => (
                      <a
                        key={link.id}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-[#C8C8C8]/14 bg-[#070707] px-4 py-2.5 text-sm font-medium text-[#C8C8C8] transition-all hover:-translate-y-0.5 hover:border-[#C8102E]/55 hover:text-[#EEEEEE]"
                      >
                        <SocialIcon id={link.id} className="h-4 w-4" />
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#8A8A8A]" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                ) : null}

                <div className="mt-7 flex items-center justify-center gap-2 text-xs text-[#9A9A9A]">
                  <MapPin className="h-3.5 w-3.5 text-[#C8102E]" aria-hidden="true" />
                  <span>{SITE_CONFIG.location} · IST (UTC+05:30)</span>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
};
