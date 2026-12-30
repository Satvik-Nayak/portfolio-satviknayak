"use client";

import { isGitHubPages, publicAsset } from "@/lib/hosting";
import Link from "next/link";
import { ArrowRight, Download, Github, Linkedin, Mail, MapPin, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { CinematicStage, MaskedWords } from "@/components/ui/cinematic-stage";

const images = ["/images/projects/flexifit.jpg", "/images/projects/sntech.jpg", "/images/projects/divine-nest.webp"].map(publicAsset);
const scenes = ["AI & software", "Full-stack web development", "Live web projects"];
const portrait = publicAsset(siteConfig.profileImagePath);
const knownPortrait = /satvik-(studio-)?hero\.jpg$/.test(siteConfig.profileImagePath);

export function HeroSection() {
  return (
    <section id="home" aria-labelledby="portfolio-hero-title">
      <CinematicStage images={images} sceneNames={scenes} variant="portfolio">
        <p className="cine-eyebrow"><span className="cine-live-dot" />{siteConfig.openToWorkText}</p>
        <div className="cine-visual">
          <h1 className="cine-heading" id="portfolio-hero-title" aria-label={siteConfig.name} data-sequence-title>
            <MaskedWords text={siteConfig.name} />
          </h1>
          <div className={`cine-portrait ${knownPortrait ? "cine-portrait--masked" : "cine-portrait--custom"}`} data-sequence-parallax>
            {/* The original profile image is clipped in CSS; no generated likeness. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={portrait} alt={siteConfig.name + " — " + siteConfig.designation} width="819" height="1024" fetchPriority="high" />
          </div>
          <div className="cine-meta" aria-hidden="true">CSE &apos;{siteConfig.graduationYear.slice(-2)}<br />BENGALURU / REMOTE</div>
        </div>
        <div className="cine-bottom">
          <div>
            <p className="cine-role">{siteConfig.designation}</p>
            <p className="cine-description">{siteConfig.hero.description}</p>
          </div>
          <div>
            <div className="cine-actions">
              <Link href="/#projects" className="cine-action cine-action--primary" data-magnetic><span data-magnetic-inner>Explore projects <ArrowRight size={17} /></span></Link>
              <Link href="/#resume" className="cine-action" data-magnetic><span data-magnetic-inner><Download size={16} /> {isGitHubPages ? "View resume" : "Download resume"}</span></Link>
              <Link href="/#contact" className="cine-action" data-magnetic><span data-magnetic-inner>Hire me <ArrowRight size={15} /></span></Link>
            </div>
            <div className="cine-social">
              <a href={siteConfig.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={16} /></a>
              <a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={16} /></a>
              <a href={`mailto:${siteConfig.email}`} aria-label="Email"><Mail size={16} /></a>
              <a href={siteConfig.links.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><MessageCircle size={16} /></a>
              <span className="inline-flex items-center gap-1"><MapPin size={13} />{siteConfig.location}</span>
            </div>
          </div>
        </div>
      </CinematicStage>
    </section>
  );
}
