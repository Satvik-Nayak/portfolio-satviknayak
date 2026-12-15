"use client";

import React, { useEffect, useState } from "react";
import { Activity, ExternalLink, FolderGit2, Github, RefreshCw, Star } from "lucide-react";
import { fetchGitHubActivity, type GitHubActivityPayload } from "@/lib/github";
import { isGitHubPages } from "@/lib/hosting";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";

function formatEventLabel(type: string) {
  return type.replace(/Event$/, "").replace(/([A-Z])/g, " $1").trim();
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
            description="Fetched directly from the public GitHub API for github.com/Satvik-Nayak with caching and graceful error handling."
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
                {data.repos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-card group flex flex-col justify-between rounded-2xl p-6 transition hover:-translate-y-1 hover:border-cyan-500/40"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="inline-flex items-center gap-2 font-display text-base font-bold group-hover:text-cyan-500">
                          <FolderGit2 className="h-4 w-4 text-cyan-500" />
                          {repo.name}
                        </span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      </div>
                      <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {repo.description || "No repository description provided on GitHub."}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-slate-200/80 pt-3 font-mono text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                      <span>{repo.language || "Repository"}</span>
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3.5 w-3.5 text-amber-400" />
                        {repo.stargazers_count}
                      </span>
                    </div>
                  </a>
                ))}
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
