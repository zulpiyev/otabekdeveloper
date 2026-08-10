import type { GitHubRepoRaw, Project } from "@/types/github";
import {
  excludedRepositories,
  featuredRepositories,
  MAX_FEATURED_PROJECTS
} from "@/data/featured-projects";

const NOISE_NAME_PATTERNS = [
  /^test/i,
  /^tmp/i,
  /^temp/i,
  /^sandbox/i,
  /^playground/i,
  /^\./,
  /^config$/i,
  /^dotfiles$/i,
  /^\w$/ // single-character repo names
];

function slugify(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function daysSince(dateIso: string): number {
  return (Date.now() - new Date(dateIso).getTime()) / (1000 * 60 * 60 * 24);
}

/** Filters out repos that are structurally unlikely to be worth showcasing. */
export function isEligible(repo: GitHubRepoRaw): boolean {
  if (repo.fork || repo.archived || repo.disabled || repo.private) return false;
  if (excludedRepositories.some((n) => n.toLowerCase() === repo.name.toLowerCase())) {
    return false;
  }
  if (NOISE_NAME_PATTERNS.some((re) => re.test(repo.name))) return false;
  // An essentially empty repository (no real content pushed).
  if (repo.size <= 4) return false;
  return true;
}

/**
 * Produces a 0–100 quality score for a repository. No single signal
 * dominates — stars are weighted lightly since personal/portfolio
 * repositories are frequently starless despite being solid work.
 */
export function scoreRepository(repo: GitHubRepoRaw): number {
  let score = 0;

  // Description quality (0–18)
  const descLen = repo.description?.trim().length ?? 0;
  if (descLen > 0) score += Math.min(18, 6 + descLen / 6);

  // Language present (0–8)
  if (repo.language) score += 8;

  // Topics as a proxy for intentional curation (0–10)
  score += Math.min(10, (repo.topics?.length ?? 0) * 2.5);

  // Homepage / live demo (0–16)
  if (repo.homepage && repo.homepage.trim().length > 0) score += 16;

  // Repository substance via size, capped — avoids rewarding bloated repos (0–16)
  score += Math.min(16, Math.log2(Math.max(repo.size, 1)) * 2.2);

  // Recent activity (0–14) — decays over ~2 years
  const age = daysSince(repo.pushed_at);
  score += Math.max(0, 14 - (age / 730) * 14);

  // Stars (0–10), logarithmic so a handful of stars still counts
  score += Math.min(10, Math.log2(repo.stargazers_count + 1) * 3.2);

  // Forks (0–8), logarithmic
  score += Math.min(8, Math.log2(repo.forks_count + 1) * 3.4);

  return Math.round(score * 10) / 10;
}

function normalize(repo: GitHubRepoRaw, score: number, featured: boolean): Project {
  return {
    id: repo.id,
    name: repo.name,
    slug: slugify(repo.name),
    description:
      repo.description?.trim() || "No description provided for this repository yet.",
    url: repo.html_url,
    homepage: repo.homepage && repo.homepage.trim().length > 0 ? repo.homepage : null,
    language: repo.language,
    topics: repo.topics ?? [],
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    sizeKb: repo.size,
    updatedAt: repo.pushed_at,
    score,
    featured
  };
}

/** Filters, scores, ranks, and trims raw repositories into the final showcase list. */
export function rankRepositories(repos: GitHubRepoRaw[]): Project[] {
  const eligible = repos.filter(isEligible);

  const scored = eligible.map((repo) => {
    const isManuallyFeatured = featuredRepositories.some(
      (n) => n.toLowerCase() === repo.name.toLowerCase()
    );
    return normalize(repo, scoreRepository(repo), isManuallyFeatured);
  });

  scored.sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return b.score - a.score;
  });

  return scored.slice(0, MAX_FEATURED_PROJECTS);
}
