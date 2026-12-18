import type { Metadata } from "next";
import "./globals.css";
import "./folio.css";
import { isGitHubPages } from "@/lib/hosting";
import { siteConfig } from "@/config/site";
import { companyProfile } from "@/config/services";
import { ThemeProvider } from "@/components/ui/theme-provider";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://satviknayak.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteConfig.name} | Developer & Founder of SN Tech Solutions`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    "Satvik Nayak is a software developer in Ankola and the founder of SN Tech Solutions. Explore his client websites, software projects, and résumé.",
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
      suppressHydrationWarning
    >
      <body className="min-h-screen">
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
