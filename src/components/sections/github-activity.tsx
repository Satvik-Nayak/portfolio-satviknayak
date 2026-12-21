"use client";

import React, { useEffect, useState } from "react";
import { Activity, ExternalLink, FolderGit2, Github, RefreshCw, Star } from "lucide-react";
import { fetchGitHubActivity, type GitHubActivityPayload, type GitHubRepo } from "@/lib/github";
import { projects } from "@/config/projects";
import { isGitHubPages } from "@/lib/hosting";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";

function formatEventLabel(type: string) {
  return type.replace(/Event$/, "").replace(/([A-Z])/g, " $1").trim();
}

// Project summaries reviewed against the public repositories. GitHub metadata
// remains the primary source; these descriptions fill in missing About fields.
const publicRepositoryDetails: Record<string, { description: string; liveUrl?: string }> = {
  flexifit: {
    description: "Unified AI fitness platform with voice-guided workout and diet plans, real-time exercise tracking and AI yoga coaching. Built with Next.js, TensorFlow.js, Clerk, Convex, Vapi and Gemini.",
  },
  "portfolio-satviknayak": {
    description: "Personal developer portfolio featuring project case studies, a résumé, business services and live GitHub activity, built with Next.js and TypeScript.",
    liveUrl: "https://satvik-nayak.github.io/portfolio-satviknayak/",
  },
  "sn-tech-solutions": {
    description: "Responsive business website with a technology service catalog, service enquiries and company information, built with Next.js and TypeScript.",
    liveUrl: "https://www.sntechsolutions.in/",
  },
  "divine-stay": {
    description: "Gokarna homestay website with property photos, immersive 360° tours, a local travel guide and direct WhatsApp booking enquiries.",
    liveUrl: "https://divine-stay.pages.dev/",
  },
  "jayadev-construction-website": {
    description: "Responsive website for Jayadeva Construction showcasing construction, structural engineering, interiors, projects and client enquiries in coastal Karnataka.",
    liveUrl: "https://satvik-nayak.github.io/jayadev-construction-website/",
  },
  "modern-school-website-redesign-project": {
    description: "Seven-page responsive school website redesign demonstration with academic information, admissions, searchable events and a demo enquiry form, built with HTML, CSS and JavaScript.",
  },
  "satvik-nayak": {
    description: "GitHub profile README introducing Satvik Nayak, SN Tech Solutions and selected software and web development projects.",
  },
  divine: {
    description: "Empty repository; no project files have been published yet.",
  },
};

function safeWebsiteUrl(value?: string | null): string | undefined {
  if (!value?.trim()) return undefined;
  try {
    const url = new URL(value.trim());
    return (url.protocol === "https:" || url.protocol === "http:") && !url.username && !url.password
      ? url.href
      : undefined;
  } catch {
    return undefined;
  }
}

function repositoryDetails(repo: GitHubRepo) {
  const repoUrl = repo.html_url.replace(/\/+$/, "").toLowerCase();
  const ownerPrefix = "https://github.com/satvik-nayak/";
  const details = repoUrl.startsWith(ownerPrefix)
    ? publicRepositoryDetails[repoUrl.slice(ownerPrefix.length)]
    : undefined;
  const project = projects.find(
    (item) => item.githubUrl?.replace(/\/+$/, "").toLowerCase() === repoUrl
  );
  const liveUrl = safeWebsiteUrl(project?.liveDemoUrl || details?.liveUrl);
  const homepage = safeWebsiteUrl(repo.homepage);
  return {
    description: repo.description?.trim() || details?.description || project?.description || "No project summary is available yet.",
    website: liveUrl || (homepage && homepage.replace(/\/+$/, "").toLowerCase() !== repoUrl ? homepage : undefined),
    isLiveDemo: Boolean(liveUrl),
  };
}

export function GitHubActivitySection() {
  const [data, setData] = useState<GitHubActivityPayload | null>(null);
  const [loading, setLoading] = useState(true);

  const loadActivity = async () => {
    setLoading(true);
    try {
      if (isGitHubPages) {
        setData(await fetchGitHubActivity(false));
        return;
      }

      const res = await fetch("/api/github");
      const json = (await res.json()) as GitHubActivityPayload;
      setData(json);
    } catch {
      setData({
        ok: false,
        username: "Satvik-Nayak",
        profile: null,
        repos: [],
        events: [],
        error: "Unable to load live GitHub data right now.",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadActivity();
  }, []);

  return (
    <section id="github" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="09 / GitHub & Developer Activity"
            title="Live Open-Source & Public Repositories"
            description="Explore my public repositories, project descriptions, live websites and recent GitHub activity."
            className="mb-6"
          />

          <div className="mb-10 flex items-center gap-2.5">
            <button
              type="button"
              onClick={loadActivity}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-4 py-2 text-xs font-semibold transition hover:border-cyan-500 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900/80"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
              <span>Refresh</span>
            </button>
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 text-xs font-semibold text-white"
            >
              <Github className="h-3.5 w-3.5" />
              <span>View GitHub Profile</span>
            </a>
          </div>
        </div>

        {loading ? (
          <div className="grid gap-5 md:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="glass-card h-44 animate-pulse rounded-2xl p-6"
              />
            ))}
          </div>
        ) : !data?.ok ? (
          <div className="glass-card rounded-3xl p-8">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {data?.error || "GitHub API is currently unavailable."}
            </p>
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-cyan-600 hover:underline dark:text-cyan-400"
            >
              <span>Open github.com/Satvik-Nayak</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Real Profile Summary */}
            {data.profile ? (
              <div className="glass-card flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5">
                <div className="flex items-center gap-3.5">
                  <Github className="h-7 w-7 text-cyan-500" />
                  <div>
                    <p className="font-display text-lg font-bold">
                      {data.profile.name || data.profile.login}
                    </p>
                    <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      @{data.profile.login}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Badge variant="cyan">
                    Public Repos: {data.profile.public_repos}
                  </Badge>
                  <Badge variant="outline">
                    Followers: {data.profile.followers}
                  </Badge>
                  <Badge variant="outline">
                    Following: {data.profile.following}
                  </Badge>
                </div>
              </div>
            ) : null}

            {/* Repositories */}
            {data.repos.length > 0 ? (
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {data.repos.map((repo) => {
                  const { description, website, isLiveDemo } = repositoryDetails(repo);

                  return (
                    <article
                      key={repo.id}
                      className="glass-card group flex min-w-0 flex-col justify-between rounded-2xl p-6 transition hover:border-cyan-500/40"
                    >
                      <div>
                        <h3 className="flex items-start gap-2 font-display text-base font-bold">
                          <FolderGit2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-500" />
                          <span className="min-w-0 break-words">{repo.name}</span>
                        </h3>
                        <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                          {description}
                        </p>
                      </div>

                      <div className="mt-5">
                        <div className="flex items-center justify-between gap-2 border-t border-slate-200/80 pt-3 font-mono text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                          <span>{repo.language || "Repository"}</span>
                          <span className="inline-flex items-center gap-1">
                            <Star className="h-3.5 w-3.5 text-amber-400" />
                            {repo.stargazers_count}
                          </span>
                        </div>
                        <div className="mt-4 flex flex-wrap gap-2">
                          <a
                            href={repo.html_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View ${repo.name} repository on GitHub`}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold transition hover:border-cyan-500 dark:border-slate-700"
                          >
                            <Github className="h-3.5 w-3.5" />
                            GitHub
                          </a>
                          {website ? (
                            <a
                              href={website}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Open ${repo.name} ${isLiveDemo ? "live website" : "website"}`}
                              className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-3 py-2 text-xs font-semibold text-cyan-600 transition hover:bg-cyan-500/20 dark:text-cyan-300"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                              {isLiveDemo ? "Live Website" : "Website"}
                            </a>
                          ) : null}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                No public repositories returned by GitHub.
              </p>
            )}

            {/* Recent Public Events */}
            {data.events.length > 0 ? (
              <div className="glass-card rounded-2xl p-6">
                <h3 className="mb-4 flex items-center gap-2 font-display text-lg font-bold">
                  <Activity className="h-4 w-4 text-cyan-500" />
                  Recent Public Activity
                </h3>
                <ul className="space-y-2.5">
                  {data.events.map((ev) => (
                    <li
                      key={ev.id}
                      className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/60 pb-2 text-xs last:border-0 last:pb-0 dark:border-slate-800/70"
                    >
                      <span className="font-medium text-slate-700 dark:text-slate-200">
                        <span className="text-cyan-500">{formatEventLabel(ev.type)}</span>{" "}
                        in <code className="font-mono">{ev.repo.name}</code>
                      </span>
                      <span className="font-mono text-slate-500 dark:text-slate-400">
                        {new Date(ev.created_at).toLocaleDateString("en-IN")}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}
