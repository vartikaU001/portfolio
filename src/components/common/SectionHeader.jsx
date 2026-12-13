// Reusable numbered editorial section heading used across every portfolio section.

export default function SectionHeader({ number, eyebrow, title, description }) {
  return (
    <div className="mb-12 max-w-2xl">
      <div className="flex items-center gap-3">
        <span className="font-mono text-xs font-medium tracking-widest text-accent">
          {number}
        </span>
        <span className="h-px w-8 bg-line" aria-hidden="true" />
        <span className="font-mono text-xs uppercase tracking-widest text-muted">
          {eyebrow}
        </span>
      </div>

      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="mt-3 text-base leading-relaxed text-muted">
          {description}
        </p>
      )}
    </div>
  );
}
