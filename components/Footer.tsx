import { Github, Mail } from "lucide-react";

interface FooterProps {
  githubUrl: string;
}

export default function Footer({ githubUrl }: FooterProps) {
  return (
    <footer className="relative border-t border-border/60 py-10">
      <div className="mx-auto flex max-w-shell flex-col items-center gap-4 px-5 text-center sm:flex-row sm:justify-between sm:px-8 sm:text-left">
        <div>
          <p className="font-display text-sm font-semibold tracking-[0.15em] text-ink">
            OTABEK<span className="text-neon">.</span>
          </p>
          <p className="mt-1 font-mono text-[11px] tracking-wide text-ink-faint">
            Built with code.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={githubUrl}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="GitHub"
            data-cursor-hover
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-ink-dim transition-colors hover:border-neon/40 hover:text-neon"
          >
            <Github size={15} />
          </a>
          <a
            href="mailto:hello@example.com"
            aria-label="Email"
            data-cursor-hover
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-ink-dim transition-colors hover:border-neon/40 hover:text-neon"
          >
            <Mail size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
