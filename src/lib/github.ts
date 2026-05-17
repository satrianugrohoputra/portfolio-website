import { GitHubRepo, GitHubUser } from "@/types";

const GITHUB_API_BASE = "https://api.github.com";
const GITHUB_USERNAME = process.env.GITHUB_USERNAME ?? "satrianugrohoputra";

const buildHeaders = (): HeadersInit => {
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (process.env.GITHUB_TOKEN) {
    headers["Authorization"] = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
};

/**
 * Fetch the public GitHub user profile.
 * Uses Next.js fetch caching — revalidates every hour.
 */
export async function getGitHubUser(): Promise<GitHubUser> {
  const res = await fetch(`${GITHUB_API_BASE}/users/${GITHUB_USERNAME}`, {
    headers: buildHeaders(),
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error(`GitHub API error: ${res.status} ${res.statusText}`);
  }

  return res.json() as Promise<GitHubUser>;
}

/**
 * Fetch the user's public repositories, sorted by most recently updated.
 * Returns top N non-forked repos.
 */
export async function getPinnedRepos(limit = 6): Promise<GitHubRepo[]> {
  const res = await fetch(
    `${GITHUB_API_BASE}/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100&type=public`,
    {
      headers: buildHeaders(),
      next: { revalidate: 3600 },
    }
  );

  if (!res.ok) {
    throw new Error(`GitHub API error: ${res.status} ${res.statusText}`);
  }

  const repos: GitHubRepo[] = await res.json();

  return repos
    .filter((repo) => !repo.fork)
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, limit);
}

/**
 * Fetch a single repository by name.
 */
export async function getRepo(repoName: string): Promise<GitHubRepo> {
  const res = await fetch(
    `${GITHUB_API_BASE}/repos/${GITHUB_USERNAME}/${repoName}`,
    {
      headers: buildHeaders(),
      next: { revalidate: 3600 },
    }
  );

  if (!res.ok) {
    throw new Error(`GitHub API error: ${res.status} ${res.statusText}`);
  }

  return res.json() as Promise<GitHubRepo>;
}
