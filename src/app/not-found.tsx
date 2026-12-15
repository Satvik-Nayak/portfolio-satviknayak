import Link from "next/link";
import { ArrowLeft, Home, Terminal } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
      <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-60" />
      <div className="glass-card relative z-10 max-w-lg rounded-3xl p-10 shadow-2xl">
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 text-cyan-400 ring-1 ring-cyan-500/30">
          <Terminal className="h-7 w-7" />
        </div>
        <p className="font-mono text-sm font-semibold uppercase tracking-widest text-cyan-400">
          Error 404
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl">
          Route Not Found
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
          The page you are looking for doesn&apos;t exist or has been moved. Return to Satvik Nayak&apos;s portfolio to explore projects, skills, and SN Tech Solutions.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition hover:opacity-95"
          >
            <Home className="h-4 w-4" />
            Back to Home
          </Link>
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold transition hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800/60"
          >
            <ArrowLeft className="h-4 w-4" />
            View Projects
          </Link>
        </div>
      </div>
    </main>
  );
}
