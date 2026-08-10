/**
 * Manual override for the projects grid.
 *
 * Add a repository name here (exact, case-insensitive, e.g. "nike") to force
 * it into the featured set regardless of its computed quality score. Order
 * here is preserved and takes priority over the score-based ranking.
 *
 * Leave empty to let the scoring algorithm in lib/project-scoring.ts decide
 * everything automatically.
 */
export const featuredRepositories: string[] = [];

/** Repositories that should never appear, even if they score well. */
export const excludedRepositories: string[] = [];

/** How many project cards to surface on the site. */
export const MAX_FEATURED_PROJECTS = 8;
export const MIN_FEATURED_PROJECTS = 4;
