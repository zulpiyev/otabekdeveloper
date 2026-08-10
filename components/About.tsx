import { Github, Mail } from "lucide-react";
import SectionLabel from "@/components/SectionLabel";
import Reveal from "@/components/Reveal";

interface AboutProps {
  githubUrl: string;
  username: string;
}

export default function About({ githubUrl, username }: AboutProps) {
  return (
    <section id="otabek" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-shell px-5 sm:px-8">
        <Reveal>
          <SectionLabel index="03" label="OTABEK" />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal delay={0.05}>
            <div className="relative overflow-hidden rounded-2xl border border-border bg-bg-card/70 p-7 sm:p-8">
              <div className="cyber-grid absolute inset-0 opacity-20" aria-hidden="true" />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-[0.25em] text-ink-faint">
                    DIGITAL ID
                  </span>
                  <span className="flex items-center gap-1.5 font-mono text-[11px] tracking-[0.15em] text-neon">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-neon" />
                    ONLINE
                  </span>
                </div>

                <div className="mt-8 flex items-end justify-between">
                  <div>
                    <h3 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                      OTABEK
                    </h3>
                    <p className="mt-1 font-mono text-xs tracking-[0.2em] text-ink-faint">
                      DEVELOPER
                    </p>
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-ink-faint">
                    ID // 2026
                  </span>
                </div>

                <div className="mt-8 flex items-center gap-3 border-t border-border-soft pt-5">
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    data-cursor-hover
                    className="flex items-center gap-2 font-mono text-xs tracking-wide text-ink-dim transition-colors hover:text-neon"
                  >
                    <Github size={14} />@{username}
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div>
              <h2 className="text-balance font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl md:text-5xl">
                A digital business card, not a brochure.
              </h2>
              <p className="mt-6 max-w-lg text-balance leading-relaxed text-ink-dim">
                This page exists so that a single tap of an NFC card can hand someone
                the real thing — live projects, real code, a direct line to reach out.
                No filler, no invented résumé.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  data-cursor-hover
                  className="inline-flex items-center gap-2 rounded-full bg-neon px-6 py-3 font-mono text-xs font-medium tracking-[0.15em] text-bg transition-transform hover:scale-[1.03] active:scale-[0.98]"
                >
                  <Github size={14} />
                  GITHUB
                </a>
                {/* Placeholder — replace with Otabek's real address before launch */}
                <a
                  href="mailto:hello@example.com"
                  data-cursor-hover
                  className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 font-mono text-xs tracking-[0.15em] text-ink transition-colors hover:border-neon/40 hover:text-neon"
                >
                  <Mail size={14} />
                  CONTACT
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
