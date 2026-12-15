"use client";

import { isGitHubPages, publicAsset } from "@/lib/hosting";
import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Building2,
  Check,
  Code2,
  Cpu,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Network,
  Phone,
  ShieldCheck,
  X,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { companyProfile, serviceCategories } from "@/config/services";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";

const SERVICE_ICONS = {
  code: Code2,
  shield: ShieldCheck,
  network: Network,
  cpu: Cpu,
};

export function CompanyAndServicesSection() {
  const [quoteService, setQuoteService] = useState<string | null>(null);
  const [quoteName, setQuoteName] = useState("");
  const [quoteEmail, setQuoteEmail] = useState("");
  const [quotePhone, setQuotePhone] = useState("");
  const [quoteNotes, setQuoteNotes] = useState("");
  const [quoteStatus, setQuoteStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleQuoteSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (isGitHubPages) {
      const subject = encodeURIComponent(`Service Quote Request: ${quoteService ?? "SN Tech Solutions"}`);
      const body = encodeURIComponent(
        `Name: ${quoteName}\nPhone: ${quotePhone}\nEmail: ${quoteEmail}\n\n${quoteNotes}`
      );
      window.location.href = `mailto:${companyProfile.email}?subject=${subject}&body=${body}`;
      return;
    }

    setQuoteStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: quoteName,
          email: quoteEmail,
          phone: quotePhone,
          inquiryType: "Business Inquiry",
          subject: `Service Quote Request: ${quoteService ?? "SN Tech Solutions"}`,
          message: quoteNotes,
          website: "",
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      setQuoteStatus("sent");
    } catch {
      setQuoteStatus("error");
    }
  }

  return (
    <>
      {/* Company Showcase Section */}
      <section id="company" className="relative py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="06 / My Company"
            title={companyProfile.name}
            description={companyProfile.tagline}
          />

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="glass-card relative overflow-hidden rounded-3xl p-7 sm:p-10"
          >
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyan-500/15 blur-3xl" />

            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <div className="relative mx-auto max-w-[280px]">
                  <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-[#090f20] p-2 shadow-xl dark:border-slate-700/80">
                    <div className="relative aspect-square overflow-hidden rounded-2xl">
                      <Image
                        src={publicAsset(siteConfig.founderImagePath)}
                        alt="Satvik Nayak — Founder & CEO of SN Tech Solutions"
                        fill
                        className="object-cover object-top"
                      />
                    </div>
                  </div>
                  <div className="glass-card -mt-6 relative mx-3 flex items-center gap-3 rounded-2xl p-2.5 shadow-lg">
                    <Image
                      src={publicAsset(companyProfile.logoPlaceholderPath)}
                      alt="SN Tech Solutions emblem"
                      width={44}
                      height={44}
                      className="h-11 w-11 shrink-0 rounded-xl"
                    />
                    <div className="min-w-0">
                      <p className="truncate font-display text-xs font-bold">
                        {companyProfile.founderAndCeo}
                      </p>
                      <p className="truncate font-mono text-[10px] text-cyan-500">
                        Founder &amp; CEO
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-8">
                <div className="mb-4 flex flex-wrap gap-2">
                  <Badge variant="cyan">Founded {companyProfile.founded}</Badge>
                  <Badge variant="purple">{companyProfile.businessType}</Badge>
                  <Badge variant="outline">{companyProfile.industry}</Badge>
                </div>

                <h3 className="font-display text-2xl font-bold sm:text-3xl">
                  {companyProfile.name}
                </h3>
                <p className="mt-1 font-mono text-xs text-cyan-600 dark:text-cyan-400">
                  Founder &amp; CEO: {companyProfile.founderAndCeo}
                </p>

                <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {companyProfile.description}
                </p>

                <div className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
                  <div className="flex items-center gap-2.5 text-slate-600 dark:text-slate-300">
                    <MapPin className="h-4 w-4 shrink-0 text-cyan-500" />
                    <span>{companyProfile.headquarters} · Coverage: {companyProfile.serviceCoverage}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-slate-600 dark:text-slate-300">
                    <Mail className="h-4 w-4 shrink-0 text-cyan-500" />
                    <a href={`mailto:${companyProfile.email}`} className="hover:text-cyan-500">
                      {companyProfile.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-2.5 text-slate-600 dark:text-slate-300">
                    <Phone className="h-4 w-4 shrink-0 text-cyan-500" />
                    <span>
                      {companyProfile.phone} / {companyProfile.alternatePhone}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 text-slate-600 dark:text-slate-300">
                    <Globe className="h-4 w-4 shrink-0 text-cyan-500" />
                    <a
                      href={companyProfile.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-cyan-500"
                    >
                      sntechsolutions.in
                    </a>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={companyProfile.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:opacity-95"
                  >
                    <span>Visit Company Website</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setQuoteStatus("idle");
                      setQuoteService("General IT & Business Solutions");
                    }}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold transition hover:border-cyan-500 dark:border-slate-700"
                  >
                    <Building2 className="h-4 w-4 text-cyan-500" />
                    <span>Request a Quote</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section (Business Services separated from Personal Technical Skills) */}
      <section id="services" className="relative py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="07 / SN Tech Solutions Services"
              title="Commercial IT & Security Services"
              description="Business services delivered through SN Tech Solutions across software, surveillance, networking, and enterprise hardware."
            />
            <button
              type="button"
              onClick={() => {
                setQuoteStatus("idle");
                setQuoteService("Custom Business Quote");
              }}
              className="mb-12 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-500/20 transition hover:opacity-95"
            >
              <span>Request a Quote</span>
            </button>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {serviceCategories.map((cat, idx) => {
              const Icon = SERVICE_ICONS[cat.iconName];
              return (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className="glass-card flex flex-col rounded-3xl p-7"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 text-cyan-500 ring-1 ring-cyan-500/30">
                        <Icon className="h-6 w-6" />
                      </span>
                      <div>
                        <h3 className="font-display text-xl font-bold">{cat.title}</h3>
                        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                          {cat.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {cat.services.map((srv) => (
                      <li
                        key={srv}
                        className="flex items-center gap-2 rounded-xl border border-slate-200/70 bg-white/60 px-3 py-2 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-200"
                      >
                        <Check className="h-3.5 w-3.5 shrink-0 text-cyan-500" />
                        <span>{srv}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => {
                        setQuoteStatus("idle");
                        setQuoteService(cat.title);
                      }}
                      className="text-xs font-semibold text-cyan-600 transition hover:underline dark:text-cyan-400"
                    >
                      Request a Quote for {cat.title} &rarr;
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quote Inquiry Modal */}
      {quoteService ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-modal-title"
        >
          <div className="glass-card relative w-full max-w-lg rounded-3xl p-7 shadow-2xl">
            <button
              type="button"
              onClick={() => setQuoteService(null)}
              aria-label="Close quote modal"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 dark:border-slate-700"
            >
              <X className="h-4 w-4" />
            </button>

            <Badge variant="cyan">SN Tech Solutions Business Inquiry</Badge>
            <h3 id="quote-modal-title" className="mt-3 font-display text-2xl font-bold">
              Request a Quote
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Selected vertical: <strong>{quoteService}</strong>
            </p>

            {quoteStatus === "sent" ? (
              <div className="mt-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5 text-sm text-emerald-700 dark:text-emerald-300">
                Thank you! Your business inquiry has been received. SN Tech Solutions will respond via{" "}
                <strong>{companyProfile.email}</strong> or phone shortly.
              </div>
            ) : (
              <form onSubmit={handleQuoteSubmit} className="mt-5 space-y-3.5">
                <div>
                  <label className="mb-1 block text-xs font-semibold">Full Name</label>
                  <input
                    required
                    value={quoteName}
                    onChange={(e) => setQuoteName(e.target.value)}
                    placeholder="Your name or business name"
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900"
                  />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold">Email</label>
                    <input
                      type="email"
                      required
                      value={quoteEmail}
                      onChange={(e) => setQuoteEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold">Phone</label>
                    <input
                      required
                      value={quotePhone}
                      onChange={(e) => setQuotePhone(e.target.value)}
                      placeholder="+91 ..."
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">Project Requirements</label>
                  <textarea
                    required
                    rows={3}
                    value={quoteNotes}
                    onChange={(e) => setQuoteNotes(e.target.value)}
                    placeholder="Briefly describe your software, CCTV, networking, or hardware needs..."
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900"
                  />
                </div>
                {quoteStatus === "error" ? (
                  <p className="text-xs text-rose-500">
                    Unable to submit right now. Please email{" "}
                    <a href={`mailto:${companyProfile.email}`} className="underline">
                      {companyProfile.email}
                    </a>{" "}
                    directly.
                  </p>
                ) : null}
                <button
                  type="submit"
                  disabled={quoteStatus === "sending"}
                  className="w-full rounded-xl bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 py-3 text-sm font-semibold text-white disabled:opacity-60"
                >
                  {isGitHubPages
                    ? "Open Quote Request in Email"
                    : quoteStatus === "sending" ? "Submitting..." : "Submit Business Quote Request"}
                </button>
              </form>
            )}
          </div>
        </div>
      ) : null}
    </>
  );
}
