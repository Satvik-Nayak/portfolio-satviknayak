"use client";

import { isGitHubPages, publicAsset } from "@/lib/hosting";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { ParticleField } from "@/components/ui/motion-effects";

function useTypingCycle(words: readonly string[]) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[index] ?? "";
    if (!deleting && subIndex === current.length) {
      const pause = setTimeout(() => setDeleting(true), 1500);
      return () => clearTimeout(pause);
    }
    if (deleting && subIndex === 0) {
      setDeleting(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const speed = deleting ? 32 : 58;
    const timer = setTimeout(() => {
      setSubIndex((prev) => prev + (deleting ? -1 : 1));
    }, speed);

    return () => clearTimeout(timer);
  }, [subIndex, index, deleting, words]);

  return words[index].slice(0, subIndex);
}

export function HeroSection() {
  const typedText = useTypingCycle(siteConfig.hero.typingRoles);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16"
    >
      {/* Animated Tech Grid & Mesh Glows */}
      <div className="pointer-events-none absolute inset-0 bg-tech-grid" />
      <div className="pointer-events-none absolute -left-32 top-16 h-96 w-96 rounded-full bg-cyan-500/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-[28rem] w-[28rem] rounded-full bg-purple-600/20 blur-[130px]" />
      <ParticleField />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Copy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7"
        >
          {/* Open to Work Indicator */}
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-300">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            <span>Open to Work · Software Engineer / GET (Bengaluru &amp; Remote)</span>
          </div>

          <p className="font-mono text-sm font-medium text-cyan-600 dark:text-cyan-400">
            {siteConfig.hero.greeting}
          </p>

          <h1 className="mt-2 font-display text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            <span className="text-gradient">SATVIK NAYAK</span>
          </h1>

          {/* Typing Cycle */}
          <div className="mt-4 flex min-h-[2.25rem] items-center gap-2 font-display text-xl font-semibold text-slate-800 sm:text-2xl dark:text-slate-100">
            <span>{typedText}</span>
            <span
              aria-hidden="true"
              className="inline-block h-6 w-[2.5px] animate-pulse bg-cyan-400"
            />
          </div>

          <p className="mt-4 font-display text-lg font-medium text-blue-600 sm:text-xl dark:text-cyan-300">
            &ldquo;{siteConfig.hero.tagline}&rdquo;
          </p>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {siteConfig.hero.description}
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition hover:-translate-y-0.5 hover:opacity-95"
            >
              <span>Explore My Projects</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/#resume"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-800 backdrop-blur transition hover:border-cyan-500 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100"
            >
              <Download className="h-4 w-4 text-cyan-500" />
              <span>{isGitHubPages ? "View Resume" : "Download Resume"}</span>
            </Link>

            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-purple-500/40 bg-purple-500/10 px-5 py-3 text-sm font-semibold text-purple-700 transition hover:bg-purple-500/20 dark:text-purple-300"
            >
              <Sparkles className="h-4 w-4" />
              <span>Hire Me</span>
            </Link>

            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 transition hover:text-cyan-500 dark:text-slate-300"
            >
              <span>Contact Me</span>
            </Link>
          </div>

          {/* Social & Location Row */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2.5">
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300/80 bg-white/70 text-slate-700 transition hover:-translate-y-0.5 hover:border-cyan-500 hover:text-cyan-500 dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-200"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300/80 bg-white/70 text-slate-700 transition hover:-translate-y-0.5 hover:border-cyan-500 hover:text-cyan-500 dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-200"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                aria-label="Send Email"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300/80 bg-white/70 text-slate-700 transition hover:-translate-y-0.5 hover:border-cyan-500 hover:text-cyan-500 dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-200"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Chat"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300/80 bg-white/70 text-slate-700 transition hover:-translate-y-0.5 hover:border-emerald-500 hover:text-emerald-500 dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-200"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>

            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-cyan-500" />
              {siteConfig.location}
            </span>
          </div>
        </motion.div>

        {/* Right 3D / Futuristic Profile Photo Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="lg:col-span-5"
        >
          <div className="relative mx-auto max-w-md">
            {/* Animated Gradient Halo */}
            <div className="animate-gradient-x absolute -inset-1 rounded-[28px] bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-[length:200%_200%] opacity-60 blur-lg" />

            <div className="glass-card relative rounded-[26px] p-5 shadow-2xl">
              {/* Futuristic Animated Border around Profile Image */}
              <div className="animate-gradient-x relative overflow-hidden rounded-2xl bg-gradient-to-tr from-cyan-400 via-blue-500 to-purple-600 bg-[length:200%_200%] p-[2px]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[14px] bg-[#070b18]">
                  <Image
                    src={publicAsset(siteConfig.profileImagePath)}
                    alt="Satvik Nayak — Software Developer & Founder of SN Tech Solutions"
                    fill
                    priority
                    className="object-cover object-center"
                  />
                </div>
              </div>

              {/* Compact Identity Strip */}
              <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-slate-200/70 bg-white/60 p-3.5 dark:border-slate-800 dark:bg-slate-900/60">
                <div>
                  <p className="font-display text-sm font-bold">
                    {siteConfig.designation}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {siteConfig.companyName} · Est. 2023
                  </p>
                </div>
                <span className="rounded-lg bg-cyan-500/15 px-2.5 py-1 font-mono text-xs font-semibold text-cyan-600 dark:text-cyan-300">
                  CSE &apos;26
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
