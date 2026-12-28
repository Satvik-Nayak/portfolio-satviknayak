import sitemap from "../sitemap";

export const dynamic = "force-static";

// Google also supports plain-text sitemaps, one canonical URL per line.
// Share the XML sitemap source so both formats always contain the same URLs.
export function GET() {
  const body = sitemap().map(({ url }) => url).join("\n") + "\n";
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
