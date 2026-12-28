import React from "react";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ResumeSection } from "@/components/sections/resume";

export const metadata = pageMetadata(
  "Resume",
  "ATS-friendly resume of Satvik Nayak, 2026 Computer Science Engineering graduate from Ankola, with software development internship and full-stack project experience.",
  "resume"
);

export default function ResumePage() {
  return (
    <>
      <Navbar />
      <main className="resume-print-main pt-20">
        <div className="no-print mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-600 hover:underline dark:text-cyan-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Portfolio
          </Link>
        </div>
        <ResumeSection standalone />
      </main>
      <Footer />
    </>
  );
}

