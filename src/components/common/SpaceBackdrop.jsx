import { useEffect, useRef } from 'react';
import { useReducedMotion, useScroll } from 'framer-motion';

// Deterministic Mulberry32 PRNG so star positions stay natural and consistent across loads
function createSeededRandom(seed) {
  let state = seed;
  return () => {
    state += 0x6d2b79f5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Wrap coordinates seamlessly into [0, span) so stars never run out while scrolling
function wrapCoord(value, span) {
  return ((value % span) + span) % span;
}

function createStarLayers(width, height) {
  const rand = createSeededRandom(20261213);
  const totalStars = Math.min(1350, Math.max(460, Math.round((width * height) / 1400)));

  const layerConfigs = [
    // Layer 0 (62%): Distant pinpoint stars — slowest vertical scroll parallax
    {
      share: 0.62,
      minRadius: 0.45,
      maxRadius: 0.9,
      minAlpha: 0.18,
      maxAlpha: 0.55,
      scrollYFactor: 0.16,
      scrollXFactor: 0,
      driftX: -2.2,
      driftY: -1.1,
      twinkleChance: 0.12,
      glowChance: 0,
    },
    // Layer 1 (28%): Mid-distance stars — moderate vertical scroll + subtle horizontal shift
    {
      share: 0.28,
      minRadius: 0.85,
      maxRadius: 1.4,
      minAlpha: 0.42,
      maxAlpha: 0.82,
      scrollYFactor: 0.44,
      scrollXFactor: -0.045,
      driftX: -4.2,
      driftY: -2.0,
      twinkleChance: 0.28,
      glowChance: 0.08,
    },
    // Layer 2 (10%): Foreground crisp & glowing stars — fastest scroll parallax
    {
      share: 0.1,
      minRadius: 1.25,
      maxRadius: 2.05,
      minAlpha: 0.68,
      maxAlpha: 0.98,
      scrollYFactor: 0.88,
      scrollXFactor: 0.06,
      driftX: 5.0,
      driftY: -3.2,
      twinkleChance: 0.38,
      glowChance: 0.35,
    },
  ];

  const stars = [];

  for (const cfg of layerConfigs) {
    const count = Math.round(totalStars * cfg.share);
    for (let i = 0; i < count; i++) {
      const shadeRoll = rand();
      const color =
        shadeRoll < 0.72 ? '255, 255, 255' : shadeRoll < 0.94 ? '224, 229, 236' : '240, 238, 233';

      stars.push({
        baseX: rand() * width,
        baseY: rand() * height,
        radius: cfg.minRadius + rand() * (cfg.maxRadius - cfg.minRadius),
        alpha: cfg.minAlpha + rand() * (cfg.maxAlpha - cfg.minAlpha),
        color,
        scrollYFactor: cfg.scrollYFactor,
        scrollXFactor: cfg.scrollXFactor,
        driftX: cfg.driftX,
        driftY: cfg.driftY,
        twinkles: rand() < cfg.twinkleChance,
        twinkleSpeed: 0.7 + rand() * 1.4,
        twinklePhase: rand() * Math.PI * 2,
        hasGlow: rand() < cfg.glowChance,
      });
    }
  }

  return stars;
}

// Dense, deep-space starfield with 3 scroll-reactive parallax layers rendered on a single GPU-friendly canvas
export default function SpaceBackdrop() {
  const canvasRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let stars = createStarLayers(width, height);
    let animationFrameId = 0;
    const startTime = performance.now();

    function resizeCanvas() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = createStarLayers(width, height);
    }

    function drawFrame(now) {
      const elapsedSeconds = shouldReduceMotion ? 0 : (now - startTime) / 1000;
      const currentScrollY = shouldReduceMotion ? 0 : scrollY.get();

      // Deep nearly-black cosmic canvas
      ctx.fillStyle = '#050608';
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];

        const x = wrapCoord(
          star.baseX + currentScrollY * star.scrollXFactor + elapsedSeconds * star.driftX,
          width
        );
        const y = wrapCoord(
          star.baseY - currentScrollY * star.scrollYFactor + elapsedSeconds * star.driftY,
          height
        );

        let alpha = star.alpha;
        if (star.twinkles && !shouldReduceMotion) {
          const pulse = 0.65 + 0.35 * Math.sin(elapsedSeconds * star.twinkleSpeed + star.twinklePhase);
          alpha *= pulse;
        }

        // Subtle soft halo on selected brighter stars
        if (star.hasGlow) {
          ctx.fillStyle = `rgba(${star.color}, ${(alpha * 0.18).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, star.radius * 3.1, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = `rgba(${star.color}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, star.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    resizeCanvas();

    if (shouldReduceMotion) {
      drawFrame(performance.now());
      window.addEventListener('resize', resizeCanvas);
      return () => window.removeEventListener('resize', resizeCanvas);
    }

    function loop(now) {
      drawFrame(now);
      animationFrameId = window.requestAnimationFrame(loop);
    }

    animationFrameId = window.requestAnimationFrame(loop);
    window.addEventListener('resize', resizeCanvas);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [scrollY, shouldReduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
