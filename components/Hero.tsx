"use client";

import { motion } from "framer-motion";
import { ArrowRight, Github } from "lucide-react";
import Terminal from "@/components/Terminal";

interface HeroProps {
  githubUrl: string;
  repoCount: number;
  featuredCount: number;
}

const HEADLINE = "DIGITAL".split("");
const HEADLINE2 = "CRAFTSMAN".split("");

export default function Hero({ githubUrl, repoCount, featuredCount }: HeroProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center pt-24 pb-16 sm:pt-28"
    >
      <div className="mx-auto grid w-full max-w-shell grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-neon/25 bg-neon/[0.06] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.2em] text-neon"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-neon" />
            STATUS: ONLINE
          </motion.div>

          <p className="mb-3 font-mono text-sm tracking-[0.25em] text-ink-faint">
            OTABEK // DEVELOPER
          </p>

          <h1 className="font-display text-[clamp(2.75rem,12vw,4.5rem)] font-semibold leading-[0.94] tracking-tight text-ink sm:text-6xl md:text-7xl lg:text-[5.2rem]">
            <span className="block overflow-hidden">
              {HEADLINE.map((char, i) => (
                <motion.span
                  key={`h1-${i}`}
                  className="inline-block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.6, delay: 0.15 + i * 0.035, ease: [0.16, 1, 0.3, 1] }}
                >
                  {char}
                </motion.span>
              ))}
            </span>
            <span className="block overflow-hidden text-neon">
              {HEADLINE2.map((char, i) => (
                <motion.span
                  key={`h2-${i}`}
                  className="inline-block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 + i * 0.03, ease: [0.16, 1, 0.3, 1] }}
                >
                  {char}
                </motion.span>
              ))}
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="mt-6 max-w-md text-balance text-base leading-relaxed text-ink-dim sm:text-lg"
          >
            Building interfaces and systems with code — frontend-leaning, full-stack
            capable. This card links straight to the work.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.05 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              data-cursor-hover
              className="group inline-flex items-center gap-2 rounded-full bg-neon px-6 py-3 font-mono text-xs font-medium tracking-[0.15em] text-bg transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              VIEW PROJECTS
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer noopener"
              data-cursor-hover
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 font-mono text-xs tracking-[0.15em] text-ink transition-colors hover:border-neon/40 hover:text-neon"
            >
              <Github size={14} />
              GITHUB
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="flex justify-center lg:justify-end"
        >
          <Terminal repoCount={repoCount} featuredCount={featuredCount} />
        </motion.div>
      </div>
    </section>
  );
}
