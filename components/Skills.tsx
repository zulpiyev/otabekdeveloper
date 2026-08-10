import Reveal from "@/components/Reveal";

const SKILL_GROUPS: { category: string; tags: string[] }[] = [
  {
    category: "Frontend",
    tags: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Framer Motion", "HTML", "CSS", "JavaScript"]
  },
  {
    category: "Backend",
    tags: ["Node.js", "REST APIs", "Route Handlers"]
  },
  {
    category: "Tools",
    tags: ["Git", "GitHub", "Vercel", "VS Code"]
  },
  {
    category: "Other",
    tags: ["Responsive Design", "Accessibility", "Performance"]
  }
];

export default function Skills() {
  return (
    <section className="relative border-y border-border/60 py-20 sm:py-24">
      <div className="mx-auto max-w-shell px-5 sm:px-8">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.25em] text-ink-faint">STACK</p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((group, gi) => (
            <Reveal key={group.category} delay={gi * 0.06}>
              <h3 className="mb-4 font-display text-sm font-semibold tracking-wide text-ink">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border bg-bg-card/50 px-3 py-1.5 font-mono text-[11px] tracking-wide text-ink-dim transition-colors hover:border-neon/40 hover:text-neon"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
