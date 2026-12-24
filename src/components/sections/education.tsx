"use client";

import React from "react";
import { Calendar, GraduationCap, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";

export function EducationSection() {
  return (
    <section id="education" className="pf-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow=""
          title="Education"
          
        />

        <div className="relative pl-8 before:absolute before:bottom-4 before:left-3 before:top-4 before:w-[2px] before:bg-gradient-to-b before:from-cyan-400 before:via-blue-500 before:to-purple-600">
          {siteConfig.education.map((edu) => (
            <div
              key={edu.degree}

              className="relative"
            >

              <div className="pf-record">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="mb-2 inline-flex items-center gap-2 text-cyan-600 dark:text-cyan-400">
                      <GraduationCap className="h-5 w-5" />
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                        Graduation Batch {edu.graduationBatch}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-bold sm:text-3xl">
                      {edu.degree}
                    </h3>
                    <p className="mt-2 text-base font-medium text-slate-700 dark:text-slate-200">
                      {edu.institution}
                    </p>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                      Affiliated to {edu.university}
                    </p>
                  </div>

                  <div className="flex flex-col items-start gap-2 sm:items-end">
                    <Badge variant="cyan">
                      <Calendar className="h-3.5 w-3.5" />
                      {edu.duration}
                    </Badge>
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                      <MapPin className="h-3.5 w-3.5 text-cyan-500" />
                      {edu.location}
                    </span>
                  </div>
                </div>

                <div className="mt-7 border-t border-slate-200/80 pt-6 dark:border-slate-800">
                  <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Relevant Areas of Study
                  </h4>
                  <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                    {edu.areasOfStudy.map((subject) => (
                      <div
                        key={subject}
                        className="rounded-xl border border-slate-200/80 bg-white/60 px-3.5 py-2.5 text-sm font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-200"
                      >
                        {subject}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
