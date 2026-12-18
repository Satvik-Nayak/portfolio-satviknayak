"use client";

import Link from "next/link";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/ui/theme-provider";
import { siteConfig } from "@/config/site";

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const themeLabel = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";

  return (
    <header className="folio-header no-print">
      <a className="folio-skip" href="#main-content">Skip to content</a>
      <div className="folio-header-inner">
        <Link className="folio-wordmark" href="/#home">{siteConfig.name}<span aria-hidden="true">.</span></Link>
        <nav aria-label="Main navigation" className="folio-nav">
          <Link href="/#projects">Work</Link>
          <Link href="/#about">About</Link>
          <Link href="/resume">Résumé</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
        <button type="button" className="folio-theme" aria-label={themeLabel} title={themeLabel} onClick={toggleTheme}>
          {theme === "dark" ? <Sun size={19} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}
