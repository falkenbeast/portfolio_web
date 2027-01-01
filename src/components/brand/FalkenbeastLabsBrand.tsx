import React from 'react';
import { FALKENBEAST_LABS_ASSETS } from '../../config/assets';

interface FalkenbeastLabsBrandProps {
  /**
   * - `showcase`: Large prominent official main logo for the dedicated studio section
   * - `full`: Official full main logo for cards (e.g. About affiliation card)
   * - `inline`: Compact affiliation badge for project cards / modals
   * - `footer`: Restrained official main logo lockup for the site footer
   */
  variant?: 'showcase' | 'full' | 'inline' | 'footer';
  className?: string;
}

/**
 * Displays the official Falkenbeast Labs brand artwork from `public/brand/falkenbeast-labs/`,
 * preserving original artwork, transparency, colors, and exact 1080x360 (3:1) aspect ratio.
 */
export const FalkenbeastLabsBrand: React.FC<FalkenbeastLabsBrandProps> = ({
  variant = 'full',
  className = '',
}) => {
  if (variant === 'showcase') {
    return (
      <img
        src={FALKENBEAST_LABS_ASSETS.mainLogo}
        alt="Falkenbeast Labs — A Digital Products Studio"
        width={1080}
        height={360}
        className={`block h-auto w-full max-w-[680px] object-contain ${className}`}
      />
    );
  }

  if (variant === 'full') {
    return (
      <img
        src={FALKENBEAST_LABS_ASSETS.mainLogo}
        alt="Falkenbeast Labs — A Digital Products Studio"
        width={1080}
        height={360}
        className={`block h-auto w-full max-w-[280px] object-contain sm:max-w-[320px] ${className}`}
        loading="lazy"
      />
    );
  }

  if (variant === 'footer') {
    return (
      <img
        src={FALKENBEAST_LABS_ASSETS.mainLogo}
        alt="Falkenbeast Labs — A Digital Products Studio"
        width={1080}
        height={360}
        className={`block h-auto w-[176px] max-w-full object-contain opacity-95 sm:w-[196px] ${className}`}
        loading="lazy"
      />
    );
  }

  // inline affiliation badge for project cards / modals
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-[#F5F7FF]/12 bg-[#0A0E1B]/90 px-3 py-1 text-xs font-medium text-[#DCE3F5] ${className}`}
    >
      <img
        src={FALKENBEAST_LABS_ASSETS.icon}
        alt=""
        width={18}
        height={18}
        className="h-4 w-4 shrink-0 rounded-[3px] object-contain"
        aria-hidden="true"
      />
      <span>Falkenbeast Labs</span>
    </span>
  );
};
