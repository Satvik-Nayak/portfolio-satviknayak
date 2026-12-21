import React from "react";
import Link from "next/link";
import { Github, Globe, Linkedin, Mail, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="no-print border-t border-slate-200/80 bg-slate-50/80 dark:border-slate-800/80 dark:bg-[#04060c]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 font-display text-sm font-bold text-white">
                {siteConfig.initials}
              </span>
              <div>
                <p className="font-display text-lg font-bold">{siteConfig.name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Full-Stack Web Developer | Computer Science Engineer
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm font-medium text-slate-700 dark:text-slate-300">
              {siteConfig.designation} – {siteConfig.companyName}
            </p>
            <p className="mt-1 font-mono text-xs text-cyan-600 dark:text-cyan-400">
              &ldquo;{siteConfig.footer.quote}&rdquo;
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Quick Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-slate-600 dark:text-slate-300">
              <li><Link href="/#about" className="hover:text-cyan-500">About</Link></li>
              <li><Link href="/#skills" className="hover:text-cyan-500">Skills</Link></li>
              <li><Link href="/#projects" className="hover:text-cyan-500">Projects</Link></li>
              <li><Link href="/#company" className="hover:text-cyan-500">SN Tech Solutions</Link></li>
              <li><Link href="/#services" className="hover:text-cyan-500">Services</Link></li>
              <li><Link href="/resume" className="hover:text-cyan-500">ATS Resume</Link></li>
              <li><Link href="/blog" className="hover:text-cyan-500">Tech Notes</Link></li>
              <li><a href="https://portfolio-admin.satviknayak63.workers.dev/" className="hover:text-cyan-500" rel="nofollow">Owner Login</a></li>
              <li><Link href="/#contact" className="hover:text-cyan-500">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Connect
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-cyan-500" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-cyan-500">
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-cyan-500" />
                <a href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`} className="hover:text-cyan-500">
                  {siteConfig.phone}
                </a>
              </li>
            </ul>
            <div className="mt-4 flex items-center gap-3">
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 transition hover:border-cyan-500 hover:text-cyan-500 dark:border-slate-700"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 transition hover:border-cyan-500 hover:text-cyan-500 dark:border-slate-700"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.links.companyWebsite}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SN Tech Solutions Website"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 transition hover:border-cyan-500 hover:text-cyan-500 dark:border-slate-700"
              >
                <Globe className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200/80 pt-6 text-xs text-slate-500 sm:flex-row dark:border-slate-800/80 dark:text-slate-400">
          <p>&copy; {year} Satvik Nayak. All Rights Reserved.</p>
          <p>Designed &amp; Developed by Satvik Nayak.</p>
        </div>
      </div>
    </footer>
  );
}
