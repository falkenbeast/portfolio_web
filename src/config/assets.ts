/**
 * Centralized brand asset registry.
 *
 * Only reference files that actually exist in `public/`.
 * Portfolio-wide favicon & branding use the official Falkenbeast Labs assets.
 */

export const TRAINTRACK_ASSETS = {
  /**
   * Served from `/brand/traintrack/` instead of `/traintrack/` because the live
   * TrainTrack application is mounted at `https://falkenbeast.in/traintrack/`
   * behind a Cloudflare Worker that intercepts all `/traintrack/*` requests.
   */
  /** Full transparent logo lockup (1500x1120 PNG — emblem + TrainTrack + by Falkenbeast Labs) */
  fullLogo: '/brand/traintrack/traintrack-logo.png',
  /** Vector railway emblem icon (256x256 viewBox SVG) */
  emblemSvg: '/brand/traintrack/favicon.svg',
  /** High-res square app emblem (192x192 PNG) */
  icon192: '/brand/traintrack/icon-192.png',
  /** Social preview artwork (1200x630 PNG) — visual use only, never site-wide portfolio OG */
  ogArtwork: '/brand/traintrack/og-image.png',
} as const;

export const FALKENBEAST_LABS_ASSETS = {
  /** Official full logo artwork (1080x360 PNG — exact supplied brand lockup) */
  mainLogo: '/brand/falkenbeast-labs/main-logo.png',
  /** Compact FBL + wave square icon (192x192 PNG) */
  icon: '/brand/falkenbeast-labs/icon-192.png',
  /** Compact vector icon (SVG) */
  iconSvg: '/brand/falkenbeast-labs/favicon.svg',
  /** Social preview artwork (1200x630 PNG) — visual use only, never site-wide portfolio OG */
  ogArtwork: '/brand/falkenbeast-labs/og-image.png',
  /** Dotted cyan/white/red wave source artwork (780x74 PNG) */
  waveSource: '/brand/falkenbeast-labs/brand-wave-source.png',
} as const;
