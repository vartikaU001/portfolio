import { useEffect, useRef } from 'react';
import { useReducedMotion, useScroll } from 'framer-motion';

// Deterministic Mulberry32 PRNG so star positions stay consistent across renders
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

// Wrap coordinates seamlessly into [0, span) so parallax covers the entire scroll height
function wrapCoord(value, span) {
  return ((value % span) + span) % span;
}

function createSubtleStarLayers(width, height) {
  const rand = createSeededRandom(20261213);
  // Intentionally quiet density (95–220 stars) so content remains primary
  const totalStars = Math.min(220, Math.max(95, Math.round((width * height) / 7200)));

  const layerConfigs = [
    // Layer 0 (65%): Tiny distant stars — slowest vertical parallax
    {
      share: 0.65,
      minRadius: 0.45,
      maxRadius: 0.85,
      minAlpha: 0.16,
      maxAlpha: 0.42,
      scrollYFactor: 0.14,
      scrollXFactor: 0,
      driftX: -0.9,
      driftY: -0.5,
      twinkleChance: 0.14,
      glowChance: 0,
    },
    // Layer 1 (25%): Mid-distance stars — moderate vertical parallax + slight horizontal shift
    {
      share: 0.25,
      minRadius: 0.85,
      maxRadius: 1.25,
      minAlpha: 0.34,
      maxAlpha: 0.65,
      scrollYFactor: 0.34,
      scrollXFactor: -0.025,
      driftX: -1.6,
      driftY: -0.9,
      twinkleChance: 0.24,
      glowChance: 0,
    },
    // Layer 2 (10%): Sparse brighter foreground stars — gentle faster parallax
    {
      share: 0.1,
      minRadius: 1.2,
      maxRadius: 1.75,
      minAlpha: 0.55,
      maxAlpha: 0.84,
      scrollYFactor: 0.62,
      scrollXFactor: 0.035,
      driftX: 2.0,
      driftY: -1.3,
      twinkleChance: 0.35,
      glowChance: 0.28,
    },
  ];

  const stars = [];

  for (const cfg of layerConfigs) {
    const count = Math.round(totalStars * cfg.share);
    for (let i = 0; i < count; i++) {
      const tintRoll = rand();
      const color =
        tintRoll < 0.78 ? '240, 238, 233' : tintRoll < 0.94 ? '210, 215, 224' : '214, 163, 106';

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
        twinkleSpeed: 0.55 + rand() * 0.9,
        twinklePhase: rand() * Math.PI * 2,
        hasGlow: rand() < cfg.glowChance,
      });
    }
  }

  return stars;
}

// Quiet, refined deep-space starfield with slow scroll-reactive 3-layer parallax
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
    let stars = createSubtleStarLayers(width, height);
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
      stars = createSubtleStarLayers(width, height);
    }

    function drawFrame(now) {
      const elapsedSeconds = shouldReduceMotion ? 0 : (now - startTime) / 1000;
      const currentScrollY = shouldReduceMotion ? 0 : scrollY.get();

      // Quiet deep-space charcoal/black canvas
      ctx.fillStyle = '#0a0c0f';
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
          const pulse = 0.72 + 0.28 * Math.sin(elapsedSeconds * star.twinkleSpeed + star.twinklePhase);
          alpha *= pulse;
        }

        // Gentle atmospheric halo on sparse foreground stars
        if (star.hasGlow) {
          ctx.fillStyle = `rgba(${star.color}, ${(alpha * 0.14).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, star.radius * 2.8, 0, Math.PI * 2);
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
