"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface TerminalLine {
  prompt?: string;
  output: string;
}

interface TerminalProps {
  repoCount: number;
  featuredCount: number;
}

export default function Terminal({ repoCount, featuredCount }: TerminalProps) {
  const lines: TerminalLine[] = [
    { prompt: "whoami", output: "otabek" },
    { prompt: "status", output: "ONLINE" },
    {
      prompt: "repos --count",
      output: repoCount > 0 ? `${repoCount} repositories` : "syncing…"
    },
    {
      prompt: "featured --load",
      output: featuredCount > 0 ? `${featuredCount} projects ready` : "SUCCESS"
    }
  ];

  const [visibleLines, setVisibleLines] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (reduced) {
      setVisibleLines(lines.length);
      return;
    }
    if (visibleLines >= lines.length) return;
    const t = setTimeout(() => setVisibleLines((v) => v + 1), 450);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visibleLines, reduced]);

  return (
    <div className="w-full max-w-md rounded-lg border border-border bg-bg-panel/80 font-mono text-[13px] shadow-[0_0_60px_-20px_rgba(0,255,136,0.25)] backdrop-blur-sm">
      <div className="flex items-center gap-1.5 border-b border-border px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#3a3a3a]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#3a3a3a]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#3a3a3a]" />
        <span className="ml-2 text-[11px] tracking-wide text-ink-faint">otabek@portfolio</span>
      </div>
      <div className="space-y-2 px-4 py-4">
        {lines.slice(0, visibleLines).map((line) => (
          <motion.div
            key={line.prompt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
          >
            <div className="text-ink-faint">
              <span className="text-neon">$</span> {line.prompt}
            </div>
            <div className="pl-3 text-ink-dim">{line.output}</div>
          </motion.div>
        ))}
        <div className="flex items-center gap-1 pt-1 text-ink-faint">
          <span className="text-neon">$</span>
          <span className="h-3.5 w-1.5 animate-blink bg-neon" />
        </div>
      </div>
    </div>
  );
}
