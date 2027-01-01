import React from 'react';
import { TRAINTRACK_ASSETS } from '../../config/assets';

interface TrainTrackLogoProps {
  /**
   * - `full`: Supplied full transparent lockup (`/brand/traintrack/traintrack-logo.png`, 1500x1120)
   * - `emblem`: Compact supplied vector railway emblem (`/brand/traintrack/favicon.svg`)
   */
  variant?: 'full' | 'emblem';
  className?: string;
}

/**
 * Renders the official TrainTrack brand artwork preserving original cyan-and-white
 * colors, transparency, and aspect ratio with zero cropping or distortion.
 */
export const TrainTrackLogo: React.FC<TrainTrackLogoProps> = ({
  variant = 'full',
  className = '',
}) => {
  if (variant === 'emblem') {
    return (
      <img
        src={TRAINTRACK_ASSETS.emblemSvg}
        alt="TrainTrack emblem"
        width={40}
        height={40}
        className={`block shrink-0 rounded-lg object-contain ${className}`}
      />
    );
  }

  return (
    <img
      src={TRAINTRACK_ASSETS.fullLogo}
      alt="TrainTrack — Your Interface to Indian Railways, by Falkenbeast Labs"
      width={1500}
      height={1120}
      className={`block h-auto w-full object-contain ${className}`}
    />
  );
};
