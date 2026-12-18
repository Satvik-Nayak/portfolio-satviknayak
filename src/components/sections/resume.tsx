"use client";

import { isGitHubPages, publicAsset } from "@/lib/hosting";
import React from "react";
import Link from "next/link";
import { Download, Eye, FileText, Printer } from "lucide-react";
import { siteConfig } from "@/config/site";
import { skillCategories } from "@/config/skills";
import { projects } from "@/config/projects";
import { experiences } from "@/config/experience";
import { SectionHeading } from "@/components/ui/section-heading";

export function ResumeSection() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="resume" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="08 / ATS Digital Resume"
            title="Curriculum Vitae & Candidate Summary"
            description="View or print my résumé for Software Engineer and Graduate Engineer Trainee roles."
            className="mb-6"
          />

          <div className="no-print mb-10 flex flex-wrap gap-2.5">
            <Link
              href="/resume"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-4 py-2.5 text-xs font-semibold transition hover:border-cyan-500 dark:border-slate-700 dark:bg-slate-900/80"
            >
              <Eye className="h-4 w-4 text-cyan-500" />
              <span>View Resume</span>
            </Link>
            {!isGitHubPages && (
              <a
                href={publicAsset(siteConfig.resumePdfPath)}
                download
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-blue-500/20 transition hover:opacity-95"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume PDF</span>
              </a>
            )}
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-4 py-2.5 text-xs font-semibold transition hover:border-cyan-500 dark:border-slate-700 dark:bg-slate-900/80"
            >
              <Printer className="h-4 w-4 text-cyan-500" />
              <span>Print Resume</span>
            </button>
          </div>
        </div>

        {/* ATS Resume Sheet Preview */}
        <div className="glass-card print-reset rounded-3xl p-7 sm:p-10">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200/80 pb-6 dark:border-slate-800">
            <div>
              <h3 className="font-display text-2xl font-bold">{siteConfig.name}</h3>
              <p className="mt-1 text-sm font-medium text-cyan-600 dark:text-cyan-400">
                {siteConfig.professionalTitle}
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {siteConfig.location} · Preferred: {siteConfig.preferredJobLocations.join(" / ")}
              </p>
            </div>
            <div className="space-y-1 text-xs text-slate-600 sm:text-right dark:text-slate-300">
              <p>{siteConfig.email}</p>
              <p>{siteConfig.phone}</p>
              <p>linkedin.com/in/satvikankola · github.com/Satvik-Nayak</p>
            </div>
          </div>

          <div className="mt-6 grid gap-8 lg:grid-cols-2">
            <div className="space-y-6">
              <div>
                <h4 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                  <FileText className="h-3.5 w-3.5" />
                  Career Objective
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Computer Science and Engineering (2026) student and technology entrepreneur seeking Software Engineer, Software Developer, or Graduate Engineer Trainee roles in Bengaluru or remote teams to build scalable full-stack and AI-powered applications.
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                  Education
                </h4>
                {siteConfig.education.map((edu) => (
                  <div key={edu.degree} className="mt-2 text-sm">
                    <p className="font-semibold">{edu.degree}</p>
                    <p className="text-slate-600 dark:text-slate-300">
                      {edu.institution} ({edu.university}) · {edu.duration}
                    </p>
                  </div>
                ))}
              </div>

              <div>
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                  Entrepreneurial &amp; Internship Experience
                </h4>
                <div className="mt-2 space-y-3 text-sm">
                  {experiences.map((exp) => (
                    <div key={exp.id}>
                      <p className="font-semibold">
                        {exp.role} — {exp.organization}{" "}
                        <span className="font-normal text-slate-500">({exp.duration})</span>
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        {exp.responsibilities.slice(0, 2).join(" ")}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                  Technical Skills
                </h4>
                <div className="mt-2 space-y-2 text-xs text-slate-600 dark:text-slate-300">
                  {skillCategories.slice(0, 7).map((cat) => (
                    <p key={cat.id}>
                      <strong className="text-slate-800 dark:text-slate-100">{cat.title}:</strong>{" "}
                      {cat.items.map((i) => i.name).join(", ")}
                    </p>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                  Key Projects
                </h4>
                <ul className="mt-2 space-y-2 text-sm">
                  {projects.map((p) => (
                    <li key={p.slug}>
                      <p className="font-semibold">{p.title}</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        {p.techStack.join(", ")} — {p.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {!isGitHubPages && (
            <p className="no-print mt-6 border-t border-slate-200/80 pt-4 font-mono text-[11px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
              Configurable PDF path: <code>{siteConfig.resumePdfPath}</code> (place your exported PDF at{" "}
              <code>public{siteConfig.resumePdfPath}</code> or update <code>siteConfig.resumePdfPath</code> in{" "}
              <code>src/config/site.ts</code>).
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
