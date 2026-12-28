"use client";

import { trackEvent } from "@/lib/analytics";

import React, { useState } from "react";
import Link from "next/link";
import { Download, Eye, Printer } from "lucide-react";
import { resumeConfig } from "@/config/resume";
import { publicAsset } from "@/lib/hosting";

export type ResumeTemplate = "classic" | "modern";

const pdfVersion = process.env.NEXT_PUBLIC_RESUME_PDF_VERSION;
function resumePdf(template: ResumeTemplate) {
  const label = template === "classic" ? "Classic" : "Modern";
  return {
    href: publicAsset(`/resume/Satvik_Nayak_Resume_${label}-${pdfVersion}.pdf`),
    filename: `Satvik_Nayak_Resume_${label}.pdf`,
  };
}

type TextBlock = { readonly title: string; readonly bullets: readonly string[]; readonly liveDemoUrl?: string; readonly githubUrl?: string };
function Bullets({ bullets }: { bullets: readonly string[] }) {
  const entries = bullets.filter((item) => item.trim());
  return entries.length ? <ul>{entries.map((item, i) => <li key={i}>{item}</li>)}</ul> : null;
}
function ResumeBlock({ entry, detail, project = false }: { entry: TextBlock; detail: string; project?: boolean }) {
  // Accept old saved content during migration, but dedicated fields take precedence.
  const linkLine = entry.bullets.find((item) => /^Live (?:Demo|Site): https?:\/\/[^\s|]+ \| GitHub: https?:\/\/[^\s|]+$/.test(item));
  const legacy = linkLine?.match(/^Live (?:Demo|Site): (https?:\/\/[^\s|]+) \| GitHub: (https?:\/\/[^\s|]+)$/);
  const links = [
    { label: entry.title.startsWith("FlexiFit") ? "Live Demo" : "Live Site", url: entry.liveDemoUrl ?? legacy?.[1] ?? "" },
    { label: "GitHub", url: entry.githubUrl ?? legacy?.[2] ?? "" },
  ].filter((item) => /^https?:\/\//i.test(item.url));
  return (
    <div className="ats-entry">
      <div className="ats-entry-heading">
        <h4>{entry.title}</h4>
        {project && links && links.length > 0 && (
          <p className="ats-entry-links ats-links">
            {links.map((item, i) => <React.Fragment key={item.url}>{i > 0 && " | "}<a href={item.url}>{item.label}</a></React.Fragment>)}
          </p>
        )}
        {!project && detail && <span className="ats-entry-date">{detail}</span>}
      </div>
      {project && detail && <p className="ats-project-tech">{detail}</p>}
      <Bullets bullets={entry.bullets.filter((item) => item !== linkLine)} />
    </div>
  );
}
function ResumeHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="ats-heading">{children}</h3>;
}

export function ResumeDocument({ template }: { template: ResumeTemplate }) {
  const r = resumeConfig;
  const independentSuffix = / \((?:Freelance Client Project|Independent Project)\)$/;
  const clientProjects = r.projectEntries.filter(item => independentSuffix.test(item.title));
  const keyProjects = r.projectEntries.filter(item => !independentSuffix.test(item.title));
  const links = [r.linkedinUrl, r.githubUrl, "https://satvik-nayak.github.io/portfolio-satviknayak/"].filter(Boolean);
  const contact = [r.location, r.phone, r.email].filter(Boolean);
  return (
    <article className={`ats-sheet ats-${template}`} aria-label={`${r.name} resume`}>
      <header className="ats-document-header">
        <h2>{r.name}</h2>
        <p>{contact.join(" | ")}</p>
        {links.length > 0 && <p className="ats-links">{links.map((url, i) => <React.Fragment key={url}>{i > 0 && " | "}<a href={url}>{url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</a></React.Fragment>)}</p>}
      </header>
      {r.summary && <section><ResumeHeading>Professional Summary</ResumeHeading><p>{r.summary}</p></section>}
      {r.technicalSkills.length > 0 && <section><ResumeHeading>Technical Skills</ResumeHeading><ul className="ats-skill-list">{r.technicalSkills.map((item, i) => <li key={i}><strong>{item.category}:</strong> {item.details}</li>)}</ul></section>}
      {r.experienceEntries.length > 0 && <section><ResumeHeading>Internship Experience</ResumeHeading>{r.experienceEntries.map((item, i) => <ResumeBlock key={i} entry={item} detail={item.dates} />)}</section>}
      {keyProjects.length > 0 && <section><ResumeHeading>Key Projects</ResumeHeading>{keyProjects.map((item, i) => <ResumeBlock key={i} entry={item} detail={item.technologies} project />)}</section>}
      {clientProjects.length > 0 && <section><ResumeHeading>Freelance &amp; Independent Projects</ResumeHeading>{clientProjects.map((item, i) => <ResumeBlock key={i} entry={{ ...item, title: item.title.replace(independentSuffix, "") }} detail={item.technologies} project />)}</section>}
      {r.educationEntries.length > 0 && <section><ResumeHeading>Education</ResumeHeading><ul className="ats-education">{r.educationEntries.map((item, i) => <li key={i}><strong>{item.degree}</strong> – {item.institution}{item.dates && <> | {item.dates}</>}</li>)}</ul></section>}
      {r.certifications.length > 0 && <section><ResumeHeading>Certifications</ResumeHeading><Bullets bullets={r.certifications} /></section>}
      {r.languages.length > 0 && <section><ResumeHeading>Languages</ResumeHeading><p>{r.languages.join(", ")}</p></section>}
    </article>
  );
}

export function ResumeSection({ standalone = false }: { standalone?: boolean }) {
  const [template, setTemplate] = useState<ResumeTemplate>(() => resumeConfig.defaultTemplate === "modern" ? "modern" : "classic");
  const [loaded, setLoaded] = useState(false);
  React.useEffect(() => {
    if (standalone) {
      const requested = new URLSearchParams(window.location.search).get("template");
      if (requested === "classic" || requested === "modern") setTemplate(requested);
    }
    setLoaded(true);
  }, [standalone]);
  const choose = (next: ResumeTemplate) => {
    setTemplate(next);
    if (standalone && loaded) {
      const url = new URL(window.location.href);
      url.searchParams.set("template", next);
      window.history.replaceState(null, "", url);
    }
  };
  const print = () => {
    trackEvent("resume_print", { template });
    const previous = document.title;
    document.title = `${resumeConfig.name} - Resume - ${template === "classic" ? "Classic" : "Modern"}`;
    window.print();
    document.title = previous;
  };
  const pdf = pdfVersion ? resumePdf(template) : null;
  return (
    <section id="resume" className={`resume-area ${standalone ? "resume-standalone" : ""}`}>
      <div className="resume-container">
        <div className="no-print resume-intro">
          <div>
            <p className="resume-kicker">Resume</p>
            {standalone ? <h1 className="resume-page-heading">Professional resume</h1> : <h2 className="resume-page-heading">Professional resume</h2>}
            <p className="resume-description">Choose an ATS-friendly layout, print it, or download the one-page resume.</p>
          </div>
          <div className="resume-actions">
            {standalone ? <button className="resume-primary" type="button" onClick={print}><Printer size={17} aria-hidden="true" /> Save as PDF / Print</button> : <Link className="resume-primary" href={`/resume?template=${template}`}><Eye size={17} aria-hidden="true" /> View &amp; save resume</Link>}
            {pdf ? <a className="resume-secondary" href={pdf.href} download={pdf.filename}><Download size={17} aria-hidden="true" /> Download PDF</a> : standalone ? <button className="resume-secondary" type="button" onClick={print}><Download size={17} aria-hidden="true" /> Download PDF (print)</button> : <Link className="resume-secondary" href={`/resume?template=${template}`}><Download size={17} aria-hidden="true" /> Save PDF</Link>}
          </div>
        </div>
        <div className="no-print resume-template-control" aria-label="Resume template">
          <button type="button" className="resume-template" aria-pressed={template === "classic"} onClick={() => choose("classic")}><span className="resume-template-name">Classic</span><span className="resume-template-sub">Navy headings · serif</span></button>
          <button type="button" className="resume-template" aria-pressed={template === "modern"} onClick={() => choose("modern")}><span className="resume-template-name">Modern</span><span className="resume-template-sub">Clean · sans-serif</span></button>
          {standalone && <p className="resume-print-hint">Select Save as PDF in your browser’s print dialog. Turn off browser headers and footers.</p>}
        </div>
        <ResumeDocument template={template} />
      </div>
    </section>
  );
}
