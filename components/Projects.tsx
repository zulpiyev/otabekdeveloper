import { Github } from "lucide-react";
import SectionLabel from "@/components/SectionLabel";
import Reveal from "@/components/Reveal";
import ProjectCard from "@/components/ProjectCard";
import type { Project } from "@/types/github";

interface ProjectsProps {
  projects: Project[];
  githubUrl: string;
  hasError: boolean;
  loading?: boolean;
}

export default function Projects({ projects, githubUrl, hasError, loading = false }: ProjectsProps) {
  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-shell px-5 sm:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Reveal>
              <SectionLabel index="02" label="PROJECTS" />
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 max-w-xl text-balance font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl md:text-5xl">
                Selected work, pulled live from GitHub.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer noopener"
              data-cursor-hover
              className="inline-flex items-center gap-2 whitespace-nowrap font-mono text-xs tracking-[0.15em] text-ink-dim transition-colors hover:text-neon"
            >
              <Github size={14} />
              ALL REPOSITORIES
            </a>
          </Reveal>
        </div>

        {loading ? (
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-label="Loading projects">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="h-64 animate-pulse rounded-2xl border border-border bg-bg-card/40"
              />
            ))}
          </div>
        ) : projects.length > 0 ? (
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        ) : (
          <Reveal delay={0.15}>
            <div className="mt-14 rounded-2xl border border-border bg-bg-card/50 px-6 py-16 text-center">
              <p className="font-mono text-xs tracking-[0.2em] text-neon/80">
                {hasError ? "LIVE DATA UNAVAILABLE" : "NO PROJECTS YET"}
              </p>
              <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-ink-dim">
                {hasError
                  ? "Couldn't reach GitHub right now. The full, up-to-date list of repositories is always available directly on GitHub."
                  : "Projects will appear here as soon as they're published."}
              </p>
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer noopener"
                data-cursor-hover
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-neon/30 px-5 py-2.5 font-mono text-xs tracking-[0.15em] text-neon transition-colors hover:bg-neon/10"
              >
                <Github size={14} />
                VIEW ON GITHUB
              </a>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
