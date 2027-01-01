import React from 'react';
import { Github, Linkedin, Instagram, Facebook, ExternalLink } from 'lucide-react';
import type { SocialPlatformId } from '../../config/social';

interface SocialIconProps {
  id: SocialPlatformId;
  className?: string;
}

export const SocialIcon: React.FC<SocialIconProps> = ({ id, className = 'h-4 w-4' }) => {
  switch (id) {
    case 'github':
      return <Github className={className} aria-hidden="true" />;
    case 'linkedin':
      return <Linkedin className={className} aria-hidden="true" />;
    case 'instagram':
      return <Instagram className={className} aria-hidden="true" />;
    case 'facebook':
      return <Facebook className={className} aria-hidden="true" />;
    default:
      return <ExternalLink className={className} aria-hidden="true" />;
  }
};
