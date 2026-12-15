import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { blogArticles } from "@/config/blog";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";

export function BlogTeaserSection() {
  return (
    <section id="articles" className="relative py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Optional / Tech Notes"
            title="Engineering & Entrepreneurship Notes"
            description="Editable article drafts sharing notes on full-stack AI workflows and running SN Tech Solutions."
            className="mb-8"
          />
          <Link
            href="/blog"
            className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-cyan-600 hover:underline dark:text-cyan-400"
          >
            <span>View All Articles</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {blogArticles.map((article) => (
            <Link
              key={article.slug}
              href={`/blog#${article.slug}`}
              className="glass-card group rounded-2xl p-6 transition hover:-translate-y-1 hover:border-cyan-500/40"
            >
              <div className="flex items-center justify-between gap-2">
                <Badge variant="purple">{article.category}</Badge>
                {article.isEditableDraft ? (
                  <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    Editable Draft
                  </span>
                ) : null}
              </div>
              <h3 className="mt-3 font-display text-xl font-bold group-hover:text-cyan-500">
                {article.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                {article.summary}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                <BookOpen className="h-3.5 w-3.5" />
                Read Note
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
