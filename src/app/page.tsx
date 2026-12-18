import React from "react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/sections/hero";
import { AboutSection } from "@/components/sections/about";
import { SkillsSection } from "@/components/sections/skills";
import { EducationSection } from "@/components/sections/education";
import { ExperienceSection } from "@/components/sections/experience";
import { ProjectsSection } from "@/components/sections/projects";
import { CompanyAndServicesSection } from "@/components/sections/company-and-services";
import { ResumeSection } from "@/components/sections/resume";
import { GitHubActivitySection } from "@/components/sections/github-activity";
import { BlogTeaserSection } from "@/components/sections/blog-teaser";
import { ContactSection } from "@/components/sections/contact";
import {
  BackToTop,
  CursorGlow,
  Preloader,
  ScrollProgress,
} from "@/components/ui/motion-effects";

export default function HomePage() {
  return (
    <>
      <Preloader />
      <ScrollProgress />
      <CursorGlow />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <EducationSection />
        <ExperienceSection />
        <ProjectsSection />
        <CompanyAndServicesSection />
        <ResumeSection />
        <GitHubActivitySection />
        <BlogTeaserSection />
        <ContactSection />
      </main>
      <BackToTop />
      <Footer />
    </>
  );
}
