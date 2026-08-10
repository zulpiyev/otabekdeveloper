"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github, Star } from "lucide-react";
import type { Project } from "@/types/github";
import { formatNumber, formatRelativeDate } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex h-full flex-col rounded-2xl border border-border bg-bg-card/60 p-6 transition-colors duration-300 hover:border-neon/35 hover:bg-bg-card/90 hover:shadow-glow sm:p-7"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="break-words font-display text-lg font-semibold text-ink transition-colors group-hover:text-neon sm:text-xl">
            {project.name}
          </h3>
          {project.language && (
            <span className="mt-1 inline-block font-mono text-[11px] tracking-wide text-ink-faint">
              {project.language}
            </span>
          )}
        </div>
        <ArrowUpRight
          size={18}
          className="mt-1 shrink-0 text-ink-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-neon"
        />
      </div>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-dim">{project.description}</p>

      {project.topics.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.topics.slice(0, 4).map((topic) => (
            <span
              key={topic}
              className="rounded-full border border-border-soft px-2.5 py-1 font-mono text-[10px] tracking-wide text-ink-faint"
            >
              {topic}
            </span>
          ))}
        </div>
      )}

      <div className="mt-5 flex items-center justify-between border-t border-border-soft pt-4">
        <div className="flex items-center gap-3 font-mono text-[11px] text-ink-faint">
          {project.stars > 0 && (
            <span className="flex items-center gap-1">
              <Star size={12} className="text-neon/70" />
              {formatNumber(project.stars)}
            </span>
          )}
          <span className="mono-tabular">{formatRelativeDate(project.updatedAt)}</span>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={project.url}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`Open ${project.name} on GitHub`}
            data-cursor-hover
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-ink-dim transition-colors hover:border-neon/40 hover:text-neon"
          >
            <Github size={15} />
          </a>
          {project.homepage && (
            <a
              href={project.homepage}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`Open live demo of ${project.name}`}
              data-cursor-hover
              className="flex h-9 w-9 items-center justify-center rounded-full border border-neon/30 text-neon transition-colors hover:bg-neon/10"
            >
              <ExternalLink size={14} />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
