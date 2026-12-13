import { ArrowRight, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import profileCutout from '../../assets/vartika-hero-cutout.png';
import { PROFILE } from '../../data/profile.js';

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const textMotionProps = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
      };

  const portraitMotionProps = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, scale: 0.95, y: 16 },
        animate: { opacity: 1, scale: 1, y: 0 },
        transition: { duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <section
      id="home"
      className="relative border-b border-line/70 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column: Introduction, Actions & Links */}
        <motion.div {...textMotionProps} className="lg:col-span-7">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-accent/40 bg-surface/80 px-3.5 py-1.5 text-xs backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            <span className="font-mono uppercase tracking-wider text-accent">
              {PROFILE.roleTitle}
            </span>
          </div>

          <p className="mt-6 font-mono text-sm tracking-wide text-muted">
            Hi, I&apos;m
          </p>

          <h1 className="mt-1.5 text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl">
            {PROFILE.name}
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/90 sm:text-xl">
            {PROFILE.headline}
          </p>

          <p className="mt-3 font-mono text-xs tracking-wider text-muted">
            Java · Spring Boot · React.js · MySQL · REST APIs
          </p>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-canvas transition-all hover:-translate-y-0.5 hover:opacity-95"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFilename}
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface/85 px-5 py-3 text-sm font-medium text-ink transition-all hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-canvas/60 px-5 py-3 text-sm font-medium text-muted transition-all hover:-translate-y-0.5 hover:border-ink/40 hover:text-ink"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Contact Me</span>
            </a>
          </div>

          {/* Location & Verified Profiles (no phone number) */}
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line/80 pt-6 text-sm text-muted">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>{PROFILE.location}</span>
            </span>

            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          </div>
        </motion.div>

        {/* Right Column: Transparent Cutout Portrait with Orbital Ring Composition */}
        <motion.div
          {...portraitMotionProps}
          className="flex justify-center lg:col-span-5 lg:justify-end"
        >
          <div className="group relative flex h-76 w-76 items-center justify-center sm:h-84 sm:w-84 lg:h-[400px] lg:w-[400px]">
            {/* Soft warm-amber rim glow separating dark blazer from deep black starfield */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(214, 163, 106, 0.18) 0%, rgba(214, 163, 106, 0.05) 45%, transparent 72%)',
              }}
            />

            {/* Tilted elliptical orbit line behind portrait for depth */}
            <svg
              aria-hidden="true"
              viewBox="0 0 400 400"
              fill="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              <ellipse
                cx="200"
                cy="205"
                rx="190"
                ry="74"
                transform="rotate(-18 200 205)"
                stroke="#D6A36A"
                strokeOpacity="0.22"
                strokeWidth="1"
              />
            </svg>

            {/* Outer counter-rotating dashed orbital ring */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-3 rounded-full border border-dashed border-line ${
                shouldReduceMotion ? '' : 'orbit-spin-reverse'
              }`}
            />

            {/* Inner amber orbital ring with subtle satellite dot */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-7 rounded-full border border-accent/50 ${
                shouldReduceMotion ? '' : 'orbit-spin'
              }`}
            >
              <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_10px_rgba(214,163,106,0.85)]" />
            </div>

            {/* Transparent PNG cutout portrait with soft bottom edge fade */}
            <div className="relative z-10 flex h-64 w-64 items-end justify-center overflow-hidden rounded-full sm:h-72 sm:w-72 lg:h-[340px] lg:w-[340px]">
              <img
                src={profileCutout}
                alt="Vartika Upadhyay portrait"
                loading="eager"
                className="h-full w-full object-contain object-bottom transition-transform duration-500 ease-out group-hover:scale-[1.03] [mask-image:linear-gradient(to_bottom,black_84%,transparent_100%)]"
              />
            </div>

            {/* Restrained credential badge */}
            <div className="absolute bottom-1 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-line bg-surface/95 px-4 py-1.5 shadow-lg">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-ink">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                B.E. CSE · 2026
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
