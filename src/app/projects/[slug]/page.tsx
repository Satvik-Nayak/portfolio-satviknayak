import { publicAsset } from "@/lib/hosting";
import React from "react";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  ExternalLink,
  Github,
  Layers,
  Lightbulb,
  Rocket,
} from "lucide-react";
import { projects } from "@/config/projects";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Badge } from "@/components/ui/badge";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found", robots: { index: false, follow: true } };

  return pageMetadata(project.title, project.description, `projects/${project.slug}`, project.thumbnailPath);
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 pb-24 pt-28 sm:px-6 lg:px-8">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-600 hover:underline dark:text-cyan-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Link>

        <div className="mt-6">
          <Badge variant="cyan">{project.category}</Badge>
          <h1 className="mt-3 font-display text-3xl font-bold sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {project.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold transition hover:border-cyan-500 dark:border-slate-700"
              >
                <Github className="h-4 w-4" />
                View Source on GitHub
              </a>
            ) : null}

            {project.liveDemoUrl ? (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 text-xs font-semibold text-white"
              >
                <ExternalLink className="h-4 w-4" />
                Open Live Website
              </a>
            ) : null}
          </div>
        </div>

        {/* Visual Banner */}
        <div className="glass-card mt-8 overflow-hidden rounded-3xl">
          <div className="relative aspect-[16/9] w-full bg-slate-950">
            <Image
              src={publicAsset(project.thumbnailPath)}
              alt={`${project.title} illustration`}
              fill
              className="object-cover"
            />
          </div>
        </div>

        {project.galleryPaths?.length ? (
          <section className="mt-8">
            <h2 className="mb-4 font-display text-xl font-bold">Project photos</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {project.galleryPaths.map((path, index) => (
                <a key={path + index} href={publicAsset(path)} target="_blank" rel="noopener noreferrer" className="relative aspect-[4/3] overflow-hidden rounded-2xl glass-card">
                  <Image src={publicAsset(path)} alt={`${project.title} photo ${index + 1}`} fill className="object-cover" />
                </a>
              ))}
            </div>
          </section>
        ) : null}

        {/* Technology Stack */}
        <section className="glass-card mt-8 rounded-3xl p-7">
          <h2 className="flex items-center gap-2 font-display text-xl font-bold">
            <Layers className="h-5 w-5 text-cyan-500" />
            Technology Stack
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <Badge key={tech} variant="cyan">
                {tech}
              </Badge>
            ))}
            {project.additionalTech?.map((tech) => (
              <Badge key={tech} variant="purple">
                {tech} (Additional Explored)
              </Badge>
            ))}
          </div>
        </section>

        {/* Case Study Details */}
        {project.caseStudy ? (
          <div className="mt-8 space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <section className="glass-card rounded-3xl p-7">
                <h2 className="font-display text-xl font-bold text-rose-500 dark:text-rose-400">
                  Problem Statement
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.caseStudy.problemStatement}
                </p>
              </section>

              <section className="glass-card rounded-3xl p-7">
                <h2 className="flex items-center gap-2 font-display text-xl font-bold text-emerald-600 dark:text-emerald-400">
                  <Lightbulb className="h-5 w-5" />
                  Solution Overview
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.caseStudy.solution}
                </p>
              </section>
            </div>

            <section className="glass-card rounded-3xl p-7">
              <h2 className="font-display text-xl font-bold">Architecture Overview</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
                {project.caseStudy.architecture.map((layer) => (
                  <li key={layer} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-cyan-400" />
                    <span>{layer}</span>
                  </li>
                ))}
              </ul>
            </section>

            <div className="grid gap-6 md:grid-cols-2">
              <section className="glass-card rounded-3xl p-7">
                <h2 className="flex items-center gap-2 font-display text-xl font-bold text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="h-5 w-5" />
                  Implemented Features
                </h2>
                <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                  {project.caseStudy.implementedFeatures.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <span className="text-emerald-500">&#10003;</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="glass-card rounded-3xl p-7">
                <h2 className="flex items-center gap-2 font-display text-xl font-bold text-purple-600 dark:text-purple-400">
                  <Clock className="h-5 w-5" />
                  Proposed Features
                </h2>
                <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                  {project.caseStudy.proposedFeatures.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <span className="text-purple-500">&bull;</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <section className="glass-card rounded-3xl p-7">
              <h2 className="flex items-center gap-2 font-display text-xl font-bold text-cyan-600 dark:text-cyan-400">
                <Rocket className="h-5 w-5" />
                Future Enhancements
              </h2>
              <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                {project.caseStudy.futureEnhancements.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-cyan-500">&rarr;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        ) : null}
      </main>
      <Footer />
    </>
  );
}
