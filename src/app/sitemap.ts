import type { MetadataRoute } from "next";
import { projects } from "@/config/projects";
import { pageUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  // Only published canonical pages; no template/query duplicates or invented lastmod dates.
  return ["", "resume", "blog", ...projects.map((project) => `projects/${project.slug}`)]
    .map((path) => ({ url: pageUrl(path) }));
}
