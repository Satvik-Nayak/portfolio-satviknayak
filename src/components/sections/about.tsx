"use client";

import { publicAsset } from "@/lib/hosting";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Award,
  BookOpen,
  Briefcase,
  Lightbulb,
  MapPin,
  Puzzle,
  Users,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";

const VALUE_ICONS = [
  Lightbulb,
  Puzzle,
  BookOpen,
  Briefcase,
  Users,
  Award,
];

export function AboutSection() {
  return (
    <section id="about" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="01 / About Me"
          title="Full-Stack Development & Software Engineering"
          description="Applying Computer Science fundamentals to production web applications and practical software delivery."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Biography Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="glass-card rounded-3xl p-7 sm:p-9 lg:col-span-7"
          >
            <div className="mb-5 flex flex-wrap items-center gap-2">
              <Badge variant="cyan">B.E. CSE (2026 Batch)</Badge>
              <Badge variant="purple">Independent Web Developer – SN Tech Solutions</Badge>
              <Badge variant="emerald">
                <MapPin className="h-3 w-3" />
                Bengaluru / Remote
              </Badge>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {siteConfig.about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7 border-t border-slate-200/80 pt-5 dark:border-slate-800">
              <p className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Target Roles
              </p>
              <div className="flex flex-wrap gap-2">
                {siteConfig.targetRoles.map((role) => (
                  <Badge key={role} variant="outline">
                    {role}
                  </Badge>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Core Values & Founder Portrait Column */}
          <div className="space-y-4 lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="glass-card overflow-hidden rounded-3xl p-3"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#070b18]">
                <Image
                  src={publicAsset(siteConfig.aboutImagePath)}
                  alt="Satvik Nayak — Computer Science Engineer & Founder of SN Tech Solutions"
                  fill
                  className="object-cover object-center"
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between gap-2 px-2 pb-1">
                <div>
                  <p className="font-display text-sm font-bold">
                    {siteConfig.name}
                  </p>
                  <p className="font-mono text-[11px] text-cyan-600 dark:text-cyan-400">
                    {siteConfig.designation} · {siteConfig.companyName}
                  </p>
                </div>
                <span className="rounded-lg bg-cyan-500/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-cyan-600 dark:text-cyan-300">
                  Full-Stack Developer
                </span>
              </div>
            </motion.div>

            <div className="grid gap-4 sm:grid-cols-2">
              {siteConfig.about.coreValues.map((val, idx) => {
                const Icon = VALUE_ICONS[idx % VALUE_ICONS.length];
                return (
                  <motion.div
                    key={val.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="glass-card group rounded-2xl p-5 transition hover:-translate-y-1 hover:border-cyan-500/40"
                  >
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/15 to-purple-500/15 text-cyan-600 dark:text-cyan-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-base font-bold">{val.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {val.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
        {siteConfig.galleryPaths.length > 0 && (
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {(siteConfig.galleryPaths as readonly string[]).map((path, idx) => (
              <a href={publicAsset(path)} key={path + idx} target="_blank" rel="noopener noreferrer" className="relative aspect-[4/3] overflow-hidden rounded-2xl glass-card">
                <Image src={publicAsset(path)} alt={`Portfolio gallery photo ${idx + 1}`} fill className="object-cover" />
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
