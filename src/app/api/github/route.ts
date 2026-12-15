import { NextResponse } from "next/server";
import { fetchGitHubActivity } from "@/lib/github";

export async function GET() {
  const data = await fetchGitHubActivity();
  return NextResponse.json(data, {
    status: data.ok ? 200 : 503,
    headers: {
      "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=3600",
    },
  });
}
