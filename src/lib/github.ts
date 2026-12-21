export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage?: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
}

export interface GitHubEvent {
  id: string;
  type: string;
  repo: {
    name: string;
  };
  created_at: string;
}

export interface GitHubProfileSummary {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
}

export interface GitHubActivityPayload {
  ok: boolean;
  username: string;
  profile: GitHubProfileSummary | null;
  repos: GitHubRepo[];
  events: GitHubEvent[];
  error?: string;
}

export async function fetchGitHubActivity(useServerToken = true): Promise<GitHubActivityPayload> {
  const username = process.env.NEXT_PUBLIC_GITHUB_USERNAME || "Satvik-Nayak";
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
  };
  if (useServerToken && process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const [profileRes, reposRes, eventsRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch(
        `https://api.github.com/users/${username}/repos?sort=updated&per_page=100`,
        {
          headers,
          next: { revalidate: 3600 },
        }
      ),
      fetch(
        `https://api.github.com/users/${username}/events/public?per_page=6`,
        {
          headers,
          next: { revalidate: 1800 },
        }
      ),
    ]);

    if (!profileRes.ok || !reposRes.ok) {
      return {
        ok: false,
        username,
        profile: null,
        repos: [],
        events: [],
        error: `GitHub API returned status ${!profileRes.ok ? profileRes.status : reposRes.status}. Live data will display automatically when reachable.`,
      };
    }

    const profile = (await profileRes.json()) as GitHubProfileSummary;
    const repos = (await reposRes.json()) as GitHubRepo[];
    const events = eventsRes.ok ? ((await eventsRes.json()) as GitHubEvent[]) : [];

    return {
      ok: true,
      username,
      profile,
      repos: Array.isArray(repos) ? repos : [],
      events: Array.isArray(events) ? events : [],
    };
  } catch {
    return {
      ok: false,
      username,
      profile: null,
      repos: [],
      events: [],
      error:
        "Unable to reach GitHub API right now. Visit github.com/Satvik-Nayak directly to view public repositories.",
    };
  }
}
