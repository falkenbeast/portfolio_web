import React from 'react';
import { Navbar } from '../components/navigation/Navbar';
import { ScrollWaveJourney } from '../components/animations/ScrollWaveJourney';
import { ScrollProgressRail } from '../components/animations/ScrollProgressRail';
import { SectionTransition } from '../components/ui/SectionTransition';
import { HeroSection } from '../components/hero/HeroSection';
import { AboutSection } from '../components/about/AboutSection';
import { FalkenbeastLabsSection } from '../components/brand/FalkenbeastLabsSection';
import { SkillsSection } from '../components/skills/SkillsSection';
import { ProjectsSection } from '../components/projects/ProjectsSection';
import { ContactSection } from '../components/contact/ContactSection';
import { Footer } from '../components/footer/Footer';

export const HomePage: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-[#050711] text-[#F5F7FF]">
      {/* Single continuous scroll-driven canvas journey */}
      <ScrollWaveJourney />

      {/* Top scroll hairline + xl desktop chapter indicator */}
      <ScrollProgressRail />

      <Navbar />

      <main id="main-content" className="relative z-10">
        <HeroSection />
        <SectionTransition accent="gradient" />
        <AboutSection />
        <SectionTransition accent="cyan" />
        <FalkenbeastLabsSection />
        <SectionTransition accent="gradient" />
        <SkillsSection />
        <SectionTransition accent="magenta" />
        <ProjectsSection />
        <SectionTransition accent="gradient" />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
};
