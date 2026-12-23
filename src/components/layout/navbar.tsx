"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Moon, Sun, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useTheme } from "@/components/ui/theme-provider";

const NAV_ITEMS = [
  {label: "Projects", href: "/#projects"},
  {label: "Experience", href: "/#experience"},
  {label: "Skills", href: "/#skills"},
  {label: "About", href: "/#about"},
  {label: "Resume", href: "/resume"},
  {label: "Contact", href: "/#contact"}
];
const MORE = [{label:"Education",href:"/#education"},{label:"Business services",href:"/#services"},{label:"GitHub",href:"/#github"},{label:"Tech notes",href:"/blog"}];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <header className="pf-nav no-print">
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link href="/#home" aria-label="Satvik Nayak Home" className="pf-brand" onClick={() => setMobileOpen(false)}>
          <span className="pf-monogram">{siteConfig.initials}</span><span>{siteConfig.name}</span>
        </Link>
        <nav className="hidden items-center gap-5 lg:flex" aria-label="Main navigation">
          {NAV_ITEMS.map(item => <Link key={item.href} href={item.href} className="pf-navlink">{item.label}</Link>)}
        </nav>
        <div className="flex items-center gap-2">
          <button type="button" onClick={toggleTheme} aria-label="Toggle dark and light mode" className="pf-icon-button">{theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}</button>
          <button type="button" onClick={() => setMobileOpen(prev => !prev)} aria-label="Toggle navigation menu" aria-expanded={mobileOpen} className="pf-icon-button lg:hidden">{mobileOpen ? <X size={20}/> : <Menu size={20}/>}</button>
        </div>
      </div>
      {mobileOpen && <nav aria-label="Mobile navigation" className="pf-mobile-nav lg:hidden">{[...NAV_ITEMS,...MORE].map(item => <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)}>{item.label}</Link>)}</nav>}
    </header>
  );
}
