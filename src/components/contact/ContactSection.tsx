import React, { useState } from 'react';
import { Mail, Copy, Check, ArrowUpRight, MapPin } from 'lucide-react';
import { Reveal } from '../animations/Reveal';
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
          <div className="glass-surface-strong relative overflow-hidden rounded-3xl p-7 text-center sm:p-12 lg:p-14">
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] signature-accent-line opacity-85"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 left-1/2 h-56 w-[70%] -translate-x-1/2 rounded-full opacity-16 blur-3xl"
              style={{
                background:
                  'linear-gradient(90deg, #00D9FF 0%, #168BFF 40%, #FF2B72 100%)',
              }}
              aria-hidden="true"
            />

            <div className="relative z-10">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F5F7FF]/12 bg-[#050711]/80 px-4 py-1.5 text-xs font-medium text-[#DCE3F5] font-mono-tech">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00D9FF]" aria-hidden="true" />
                <span>05 · Get In Touch</span>
              </div>

              <h2
                id="contact-heading"
                className="mx-auto max-w-2xl text-2xl font-bold leading-snug tracking-tight text-[#F5F7FF] sm:text-4xl"
              >
                {SITE_CONFIG.contactPrompt}
              </h2>

              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#A8B2CF] sm:text-[15px]">
                Open to freelance opportunities, internships, software development roles,
                collaborations and interesting technical projects.
              </p>

              {/* Email actions */}
              <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-[#F5F7FF] px-6 py-3.5 text-sm font-semibold text-[#050711] shadow-[0_0_26px_-10px_rgba(0,217,255,0.5)] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <span
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] signature-accent-line"
                    aria-hidden="true"
                  />
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{SITE_CONFIG.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#F5F7FF]/16 bg-[#050711]/75 px-5 py-3.5 text-sm font-medium text-[#F5F7FF] transition-colors hover:border-[#00D9FF]/45 hover:bg-[#00D9FF]/10"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#00D9FF]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#A8B2CF]" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              {/* Verified social profile links */}
              {socialLinks.length > 0 ? (
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3 border-t border-[#F5F7FF]/10 pt-7">
                  {socialLinks.map((link) => (
                    <a
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-[#F5F7FF]/12 bg-[#050711]/70 px-4 py-2.5 text-sm font-medium text-[#C7CFE6] transition-colors hover:border-[#00D9FF]/40 hover:text-[#F5F7FF]"
                    >
                      <SocialIcon id={link.id} className="h-4 w-4" />
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#7682A4]" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              ) : null}

              <div className="mt-7 flex items-center justify-center gap-2 text-xs text-[#8F9BBF]">
                <MapPin className="h-3.5 w-3.5 text-[#FF2B72]" aria-hidden="true" />
                <span>{SITE_CONFIG.location} · IST (UTC+05:30)</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
