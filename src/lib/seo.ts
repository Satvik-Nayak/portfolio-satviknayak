import type { Metadata } from "next";
import { isGitHubPages } from "@/lib/hosting";
import { siteConfig } from "@/config/site";

// The fallback is the actually published portfolio, not a prospective domain.
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://satvik-nayak.github.io/portfolio-satviknayak/";
export const siteBaseUrl = configuredSiteUrl.replace(/\/+$/, "") + "/";

export function assetUrl(path: string): string {
  return new URL(path.replace(/^\/+/, ""), siteBaseUrl).href;
}

export function pageUrl(path = ""): string {
  const route = path.replace(/^\/+|\/+$/g, "");
  return new URL(route ? route + (isGitHubPages ? "/" : "") : "", siteBaseUrl).href;
}

export const homeTitle = "Satvik Nayak | Software Engineer & Developer Portfolio";
export const homeDescription = "Satvik Nayak is a 2026 Computer Science Engineering graduate from Ankola, Karnataka. Explore full-stack software, AI projects, technical skills and his resume.";
export const personId = pageUrl() + "#person";
export const websiteId = pageUrl() + "#website";
export const profileImageUrl = assetUrl(siteConfig.profileImagePath);

export function pageMetadata(title: string, description: string, path = "", image: string = siteConfig.profileImagePath): Metadata {
  const canonical = pageUrl(path);
  const fullTitle = path ? `${title} | ${siteConfig.name}` : title;
  const imageUrl = assetUrl(image);
  return {
    title: path ? title : { absolute: title },
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonical,
      title: fullTitle,
      description,
      siteName: `${siteConfig.name} Portfolio`,
      images: [{ url: imageUrl, alt: path ? title : siteConfig.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [imageUrl],
    },
  };
}
