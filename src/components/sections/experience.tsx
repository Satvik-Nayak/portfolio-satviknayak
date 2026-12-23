"use client";

import { publicAsset } from "@/lib/hosting";
import React from "react";
import Image from "next/image";
import {
  Briefcase,
  Building2,
  Calendar,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { experiences, workshopsAndLearning } from "@/config/experience";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";

export function ExperienceSection() {
  return (
    <section id="experience" className="pf-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow=""
          title="Internship experience"
          
        />

        {/* Experience Timeline */}
        <div className="space-y-5">
          {experiences.map((exp, idx) => (
            <div
              key={exp.id}

              className="relative"
            >

              <div className="pf-record">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <Badge variant={exp.type === "Entrepreneurship" ? "cyan" : "purple"}>
                        {exp.type === "Entrepreneurship" ? (
                          <Building2 className="h-3 w-3" />
                        ) : (
                          <Briefcase className="h-3 w-3" />
                        )}
                        {exp.type === "Entrepreneurship" ? "Independent Development" : exp.type}
                      </Badge>
                    </div>

                    <h3 className="font-display text-2xl font-bold">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-base font-semibold text-cyan-600 dark:text-cyan-400">
                      {exp.organization}
                    </p>
                  </div>

                  <div className="flex flex-col items-start gap-1.5 sm:items-end">
                    <Badge variant="outline">
                      <Calendar className="h-3 w-3" />
                      {exp.duration}
                    </Badge>
                    {exp.location && (
                      <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                        <MapPin className="h-3.5 w-3.5 text-cyan-500" />
                        {exp.location}
                      </span>
                    )}
                  </div>
                </div>

                <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {exp.responsibilities.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {exp.technologies && exp.technologies.length > 0 ? (
                  <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                    {exp.technologies.map((tech) => (
                      <Badge key={tech} variant="default">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          ))}
        </div>

        {/* Workshops and Professional Learning */}
        <div className="mt-10">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="flex items-center gap-2 font-display text-2xl font-bold">
                <GraduationCap className="h-6 w-6 text-cyan-500" />
                Workshops and learning
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {workshopsAndLearning.map((item, idx) => (
              <div
                key={item.id}

                className="glass-card flex flex-col overflow-hidden rounded-2xl"
              >
                {!item.certificateImagePlaceholder.includes("placeholder-certificate") && (
                  <div className="relative aspect-[16/10] w-full bg-slate-900">
                    <Image
                      src={publicAsset(item.certificateImagePlaceholder)}
                      alt={`${item.title} certificate`}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <Badge variant="cyan" className="w-fit">
                    {item.category}
                  </Badge>
                  <h4 className="mt-3 font-display text-lg font-bold">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">
                    {item.notes}
                  </p>
                  {(!item.issuingOrganizationPlaceholder.startsWith("[Editable:") || !item.datePlaceholder.startsWith("[Editable:")) && (
                    <div className="mt-auto space-y-1 border-t border-slate-200/80 pt-3 font-mono text-[11px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
                      {!item.issuingOrganizationPlaceholder.startsWith("[Editable:") && item.issuingOrganizationPlaceholder && <p>Issuer: {item.issuingOrganizationPlaceholder}</p>}
                      {!item.datePlaceholder.startsWith("[Editable:") && item.datePlaceholder && <p>Date: {item.datePlaceholder}</p>}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
