import type { NextConfig } from "next";

const pages = process.env.NEXT_PUBLIC_GITHUB_PAGES === "1";

const nextConfig: NextConfig = {
  ...(pages && {
    output: "export",
    basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
    trailingSlash: true,
  }),
  images: {
    unoptimized: pages,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
      },
      {
        protocol: "https",
        hostname: "cdn.simpleicons.org",
      },
    ],
  },
};

export default nextConfig;
