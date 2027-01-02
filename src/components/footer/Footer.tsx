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
    <footer className="relative z-10 border-t border-[#C8C8C8]/12 bg-[#050505]/95 px-4 py-12 backdrop-blur-md sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          {/* Developer identity + understated Falkenbeast Labs wordmark */}
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-[#C8C8C8]/16 bg-[#090909] text-[11px] font-bold text-[#EEEEEE] font-mono-tech">
                <span
                  className="pointer-events-none absolute inset-x-1.5 bottom-0 h-[1.5px] rounded-full bg-[#C8102E]"
                  aria-hidden="true"
                />
                {SITE_CONFIG.monogram}
              </span>
              <div>
                <p className="text-sm font-semibold text-[#EEEEEE]">
                  {SITE_CONFIG.name}{' '}
                  <span className="font-normal text-[#9A9A9A]">({SITE_CONFIG.alias})</span>
                </p>
                <p className="text-xs text-[#8A8A8A]">{SITE_CONFIG.title}</p>
              </div>
            </div>

            <div className="mt-4 border-t border-[#C8C8C8]/[0.08] pt-3">
              <FalkenbeastLabsBrand variant="footer" />
            </div>
          </div>

          {/* Quick links */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#A8A8A8]">
            {SITE_CONFIG.navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="transition-colors hover:text-[#EEEEEE]"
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
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#C8C8C8]/14 bg-[#090909] text-[#C8C8C8] transition-colors hover:border-[#C8102E]/60 hover:text-[#EEEEEE]"
              >
                <SocialIcon id={link.id} className="h-4 w-4" />
              </a>
            ))}

            <a
              href="#home"
              aria-label="Back to top"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#C8C8C8]/14 bg-[#090909] text-[#C8C8C8] transition-colors hover:border-[#C8102E]/60 hover:text-[#EEEEEE]"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-[#C8C8C8]/10 pt-6 text-xs text-[#8A8A8A] sm:flex-row sm:items-center">
          <p>
            &copy; {year} {SITE_CONFIG.name}. Built for{' '}
            <span className="font-mono-tech text-[#C8C8C8]">falkenbeast.in</span>.
          </p>
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="font-mono-tech transition-colors hover:text-[#FF3030]"
          >
            {SITE_CONFIG.email}
          </a>
        </div>
      </div>
    </footer>
  );
};
