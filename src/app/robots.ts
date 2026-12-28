import type { MetadataRoute } from "next";
import { assetUrl, siteBaseUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: [new URL("api/", siteBaseUrl).pathname] }],
    sitemap: assetUrl("sitemap.xml"),
  };
}
