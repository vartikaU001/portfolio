import { useReducedMotion } from 'framer-motion';

// Deterministic star coordinates across the viewport (avoids random hydration shifts)
const STARS = [
  { x: '6%', y: '10%', size: 2, accent: false, dur: '5.5s', delay: '0s' },
  { x: '14%', y: '24%', size: 1.5, accent: false, dur: '7.2s', delay: '1.1s' },
  { x: '22%', y: '14%', size: 2, accent: true, dur: '6.4s', delay: '2.3s' },
  { x: '31%', y: '35%', size: 1.5, accent: false, dur: '8.1s', delay: '0.6s' },
  { x: '39%', y: '8%', size: 2, accent: false, dur: '5.8s', delay: '1.8s' },
  { x: '48%', y: '22%', size: 1.5, accent: false, dur: '7.6s', delay: '2.9s' },
  { x: '57%', y: '12%', size: 2, accent: true, dur: '6.8s', delay: '0.4s' },
  { x: '66%', y: '28%', size: 1.5, accent: false, dur: '5.2s', delay: '1.5s' },
  { x: '75%', y: '9%', size: 2, accent: false, dur: '7.9s', delay: '2.1s' },
  { x: '84%', y: '19%', size: 2, accent: true, dur: '6.1s', delay: '0.9s' },
  { x: '92%', y: '31%', size: 1.5, accent: false, dur: '8.4s', delay: '1.7s' },
  { x: '9%', y: '48%', size: 1.5, accent: false, dur: '6.7s', delay: '2.5s' },
  { x: '19%', y: '62%', size: 2, accent: true, dur: '7.1s', delay: '0.3s' },
  { x: '29%', y: '54%', size: 1.5, accent: false, dur: '5.9s', delay: '1.9s' },
  { x: '42%', y: '68%', size: 2, accent: false, dur: '8.3s', delay: '0.8s' },
  { x: '55%', y: '49%', size: 1.5, accent: false, dur: '6.3s', delay: '2.7s' },
  { x: '68%', y: '60%', size: 2, accent: true, dur: '7.4s', delay: '1.2s' },
  { x: '81%', y: '52%', size: 1.5, accent: false, dur: '5.6s', delay: '0.5s' },
  { x: '90%', y: '66%', size: 2, accent: false, dur: '7.8s', delay: '2.2s' },
  { x: '11%', y: '82%', size: 2, accent: false, dur: '6.5s', delay: '1.4s' },
  { x: '26%', y: '89%', size: 1.5, accent: true, dur: '7.3s', delay: '2.6s' },
  { x: '45%', y: '84%', size: 1.5, accent: false, dur: '6.0s', delay: '0.7s' },
  { x: '63%', y: '79%', size: 2, accent: false, dur: '8.0s', delay: '1.6s' },
  { x: '77%', y: '88%', size: 1.5, accent: true, dur: '5.7s', delay: '2.4s' },
  { x: '93%', y: '81%', size: 2, accent: false, dur: '6.9s', delay: '0.2s' },
];

const PARTICLES = [
  { x: '18%', y: '28%', size: 3, dur: '26s', delay: '0s' },
  { x: '72%', y: '18%', size: 3, dur: '32s', delay: '4s' },
  { x: '85%', y: '58%', size: 2.5, dur: '29s', delay: '2s' },
  { x: '34%', y: '74%', size: 3, dur: '34s', delay: '6s' },
  { x: '58%', y: '38%', size: 2.5, dur: '27s', delay: '3s' },
];

// Subtle, restrained starfield & ambient orbital backdrop
export default function SpaceBackdrop() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Ultra-soft ambient nebula lighting */}
      <div
        className="absolute -top-40 right-[-10%] h-[540px] w-[540px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(214, 163, 106, 0.075) 0%, rgba(214, 163, 106, 0.02) 45%, transparent 72%)',
        }}
      />
      <div
        className="absolute top-[42%] -left-48 h-[520px] w-[520px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(146, 150, 154, 0.055) 0%, rgba(146, 150, 154, 0.015) 45%, transparent 72%)',
        }}
      />

      {/* Faint background orbital line */}
      <svg
        className="absolute -right-56 -top-56 h-[760px] w-[760px] opacity-30"
        viewBox="0 0 400 400"
        fill="none"
      >
        <circle
          cx="200"
          cy="200"
          r="175"
          stroke="#32373B"
          strokeWidth="0.75"
          strokeDasharray="4 6"
        />
        <circle
          cx="200"
          cy="200"
          r="128"
          stroke="#D6A36A"
          strokeOpacity="0.25"
          strokeWidth="0.75"
        />
      </svg>

      {/* Tiny twinkling stars */}
      {STARS.map((star, index) => (
        <span
          key={index}
          className={`absolute rounded-full ${shouldReduceMotion ? '' : 'star-twinkle'}`}
          style={{
            left: star.x,
            top: star.y,
            width: `${star.size}px`,
            height: `${star.size}px`,
            backgroundColor: star.accent ? '#D6A36A' : '#F0EEE9',
            opacity: star.accent ? 0.5 : 0.35,
            '--twinkle-duration': star.dur,
            '--twinkle-delay': star.delay,
          }}
        />
      ))}

      {/* Slow-moving ambient particles */}
      {!shouldReduceMotion &&
        PARTICLES.map((p, index) => (
          <span
            key={index}
            className="particle-drift absolute rounded-full bg-accent/35"
            style={{
              left: p.x,
              top: p.y,
              width: `${p.size}px`,
              height: `${p.size}px`,
              '--drift-duration': p.dur,
              '--drift-delay': p.delay,
            }}
          />
        ))}
    </div>
  );
}
