"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Code2, Sparkles } from "lucide-react";
import { skillCategories, type SkillUsageType } from "@/config/skills";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

function TechLogo({ slug, name }: { slug?: string; name: string }) {
  const [errored, setErrored] = useState(false);

  if (!slug || errored) {
    return (
      <span className="flex h-5 w-5 items-center justify-center rounded bg-cyan-500/15 text-cyan-500">
        <Code2 className="h-3.5 w-3.5" />
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://cdn.simpleicons.org/${slug}`}
      alt={`${name} logo`}
      width={18}
      height={18}
      loading="lazy"
      onError={() => setErrored(true)}
      className="h-[18px] w-[18px] object-contain dark:brightness-110"
    />
  );
}

export function SkillsSection() {
  const [filter, setFilter] = useState<"all" | SkillUsageType>("all");

  return (
    <section id="skills" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="02 / Technical Skills"
            title="Engineering Stack & Capabilities"
            description="Clear separation between technologies applied directly in projects and areas currently being explored."
            className="mb-6"
          />

          <div
            className="mb-10 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter skills by experience type"
          >
            {[
              { id: "all", label: "All Technologies" },
              { id: "project", label: "Used in Projects" },
              { id: "learning", label: "Currently Learning" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id as "all" | SkillUsageType)}
                className={cn(
                  "rounded-full px-4 py-2 text-xs font-semibold transition",
                  filter === tab.id
                    ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-blue-500/20"
                    : "border border-slate-300 bg-white/70 text-slate-700 hover:border-cyan-500 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, idx) => {
            const visibleItems = category.items.filter(
              (item) => filter === "all" || item.usage === filter
            );
            if (visibleItems.length === 0) return null;

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="glass-card flex flex-col rounded-2xl p-6 transition hover:-translate-y-1 hover:border-cyan-500/40"
              >
                <h3 className="font-display text-lg font-bold">
                  {category.title}
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {category.subtitle}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {visibleItems.map((skill) => (
                    <div
                      key={`${category.id}-${skill.name}`}
                      className={cn(
                        "inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium transition",
                        skill.usage === "learning"
                          ? "border-purple-500/30 bg-purple-500/10 text-purple-700 dark:text-purple-200"
                          : "border-slate-200/80 bg-white/80 text-slate-800 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-200"
                      )}
                    >
                      <TechLogo slug={skill.iconSlug} name={skill.name} />
                      <span>{skill.name}</span>
                      {skill.usage === "learning" ? (
                        <span
                          title="Currently exploring / learning"
                          className="inline-flex items-center gap-0.5 rounded bg-purple-500/20 px-1.5 py-0.5 font-mono text-[10px] text-purple-600 dark:text-purple-300"
                        >
                          <Sparkles className="h-2.5 w-2.5" />
                          Learning
                        </span>
                      ) : null}
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
