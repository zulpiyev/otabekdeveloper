import type { GitHubRepoRaw, GithubApiResponse } from "@/types/github";
import { rankRepositories } from "@/lib/project-scoring";

const GITHUB_API = "https://api.github.com";
// Revalidate hourly — keeps the site fast (NFC first-load) without hammering
// the GitHub API on every visitor.
const REVALIDATE_SECONDS = 3600;

function getUsername(): string {
  return process.env.GITHUB_USERNAME?.trim() || "zulpiyev";
}

/**
 * Headers for the outbound, server-only request to GitHub's public REST API.
 * This is a data-source call, not user authentication — there is no login
 * flow, no OAuth, and no account selection anywhere in this app. The
 * optional token below (if set) only raises GitHub's rate limit for reading
 * public repository data; it is read server-side and never reaches the browser.
 */
function githubRequestHeaders(): HeadersInit {
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28"
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
}

/**
 * Fetches, filters, scores, and ranks the strongest public repositories for
 * the configured GitHub user. Never throws — on any failure it returns an
 * empty, clearly-labeled fallback result so the page can render a graceful
 * empty state instead of breaking.
 */
export async function getPortfolioProjects(): Promise<GithubApiResponse> {
  const username = getUsername();

  try {
    const res = await fetch(
      `${GITHUB_API}/users/${encodeURIComponent(username)}/repos?per_page=100&sort=pushed`,
      {
        headers: githubRequestHeaders(),
        next: { revalidate: REVALIDATE_SECONDS }
      }
    );

    if (!res.ok) {
      return {
        projects: [],
        totalRepositoryCount: 0,
        source: "fallback",
        fetchedAt: new Date().toISOString(),
        error: `GitHub API responded with ${res.status}`
      };
    }

    const raw = (await res.json()) as GitHubRepoRaw[];
    const projects = rankRepositories(raw);

    return {
      projects,
      totalRepositoryCount: raw.filter((r) => !r.fork && !r.private).length,
      source: "live",
      fetchedAt: new Date().toISOString()
    };
  } catch (err) {
    return {
      projects: [],
      totalRepositoryCount: 0,
      source: "fallback",
      fetchedAt: new Date().toISOString(),
      error: err instanceof Error ? err.message : "Unknown error fetching GitHub data"
    };
  }
}

export function getUsernameForDisplay(): string {
  return getUsername();
}
