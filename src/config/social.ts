export type SocialPlatformId = 'github' | 'linkedin' | 'instagram' | 'facebook';

export interface SocialLinkConfig {
  id: SocialPlatformId;
  label: string;
  /**
   * Set to the full public profile URL (https://...) once ready.
   * Leave as `null` to keep the link hidden across the entire site.
   */
  url: string | null;
  /** Show as secondary link in the hero when configured. */
  showInHero?: boolean;
}

/**
 * Centralized social profile links.
 * All four verified profile URLs are configured below and automatically
 * render wherever social links are displayed (hero, contact, and footer).
 */
export const SOCIAL_LINKS: readonly SocialLinkConfig[] = [
  {
    id: 'github',
    label: 'GitHub',
    url: 'https://github.com/falkenbeast',
    showInHero: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/ayush-srivastava-825767287/',
    showInHero: true,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    url: 'https://www.instagram.com/falkenbeast/',
    showInHero: true,
  },
  {
    id: 'facebook',
    label: 'Facebook',
    url: 'https://www.facebook.com/share/1DrJjitEDT/',
    showInHero: true,
  },
];

function isValidHttpUrl(value: string | null): value is string {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function getConfiguredSocialLinks(): (SocialLinkConfig & { url: string })[] {
  return SOCIAL_LINKS.filter(
    (link): link is SocialLinkConfig & { url: string } => isValidHttpUrl(link.url),
  );
}

export function getHeroSocialLinks(): (SocialLinkConfig & { url: string })[] {
  return getConfiguredSocialLinks().filter((link) => Boolean(link.showInHero));
}

export function getPendingSocialPlatforms(): string[] {
  return SOCIAL_LINKS.filter((link) => !isValidHttpUrl(link.url)).map((link) => link.label);
}
