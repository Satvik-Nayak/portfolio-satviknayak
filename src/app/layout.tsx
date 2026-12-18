import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { isGitHubPages } from "@/lib/hosting";
import { siteConfig } from "@/config/site";
import { companyProfile } from "@/config/services";
import { ThemeProvider } from "@/components/ui/theme-provider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://satviknayak.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteConfig.name} | Software Developer, CSE Engineer & Founder of SN Tech Solutions`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    "Portfolio of Satvik Nayak — Computer Science Engineer (2026), Software Developer, AI enthusiast, and Founder & CEO of SN Tech Solutions. Open to Software Engineer & Graduate Engineer Trainee roles in Bengaluru and Remote.",
  keywords: [
    "Satvik Nayak",
    "Satvik Nayak Ankola",
    "Satvik Nayak Software Engineer",
    "Satvik Nayak Portfolio",
    "Satvik Nayak Developer",
    "SN Tech Solutions Founder",
    "Computer Science Engineer Karnataka",
    "Software Developer Bengaluru",
    "Graduate Engineer Trainee 2026",
    "FlexiFit AI Fitness Trainer",
  ],
  authors: [{ name: siteConfig.name, url: siteUrl }],
  creator: siteConfig.name,
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    title: `${siteConfig.name} | Software Developer & Founder – SN Tech Solutions`,
    description: siteConfig.hero.description,
    ...(isGitHubPages && { images: [siteUrl + siteConfig.profileImagePath] }),
    siteName: `${siteConfig.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | Software Developer & Technology Entrepreneur`,
    description: siteConfig.hero.tagline,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    url: siteUrl,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    jobTitle: "Software Developer & Founder & CEO",
    worksFor: {
      "@type": "Organization",
      name: companyProfile.name,
      url: companyProfile.website,
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Anjuman Institute of Technology and Management, Bhatkal",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Ankola",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
    sameAs: [
      siteConfig.links.linkedin,
      siteConfig.links.github,
      siteConfig.links.companyWebsite,
    ],
  };

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: companyProfile.name,
    url: companyProfile.website,
    email: companyProfile.email,
    telephone: companyProfile.phone,
    foundingDate: companyProfile.founded,
    founder: {
      "@type": "Person",
      name: companyProfile.founderAndCeo,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Ankola",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
    description: companyProfile.description,
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[#f8fafc] text-slate-900 transition-colors duration-300 dark:bg-[#05070e] dark:text-slate-100">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
