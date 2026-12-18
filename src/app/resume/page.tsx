import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ResumeSection } from "@/components/sections/resume";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "ATS-friendly digital resume for Satvik Nayak — Computer Science Engineer (2026), Software Developer, and Founder & CEO of SN Tech Solutions.",
};

export default function ResumePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="pt-4">
        <div className="no-print mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-600 hover:underline dark:text-cyan-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Portfolio
          </Link>
        </div>
        <ResumeSection />
      </main>
      <Footer />
    </>
  );
}
