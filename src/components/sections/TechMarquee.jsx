import { useReducedMotion } from 'framer-motion';
import {
  ArrowLeftRight,
  BarChart3,
  Database,
  GitBranch,
  Github,
  KeyRound,
  Leaf,
  Radio,
  Send,
  ShieldCheck,
} from 'lucide-react';

// Recognizable technology SVG emblems for the floating marquee
export function TechIcon({ name, className = 'h-5 w-5 text-accent' }) {
  const key = name.toLowerCase();

  if (key === 'java') {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M5 12h10.5v3.5a4.5 4.5 0 0 1-4.5 4.5H9.5A4.5 4.5 0 0 1 5 15.5V12Z"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M15.5 13H17a2.25 2.25 0 0 1 0 4.5h-1.5"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M8.5 8.5c0-1.4 1.5-1.9 1.5-3.5M12 8.5c0-1.4 1.5-1.9 1.5-3.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (key === 'javascript') {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="3"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <text
          x="12"
          y="15.5"
          textAnchor="middle"
          fill="currentColor"
          fontSize="8.5"
          fontWeight="700"
          fontFamily="monospace"
        >
          JS
        </text>
      </svg>
    );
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

  if (key.includes('spring security')) {
    return <ShieldCheck className={className} aria-hidden="true" />;
  }

  if (key.includes('spring')) {
    return <Leaf className={className} aria-hidden="true" />;
  }

  if (key === 'jwt') {
    return <KeyRound className={className} aria-hidden="true" />;
  }

  if (key.includes('websocket')) {
    return <Radio className={className} aria-hidden="true" />;
  }

  if (key.includes('chart')) {
    return <BarChart3 className={className} aria-hidden="true" />;
  }

  if (key.includes('rest')) {
    return <ArrowLeftRight className={className} aria-hidden="true" />;
  }

  if (key.includes('mysql')) {
    return <Database className={className} aria-hidden="true" />;
  }

  if (key === 'html') {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 3h16l-1.4 15.2L12 21l-6.6-2.8L4 3Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M9 10l-2 2 2 2M15 10l2 2-2 2"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (key === 'css') {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 3h16l-1.4 15.2L12 21l-6.6-2.8L4 3Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M8.5 9h7l-1 3H9.5l.5 3 2 .8 2-.8.3-1.5"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (key === 'git') {
    return <GitBranch className={className} aria-hidden="true" />;
  }

  if (key === 'github') {
    return <Github className={className} aria-hidden="true" />;
  }

  return <Send className={className} aria-hidden="true" />;
}

function MarqueeChip({ label }) {
  const isJava = label.toLowerCase() === 'java';

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-3 rounded-full border px-5 py-3 font-mono text-sm tracking-wide backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 ${
        isJava
          ? 'border-accent/70 bg-accent/15 text-ink shadow-[0_0_24px_rgba(214,163,106,0.14)] hover:border-accent'
          : 'border-line/90 bg-surface/75 text-ink/90 hover:border-accent/50 hover:bg-card/90'
      }`}
    >
      <TechIcon name={label} className="h-5 w-5 text-accent" />
      <span className={isJava ? 'font-semibold text-accent' : ''}>{label}</span>
    </span>
  );
}

function MarqueeRow({ items, direction = 'left' }) {
  // Repeat each row twice per half so wide monitors stay seamlessly filled during -50% shift
  const halfTrack = [...items, ...items];
  const trackClass =
    direction === 'left' ? 'marquee-track-left' : 'marquee-track-right';

  return (
    <div className="marquee-row relative overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div className={`flex w-max gap-4 ${trackClass}`}>
        <div className="flex shrink-0 items-center gap-4">
          {halfTrack.map((item, idx) => (
            <MarqueeChip key={`a-${item}-${idx}`} label={item} />
          ))}
        </div>
        <div className="flex shrink-0 items-center gap-4" aria-hidden="true">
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
    <div className="space-y-4" aria-label="Technology stack marquee">
      <MarqueeRow items={rowOne} direction="left" />
      <MarqueeRow items={rowTwo} direction="right" />
    </div>
  );
}
