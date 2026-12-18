import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { blogArticles } from "@/config/blog";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Tech Notes & Articles",
  description:
    "Engineering articles and technical notes by Satvik Nayak on full-stack development, AI integration, and SN Tech Solutions.",
};

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="mx-auto max-w-4xl px-4 pb-24 pt-12 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-600 hover:underline dark:text-cyan-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </Link>

        <h1 className="folio-section-title mt-6 text-5xl">
          Project notes
        </h1>

        <div className="mt-10 space-y-8">
          {blogArticles.map((article) => (
            <article
              key={article.slug}
              id={article.slug}
              className="glass-card rounded-3xl p-7 sm:p-9"
            >
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="purple">{article.category}</Badge>
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold">
                {article.title}
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                {article.summary}
              </p>

              <div className="mt-6 space-y-4 border-t border-slate-200/80 pt-5 dark:border-slate-800">
                {article.sections.map((sec) => (
                  <div key={sec.heading}>
                    <h3 className="font-display text-base font-bold">
                      {sec.heading}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {sec.body}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
