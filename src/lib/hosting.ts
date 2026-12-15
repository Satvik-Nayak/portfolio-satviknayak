export const isGitHubPages = process.env.NEXT_PUBLIC_GITHUB_PAGES === "1";

export function publicAsset(path: string) {
  return (process.env.NEXT_PUBLIC_BASE_PATH || "") + path;
}
