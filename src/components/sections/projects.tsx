"use client";

import { publicAsset } from "@/lib/hosting";
import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ExternalLink,
  Github,
  Search,
  Sparkles,
} from "lucide-react";
import { projects } from "@/config/projects";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const FILTER_OPTIONS = ["All", "AI", "Full-Stack", "Software", "Database", "Business"];

export function ProjectsSection() {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [query, setQuery] = useState("");

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const matchesFilter =
        selectedFilter === "All" || p.filterTags.includes(selectedFilter);
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.techStack.some((t) => t.toLowerCase().includes(q));
      return matchesFilter && matchesQuery;
    });
  }, [selectedFilter, query]);

  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="05 / Featured Projects"
          title="Selected Engineering & Digital Products"
          description="Practical full-stack, database, AI-powered, and business web solutions with honest documentation and configurable links."
        />

        {/* Search & Filter Controls */}
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
            {FILTER_OPTIONS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedFilter(tag)}
                className={cn(
                  "rounded-full px-4 py-2 text-xs font-semibold transition",
                  selectedFilter === tag
                    ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-blue-500/20"
                    : "border border-slate-300 bg-white/70 text-slate-700 hover:border-cyan-500 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300"
                )}
              >
                {tag}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects or tech..."
              aria-label="Search projects"
              className="w-full rounded-xl border border-slate-300 bg-white/80 py-2.5 pl-10 pr-4 text-sm text-slate-800 placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100"
            />
          </div>
        </div>

        {/* Project Grid */}
        {filteredProjects.length === 0 ? (
          <div className="glass-card rounded-2xl p-10 text-center text-sm text-slate-500 dark:text-slate-400">
            No projects matched &ldquo;{query}&rdquo;. Clear the search or select &ldquo;All&rdquo;.
          </div>
        ) : (
          <div className="grid gap-7 lg:grid-cols-2">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="glass-card group flex flex-col overflow-hidden rounded-3xl transition hover:-translate-y-1 hover:border-cyan-500/40"
              >
                {/* Thumbnail */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-950">
                  <Image
                    src={publicAsset(project.thumbnailPath)}
                    alt={`${project.title} preview`}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute left-4 top-4">
                    <Badge variant="cyan" className="backdrop-blur-md">
                      {project.category}
                    </Badge>
                  </div>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="font-display text-2xl font-bold">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.description}
                  </p>

                  {/* Highlights */}
                  <ul className="mt-4 grid gap-1.5 sm:grid-cols-2">
                    {project.highlights.slice(0, 4).map((hl) => (
                      <li
                        key={hl}
                        className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400"
                      >
                        <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-500" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Stack */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <Badge key={tech} variant="default" className="text-[11px]">
                        {tech}
                      </Badge>
                    ))}
                    {project.additionalTech?.map((tech) => (
                      <Badge key={tech} variant="purple" className="text-[11px]">
                        {tech} (Explored)
                      </Badge>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-slate-200/80 pt-5 dark:border-slate-800">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-blue-500/20 transition hover:opacity-95"
                    >
                      <span>Case Study</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-semibold transition hover:border-cyan-500 dark:border-slate-700"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                    ) : (
                      <span
                        title="Configure githubUrl in src/config/projects.ts"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-slate-300 px-3.5 py-2 text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>Repo Link Configurable</span>
                      </span>
                    )}

                    {project.liveDemoUrl ? (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-3.5 py-2 text-xs font-semibold text-cyan-600 transition hover:bg-cyan-500/20 dark:text-cyan-300"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Live Website</span>
                      </a>
                    ) : (
                      <span
                        title="Configure liveDemoUrl in src/config/projects.ts"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-slate-300 px-3.5 py-2 text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Demo Link Configurable</span>
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
