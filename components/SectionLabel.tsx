interface SectionLabelProps {
  index: string;
  label: string;
}

export default function SectionLabel({ index, label }: SectionLabelProps) {
  return (
    <div className="flex items-center gap-3 font-mono text-xs tracking-[0.25em] text-neon/80">
      <span className="text-ink-faint">{index}</span>
      <span className="h-px w-6 bg-neon/40" />
      <span>{label}</span>
    </div>
  );
}
