"use client";

import { useEffect, useState } from "react";
import Hero from "@/components/Hero";
import Content from "@/components/Content";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import About from "@/components/About";
import type { GitHubRepoRaw, Project } from "@/types/github";
import { rankRepositories } from "@/lib/project-scoring";

const GITHUB_USERNAME = "zulpiyev";
const GITHUB_URL = `https://github.com/${GITHUB_USERNAME}`;

export default function Portfolio() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [repoCount, setRepoCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadGitHub() {
      try {
        const response = await fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=pushed`,
          {
            headers: {
              Accept: "application/vnd.github+json",
              "X-GitHub-Api-Version": "2022-11-28"
            }
          }
        );

        if (!response.ok) throw new Error(`GitHub API ${response.status}`);

        const repos = (await response.json()) as GitHubRepoRaw[];
        if (cancelled) return;

        const publicRepos = repos.filter((repo) => !repo.private && !repo.fork);
        setRepoCount(publicRepos.length);
        setProjects(rankRepositories(repos));
      } catch {
        if (!cancelled) setHasError(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadGitHub();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      <Hero
        githubUrl={GITHUB_URL}
        repoCount={loading ? 0 : repoCount}
        featuredCount={projects.length}
      />
      <Content />
      <Skills />
      <Projects
        projects={projects}
        githubUrl={GITHUB_URL}
        hasError={hasError}
        loading={loading}
      />
      <About githubUrl={GITHUB_URL} username={GITHUB_USERNAME} />
    </>
  );
}
