import Reveal from '../common/Reveal.jsx';
import SectionHeader from '../common/SectionHeader.jsx';
import TechMarquee, { TechIcon } from './TechMarquee.jsx';
import {
  CORE_STACK,
  MARQUEE_ROW_ONE,
  MARQUEE_ROW_TWO,
} from '../../data/skills.js';

function StackGroup({ title, items }) {
  return (
    <div className="rounded-xl border border-line bg-surface/75 p-5 transition-colors hover:border-accent/40">
      <h3 className="font-mono text-xs uppercase tracking-widest text-muted">
        {title}
      </h3>
      <ul className="mt-4 flex flex-wrap gap-2.5">
        {items.map((skill) => (
          <li
            key={skill}
            className="inline-flex items-center gap-2 rounded-lg border border-line bg-card/90 px-3 py-2 font-mono text-xs text-ink transition-colors hover:border-accent/50"
          >
            <TechIcon name={skill} className="h-3.5 w-3.5 text-accent" />
            <span>{skill}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Skills() {
  const { primaryLanguage, backendAndData, frontend, tooling } = CORE_STACK;

  return (
    <section id="skills" className="relative border-b border-line/70 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            number="02"
            eyebrow="Technical Skills"
            title="Core stack & developer toolkit"
          />
        </Reveal>

        {/* Seamless Two-Row Opposite-Direction Technology Marquee */}
        <Reveal delay={0.05}>
          <div className="mb-10 rounded-2xl border border-line bg-surface/40 p-4 backdrop-blur-sm sm:p-5">
            <TechMarquee rowOne={MARQUEE_ROW_ONE} rowTwo={MARQUEE_ROW_TWO} />
          </div>
        </Reveal>

        {/* Compact Java-First Stack Hierarchy (strongest technologies first, zero % bars) */}
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Core Language Spotlight: Java */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-accent/50 bg-surface/85 p-6 shadow-[0_0_32px_rgba(214,163,106,0.06)]">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/15 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-accent">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                    {primaryLanguage.tag}
                  </span>
                  <span className="font-mono text-xs text-muted">01 / Primary</span>
                </div>

                <div className="mt-5 flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-accent/45 bg-card text-accent">
                    <TechIcon name={primaryLanguage.name} className="h-6 w-6 text-accent" />
                  </span>
                  <div>
                    <h3 className="text-2xl font-bold text-ink">
                      {primaryLanguage.name}
                    </h3>
                    <p className="mt-0.5 text-sm text-muted">
                      {primaryLanguage.focus}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-line pt-4">
                <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
                  {backendAndData.title}
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {backendAndData.items.map((item) => (
                    <li
                      key={item}
                      className="inline-flex items-center gap-2 rounded-lg border border-accent/30 bg-card px-3 py-1.5 font-mono text-xs text-ink"
                    >
                      <TechIcon name={item} className="h-3.5 w-3.5 text-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Frontend & Workflow Tooling */}
          <Reveal delay={0.12} className="grid gap-5 lg:col-span-7">
            <StackGroup title={frontend.title} items={frontend.items} />
            <StackGroup title={tooling.title} items={tooling.items} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
