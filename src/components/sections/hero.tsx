"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { publicAsset } from "@/lib/hosting";
import { siteConfig } from "@/config/site";

export function HeroSection() {
  const socials = [
    { label: "LinkedIn", href: siteConfig.links.linkedin, Icon: Linkedin },
    { label: "GitHub", href: siteConfig.links.github, Icon: Github },
    { label: "Email", href: `mailto:${siteConfig.email}`, Icon: Mail },
    { label: "WhatsApp", href: siteConfig.links.whatsapp, Icon: MessageCircle },
  ];
  return (
    <section id="home" className="pf-hero">
      <div className="pf-hero-grid mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="pf-hero-copy">
          <p className="pf-kicker"><span className="pf-availability-dot" />{siteConfig.openToWorkText}</p>
          <h1>{siteConfig.name}</h1>
          <p className="pf-role">{siteConfig.designation}</p>
          <p className="pf-hero-description">{siteConfig.hero.description}</p>
          <div className="pf-actions">
            <Link href="/#projects" className="pf-primary">View projects <ArrowRight size={18} aria-hidden="true" /></Link>
            <Link href="/resume" className="pf-secondary"><Download size={17} aria-hidden="true" /> Resume</Link>
          </div>
          <div className="pf-socials">
            {socials.map(({label, href, Icon}) => <a key={label} href={href} target={label === "Email" ? undefined : "_blank"} rel={label === "Email" ? undefined : "noopener noreferrer"} aria-label={label}><Icon size={16} aria-hidden="true" />{label}</a>)}
          </div>
          <p className="pf-location">{siteConfig.location}</p>
        </div>
        <div className="pf-portrait">
          <div className="pf-portrait-image">
            <Image src={publicAsset(siteConfig.profileImagePath)} alt={siteConfig.name} fill priority sizes="(max-width: 768px) 60vw, 330px" className="object-cover object-center" />
          </div>
          <div className="pf-photo-caption"><span>{siteConfig.name}</span><span>CSE graduate · {siteConfig.graduationYear}</span></div>
        </div>
      </div>
    </section>
  );
}
