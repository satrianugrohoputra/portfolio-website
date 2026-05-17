import { GitHubRepo } from '@/types';

export const GITHUB_USERNAME: string = process.env.GITHUB_USERNAME ?? 'octocat';

export async function fetchGitHubRepos(username: string): Promise<GitHubRepo[]> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${username}/repos?sort=updated&per_page=6`,
      { next: { revalidate: 3600 } } as RequestInit
    );
    if (!res.ok) return [];
    const data: unknown = await res.json();
    if (!Array.isArray(data)) return [];
    return (data as unknown[]).filter(
      (item): item is GitHubRepo =>
        typeof (item as GitHubRepo).id === 'number' &&
        typeof (item as GitHubRepo).html_url === 'string'
    );
  } catch {
    return [];
  }
}
