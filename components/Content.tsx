import SectionLabel from "@/components/SectionLabel";
import Reveal from "@/components/Reveal";

const FOCUS_AREAS = [
  {
    title: "Interfaces",
    body: "Frontend systems — component architecture, motion, and the details that make an interface feel considered rather than assembled."
  },
  {
    title: "Full-Stack",
    body: "Comfortable moving down the stack when a product needs it — APIs, data, and the plumbing that keeps a frontend honest."
  },
  {
    title: "Craft",
    body: "Fewer, better-built things over a long list of half-finished ones. Code that's readable six months later."
  }
];

export default function Content() {
  return (
    <section id="content" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-shell px-5 sm:px-8">
        <Reveal>
          <SectionLabel index="01" label="CONTENT" />
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="mt-5 max-w-2xl text-balance font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl md:text-5xl">
            Developer, working mostly at the intersection of interface and code.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-6 max-w-xl text-balance leading-relaxed text-ink-dim">
            Otabek builds products end to end — from the pixel-level details of a
            component to the systems behind it. The projects on this page are pulled
            directly from an active GitHub, not a curated highlight reel written after
            the fact.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FOCUS_AREAS.map((area, i) => (
            <Reveal key={area.title} delay={0.1 + i * 0.08}>
              <div className="h-full rounded-2xl border border-border bg-bg-card/60 p-6 transition-colors hover:border-neon/25">
                <span className="font-mono text-xs tracking-[0.2em] text-neon/70">
                  0{i + 1}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-ink">
                  {area.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-dim">{area.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
