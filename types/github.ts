// Raw shape returned by the GitHub REST API for a repository.
// Only the fields this app actually reads are declared.
export interface GitHubRepoRaw {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  fork: boolean;
  archived: boolean;
  disabled: boolean;
  private: boolean;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  topics?: string[];
  homepage: string | null;
  size: number;
  pushed_at: string;
  updated_at: string;
  created_at: string;
}

// Normalized, UI-ready project shape used throughout the app.
export interface Project {
  id: number;
  name: string;
  slug: string;
  description: string;
  url: string;
  homepage: string | null;
  language: string | null;
  topics: string[];
  stars: number;
  forks: number;
  sizeKb: number;
  updatedAt: string;
  score: number;
  featured: boolean;
}

export interface GithubApiResponse {
  projects: Project[];
  totalRepositoryCount: number;
  source: "live" | "fallback";
  fetchedAt: string;
  error?: string;
}
