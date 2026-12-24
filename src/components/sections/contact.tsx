"use client";

import { isGitHubPages } from "@/lib/hosting";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/section-heading";

const formSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required."),
  email: z.string().trim().email("Enter a valid email address."),
  phone: z.string().trim().min(7, "Enter a valid phone number."),
  inquiryType: z.enum([
    "Job Opportunity",
    "Freelance Project",
    "Business Inquiry",
    "Collaboration",
    "Internship Inquiry",
    "General Inquiry",
  ]),
  subject: z.string().trim().min(3, "Subject is required."),
  message: z.string().trim().min(10, "Please write at least 10 characters."),
  website: z.string().optional(), // honeypot
});

type ContactFormValues = z.infer<typeof formSchema>;

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submitState, setSubmitState] = useState<{
    type: "idle" | "success" | "error";
    text?: string;
    mailtoFallback?: string;
  }>({ type: "idle" });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      inquiryType: "Job Opportunity",
      website: "",
    },
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Ignore clipboard failure
    }
  };

  const onSubmit = async (values: ContactFormValues) => {
    const mailto = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
      `[${values.inquiryType}] ${values.subject}`
    )}&body=${encodeURIComponent(
      `Name: ${values.fullName}\nPhone: ${values.phone}\nEmail: ${values.email}\n\n${values.message}`
    )}`;

    if (isGitHubPages) {
      window.location.href = mailto;
      return;
    }

    setSubmitState({ type: "idle" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        error?: string;
        requiresConfiguration?: boolean;
      };

      if (!res.ok || !json.ok) {
        setSubmitState({
          type: "error",
          text:
            json.error ||
            "Could not send via API right now. Use the direct email link below.",
          mailtoFallback: mailto,
        });
        return;
      }

      reset();
      setSubmitState({
        type: "success",
        text: "Message sent successfully! Thank you for reaching out—I will respond shortly.",
      });
    } catch {
      setSubmitState({
        type: "error",
        text: `Network error. Please email ${siteConfig.email} directly.`,
      });
    }
  };

  return (
    <>
      <section id="contact" className="pf-section">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow=""
            title="Contact"
            description="For full-time engineering roles, interviews or project enquiries, contact me directly."
          />

          <div className="grid min-w-0 grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Direct Contact Info */}
            <div className="min-w-0 space-y-4 lg:col-span-5">
              <div className="glass-card rounded-2xl p-5">
                <p className="font-mono text-xs text-slate-500 dark:text-slate-400">Email</p>
                <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="flex min-w-0 items-center gap-2.5 text-sm font-semibold hover:text-cyan-500"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-cyan-500" />
                    <span className="break-all">{siteConfig.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-medium transition hover:border-cyan-500 dark:border-slate-700"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="glass-card rounded-2xl p-5">
                <p className="font-mono text-xs text-slate-500 dark:text-slate-400">Phone</p>
                <a
                  href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                  className="mt-1.5 flex items-center gap-2.5 text-sm font-semibold hover:text-cyan-500"
                >
                  <Phone className="h-4 w-4 text-cyan-500" />
                  <span>{siteConfig.phone}</span>
                </a>
              </div>

              <div className="glass-card rounded-2xl p-5">
                <p className="font-mono text-xs text-slate-500 dark:text-slate-400">Location</p>
                <p className="mt-1.5 flex items-center gap-2.5 text-sm font-semibold">
                  <MapPin className="h-4 w-4 text-cyan-500" />
                  <span>Ankola, Karnataka, India</span>
                </p>
              </div>

              <div className="glass-card rounded-2xl p-5">
                <p className="mb-3 font-mono text-xs text-slate-500 dark:text-slate-400">
                  Social &amp; Messaging
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={siteConfig.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-semibold transition hover:border-cyan-500 dark:border-slate-700"
                  >
                    <Linkedin className="h-4 w-4 text-cyan-500" />
                    LinkedIn
                  </a>
                  <a
                    href={siteConfig.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-semibold transition hover:border-cyan-500 dark:border-slate-700"
                  >
                    <Github className="h-4 w-4 text-cyan-500" />
                    GitHub
                  </a>
                  <a
                    href={siteConfig.links.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2 text-xs font-semibold text-emerald-600 transition hover:bg-emerald-500/20 dark:text-emerald-300"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* React Hook Form + Zod Validated Contact Form */}
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="glass-card min-w-0 space-y-4 rounded-3xl p-4 sm:p-8 lg:col-span-7"
              noValidate
            >
              {/* Hidden Honeypot */}
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
                {...register("website")}
              />

              <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="fullName" className="mb-1.5 block text-xs font-semibold">
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    placeholder="Your full name"
                    {...register("fullName")}
                    className="w-full min-w-0 rounded-xl border border-slate-300 bg-white/80 px-4 py-2.5 text-sm focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900/80"
                  />
                  {errors.fullName ? (
                    <p className="mt-1 text-xs text-rose-500">{errors.fullName.message}</p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="email" className="mb-1.5 block text-xs font-semibold">
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="you@company.com"
                    {...register("email")}
                    className="w-full min-w-0 rounded-xl border border-slate-300 bg-white/80 px-4 py-2.5 text-sm focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900/80"
                  />
                  {errors.email ? (
                    <p className="mt-1 text-xs text-rose-500">{errors.email.message}</p>
                  ) : null}
                </div>
              </div>

              <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-xs font-semibold">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="+91 ..."
                    {...register("phone")}
                    className="w-full min-w-0 rounded-xl border border-slate-300 bg-white/80 px-4 py-2.5 text-sm focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900/80"
                  />
                  {errors.phone ? (
                    <p className="mt-1 text-xs text-rose-500">{errors.phone.message}</p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="inquiryType" className="mb-1.5 block text-xs font-semibold">
                    Inquiry Type
                  </label>
                  <select
                    id="inquiryType"
                    {...register("inquiryType")}
                    className="w-full min-w-0 rounded-xl border border-slate-300 bg-white/80 px-4 py-2.5 text-sm focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900/80"
                  >
                    <option value="Job Opportunity">Job Opportunity</option>
                    <option value="Freelance Project">Freelance Project</option>
                    <option value="Business Inquiry">Business Inquiry</option>
                    <option value="Collaboration">Collaboration</option>
                    <option value="Internship Inquiry">Internship Inquiry</option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="mb-1.5 block text-xs font-semibold">
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  placeholder="How can we work together?"
                  {...register("subject")}
                  className="w-full min-w-0 rounded-xl border border-slate-300 bg-white/80 px-4 py-2.5 text-sm focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900/80"
                />
                {errors.subject ? (
                  <p className="mt-1 text-xs text-rose-500">{errors.subject.message}</p>
                ) : null}
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-xs font-semibold">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="Share role details, project requirements, or partnership ideas..."
                  {...register("message")}
                  className="w-full min-w-0 rounded-xl border border-slate-300 bg-white/80 px-4 py-2.5 text-sm focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900/80"
                />
                {errors.message ? (
                  <p className="mt-1 text-xs text-rose-500">{errors.message.message}</p>
                ) : null}
              </div>

              {submitState.type === "success" ? (
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                  {submitState.text}
                </div>
              ) : null}

              {submitState.type === "error" ? (
                <div className="space-y-2 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-amber-700 dark:text-amber-300">
                  <p>{submitState.text}</p>
                  {submitState.mailtoFallback ? (
                    <a
                      href={submitState.mailtoFallback}
                      className="inline-block font-semibold underline"
                    >
                      Open pre-filled message in your email app &rarr;
                    </a>
                  ) : null}
                </div>
              ) : null}

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:opacity-95 disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>{isGitHubPages ? "Open Email Draft" : "Send Message"}</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Floating WhatsApp Contact Button */}
      <a
        href={siteConfig.links.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Satvik Nayak on WhatsApp"
        className="no-print fixed bottom-6 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-3 text-xs font-bold text-white shadow-xl shadow-emerald-500/30 transition hover:-translate-y-0.5 hover:bg-emerald-600"
      >
        <MessageCircle className="h-4 w-4" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </>
  );
}
