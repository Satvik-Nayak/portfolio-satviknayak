import React from "react";
import { siteConfig } from "@/config/site";
import { homeTitle, homeDescription, pageMetadata, pageUrl, personId, websiteId, profileImageUrl } from "@/lib/seo";

export const metadata = pageMetadata(homeTitle, homeDescription);

const profileJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": pageUrl() + "#profile",
      url: pageUrl(),
      name: homeTitle,
      description: homeDescription,
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": personId },
    },
    {
      "@type": "Person",
      "@id": personId,
      name: siteConfig.name,
      url: pageUrl(),
      image: profileImageUrl,
      description: homeDescription,
      jobTitle: siteConfig.designation,
      alumniOf: { "@type": "CollegeOrUniversity", name: siteConfig.education[0].institution },
      address: { "@type": "PostalAddress", addressLocality: "Ankola", addressRegion: "Karnataka", addressCountry: "IN" },
      sameAs: [siteConfig.links.linkedin, siteConfig.links.github],
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      name: "Satvik Nayak Portfolio",
      url: pageUrl(),
      publisher: { "@id": personId },
      inLanguage: "en-IN",
    },
  ],
};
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd).replace(/</g, "\\u003c") }} />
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
