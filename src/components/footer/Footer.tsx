import React from 'react';
import { ArrowUp } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { getConfiguredSocialLinks } from '../../config/social';
import { SocialIcon } from '../ui/SocialIcon';
import { FalkenbeastLabsBrand } from '../brand/FalkenbeastLabsBrand';

export const Footer: React.FC = () => {
  const socialLinks = getConfiguredSocialLinks();
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-[#F5F7FF]/10 bg-[#050711]/88 px-4 py-12 backdrop-blur-md sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          {/* Developer identity + understated Falkenbeast Labs wordmark */}
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-[#F5F7FF]/12 bg-[#0A0E1B] text-[11px] font-bold text-[#F5F7FF] font-mono-tech">
                {SITE_CONFIG.monogram}
              </span>
              <div>
                <p className="text-sm font-semibold text-[#F5F7FF]">
                  {SITE_CONFIG.name}{' '}
                  <span className="font-normal text-[#8F9BBF]">({SITE_CONFIG.alias})</span>
                </p>
                <p className="text-xs text-[#7682A4]">{SITE_CONFIG.title}</p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#F5F7FF]/[0.06]">
              <FalkenbeastLabsBrand variant="footer" />
            </div>
          </div>

          {/* Quick links */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#9AA6C6]">
            {SITE_CONFIG.navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="transition-colors hover:text-[#F5F7FF]"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Social links + Back to top */}
          <div className="flex items-center gap-2.5">
            {socialLinks.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#F5F7FF]/10 bg-[#0A0E1B] text-[#A8B2CF] transition-colors hover:border-[#00D9FF]/40 hover:text-[#F5F7FF]"
              >
                <SocialIcon id={link.id} className="h-4 w-4" />
              </a>
            ))}

            <a
              href="#home"
              aria-label="Back to top"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#F5F7FF]/10 bg-[#0A0E1B] text-[#A8B2CF] transition-colors hover:border-[#00D9FF]/40 hover:text-[#F5F7FF]"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-[#F5F7FF]/8 pt-6 text-xs text-[#7682A4] sm:flex-row sm:items-center">
          <p>
            &copy; {year} {SITE_CONFIG.name}. Built for{' '}
            <span className="font-mono-tech text-[#9AA6C6]">falkenbeast.in</span>.
          </p>
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="font-mono-tech transition-colors hover:text-[#00D9FF]"
          >
            {SITE_CONFIG.email}
          </a>
        </div>
      </div>
    </footer>
  );
};
