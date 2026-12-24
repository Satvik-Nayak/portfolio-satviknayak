"use client";

import { publicAsset } from "@/lib/hosting";
import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ExternalLink,
  Github,
  Search,
} from "lucide-react";
import { projects } from "@/config/projects";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

const FILTER_OPTIONS = ["All", ...Array.from(new Set(projects.flatMap((project) => project.filterTags))).filter((tag) => tag !== "All")];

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
    <section id="projects" className="pf-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow=""
          title="Selected projects"
          description="Software and client websites. Explore the case studies, source code and published demos."
        />

        {/* Search & Filter Controls */}
        <div className="pf-project-controls mb-8 flex flex-col gap-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
            {FILTER_OPTIONS.map((tag) => (
              <button
                key={tag}
                type="button"
                aria-pressed={selectedFilter === tag}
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

          <div className="relative w-full max-w-lg">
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
          <div className="pf-project-list">
            {filteredProjects.map((project, idx) => (
              <article
                key={project.slug}

                className="pf-project-row"
              >
                {/* Thumbnail */}
                <div className="pf-project-image relative overflow-hidden bg-slate-950">
                  <Image
                    src={publicAsset(project.thumbnailPath)}
                    alt={`${project.title} preview`}
                    fill
                    className="object-cover" sizes="(max-width: 767px) 100vw, 40vw"
                  />
                </div>

                {/* Body */}
                <div className="pf-project-copy">
                  <p className="pf-project-category">{project.category}</p>
                  <h3 className="font-display text-2xl font-semibold">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <p className="pf-project-tech">{project.techStack.join(" · ")}</p>
                  {!!project.additionalTech?.length && <p className="pf-explored">Explored: {project.additionalTech.join(", ")}</p>}

                  {/* Action Buttons */}
                  <div className="mt-5 flex flex-wrap items-center gap-2.5">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="pf-primary"
                    >
                      <span>Case Study</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pf-secondary"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                    ) : null}

                    {project.liveDemoUrl ? (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pf-secondary"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Live Website</span>
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
