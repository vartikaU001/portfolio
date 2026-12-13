import { useReducedMotion } from 'framer-motion';
import {
  ArrowLeftRight,
  Braces,
  Code2,
  Database,
  GitBranch,
  Github,
  Layers,
  Leaf,
  Send,
} from 'lucide-react';

// Recognizable technology icon helper shared between the marquee and Core Stack section
export function TechIcon({ name, className = 'h-4 w-4 text-accent' }) {
  const key = name.toLowerCase();

  if (key === 'java') {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M5 12h11v4a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5v-4Z"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M16 13h1.5a2.5 2.5 0 0 1 0 5H16"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M8.5 8.5c0-1.4 1.5-1.9 1.5-3.5M12.5 8.5c0-1.4 1.5-1.9 1.5-3.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (key === 'javascript') {
    return <Braces className={className} aria-hidden="true" />;
  }

  if (key.includes('react')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="2" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="currentColor" strokeWidth="1.5" />
        <ellipse
          cx="12"
          cy="12"
          rx="9"
          ry="3.8"
          transform="rotate(60 12 12)"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9"
          ry="3.8"
          transform="rotate(120 12 12)"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    );
  }

  if (key.includes('spring')) {
    return <Leaf className={className} aria-hidden="true" />;
  }

  if (key.includes('rest')) {
    return <ArrowLeftRight className={className} aria-hidden="true" />;
  }

  if (key.includes('mysql')) {
    return <Database className={className} aria-hidden="true" />;
  }

  if (key === 'css') {
    return <Layers className={className} aria-hidden="true" />;
  }

  if (key === 'git') {
    return <GitBranch className={className} aria-hidden="true" />;
  }

  if (key === 'github') {
    return <Github className={className} aria-hidden="true" />;
  }

  if (key === 'postman') {
    return <Send className={className} aria-hidden="true" />;
  }

  return <Code2 className={className} aria-hidden="true" />;
}

function MarqueeChip({ label }) {
  const isJava = label.toLowerCase() === 'java';

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-2.5 rounded-full border px-4 py-2 font-mono text-xs tracking-wide transition-colors ${
        isJava
          ? 'border-accent/60 bg-accent/15 text-ink shadow-[0_0_18px_rgba(214,163,106,0.12)]'
          : 'border-line bg-surface/85 text-ink/90 hover:border-accent/45'
      }`}
    >
      <TechIcon name={label} className="h-4 w-4 text-accent" />
      <span className={isJava ? 'font-semibold text-accent' : ''}>{label}</span>
    </span>
  );
}

function MarqueeRow({ items, direction = 'left' }) {
  // Repeat items twice per half so wide desktop monitors stay completely filled during -50% translation
  const halfTrack = [...items, ...items];
  const trackClass =
    direction === 'left' ? 'marquee-track-left' : 'marquee-track-right';

  return (
    <div className="marquee-row relative overflow-hidden py-1.5 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div className={`flex w-max gap-3.5 ${trackClass}`}>
        <div className="flex shrink-0 items-center gap-3.5">
          {halfTrack.map((item, idx) => (
            <MarqueeChip key={`a-${item}-${idx}`} label={item} />
          ))}
        </div>
        <div className="flex shrink-0 items-center gap-3.5" aria-hidden="true">
          {halfTrack.map((item, idx) => (
            <MarqueeChip key={`b-${item}-${idx}`} label={item} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function TechMarquee({ rowOne, rowTwo }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    const allUnique = [...rowOne, ...rowTwo];
    return (
      <ul className="flex flex-wrap gap-3">
        {allUnique.map((item) => (
          <li key={item}>
            <MarqueeChip label={item} />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className="space-y-3" aria-label="Technology ticker">
      <MarqueeRow items={rowOne} direction="left" />
      <MarqueeRow items={rowTwo} direction="right" />
    </div>
  );
}
