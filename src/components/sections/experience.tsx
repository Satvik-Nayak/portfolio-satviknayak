"use client";

import { publicAsset } from "@/lib/hosting";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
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
    <section id="experience" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="04 / Experience & Learning"
          title="Software Engineering & Practical Experience"
          description="Independent software development, client-facing web application delivery and hands-on internship experience."
        />

        {/* Experience Timeline */}
        <div className="relative space-y-8 pl-8 before:absolute before:bottom-4 before:left-3 before:top-4 before:w-[2px] before:bg-gradient-to-b before:from-cyan-400 before:via-blue-500 before:to-purple-600">
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="relative"
            >
              <span className="absolute -left-[27px] top-8 flex h-5 w-5 items-center justify-center rounded-full border-2 border-cyan-400 bg-[#05070e]">
                <span className="h-2 w-2 rounded-full bg-cyan-400" />
              </span>

              <div className="glass-card rounded-3xl p-7 sm:p-8">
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
            </motion.div>
          ))}
        </div>

        {/* Workshops and Professional Learning */}
        <div className="mt-16">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="flex items-center gap-2 font-display text-2xl font-bold">
                <GraduationCap className="h-6 w-6 text-cyan-500" />
                Workshops &amp; Professional Learning
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Technical workshops and structured learning tracks.
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {workshopsAndLearning.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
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
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
