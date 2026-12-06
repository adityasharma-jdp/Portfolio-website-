import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { HorizontalReelSection } from "@/components/sections/HorizontalReelSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { CertificatesSection } from "@/components/sections/CertificatesSection";
import { ProfilesSection } from "@/components/sections/ProfilesSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <HorizontalReelSection />
      <ProjectsSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <CertificatesSection />
      <ProfilesSection />
      <ContactSection />
    </>
  );
}
