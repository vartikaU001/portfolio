import { ArrowDown, ArrowRight } from 'lucide-react';
import Reveal from '../common/Reveal.jsx';
import SectionHeader from '../common/SectionHeader.jsx';
import TechMarquee, { TechIcon } from './TechMarquee.jsx';
import {
  BACKEND_PIPELINE,
  FRONTEND_PAIR,
  MARQUEE_ROW_ONE,
  MARQUEE_ROW_TWO,
  SKILL_TAXONOMY,
} from '../../data/skills.js';

export default function Skills() {
  return (
    <section id="skills" className="relative border-b border-line/70 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            number="02"
            eyebrow="Technology Stack"
            title="Java-first backend & full-stack toolkit"
          />
        </Reveal>

        {/* Two-Row Opposite-Direction Technology Marquee */}
        <Reveal delay={0.05}>
          <div className="mb-10 rounded-2xl border border-line bg-[#111419]/85 p-4 sm:p-5">
            <TechMarquee rowOne={MARQUEE_ROW_ONE} rowTwo={MARQUEE_ROW_TWO} />
          </div>
        </Reveal>

        {/* Visual Architecture Flow: Java -> Spring Boot -> REST APIs -> MySQL + Frontend */}
        <Reveal delay={0.08}>
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Primary Backend Flow (8 cols) */}
            <div className="rounded-2xl border border-line bg-surface/75 p-6 lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-widest text-accent">
                  Backend Architecture Flow
                </span>
                <span className="font-mono text-[11px] text-muted">
                  Core Engineering Stack
                </span>
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
                {BACKEND_PIPELINE.map((step, index) => (
                  <div
                    key={step.name}
                    className="flex flex-1 flex-col items-center gap-3 sm:flex-row"
                  >
                    <div
                      className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-3 transition-colors ${
                        step.primary
                          ? 'border-accent/65 bg-accent/15 shadow-[0_0_24px_rgba(214,163,106,0.1)]'
                          : 'border-line bg-card/85 hover:border-accent/40'
                      }`}
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                          step.primary
                            ? 'border-accent/50 bg-[#111419] text-accent'
                            : 'border-line bg-[#111419] text-accent'
                        }`}
                      >
                        <TechIcon name={step.name} className="h-4 w-4 text-accent" />
                      </span>
                      <div className="min-w-0">
                        <p
                          className={`truncate font-mono text-xs font-semibold ${
                            step.primary ? 'text-accent' : 'text-ink'
                          }`}
                        >
                          {step.name}
                        </p>
                        <p className="truncate text-[11px] text-muted">{step.role}</p>
                      </div>
                    </div>

                    {index < BACKEND_PIPELINE.length - 1 && (
                      <>
                        <ArrowRight
                          className="hidden h-4 w-4 shrink-0 text-accent/70 sm:block"
                          aria-hidden="true"
                        />
                        <ArrowDown
                          className="h-4 w-4 shrink-0 text-accent/70 sm:hidden"
                          aria-hidden="true"
                        />
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Frontend Stack Pairing (4 cols) */}
            <div className="flex flex-col justify-between rounded-2xl border border-line bg-surface/75 p-6 lg:col-span-4">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-muted">
                  Frontend Interface
                </span>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row lg:flex-col">
                  {FRONTEND_PAIR.map((tech) => (
                    <div
                      key={tech.name}
                      className="flex flex-1 items-center gap-3 rounded-xl border border-line bg-card/85 px-3.5 py-3 transition-colors hover:border-accent/40"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-[#111419]">
                        <TechIcon name={tech.name} className="h-4 w-4 text-accent" />
                      </span>
                      <div>
                        <p className="font-mono text-xs font-semibold text-ink">
                          {tech.name}
                        </p>
                        <p className="text-[11px] text-muted">{tech.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Compact Hairline-Separated Taxonomy (no generic boxed cards or % bars) */}
        <Reveal delay={0.12}>
          <dl className="mt-8 divide-y divide-line rounded-2xl border border-line bg-[#111419]/75">
            {SKILL_TAXONOMY.map((group) => (
              <div
                key={group.title}
                className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <dt className="font-mono text-xs uppercase tracking-wider text-muted">
                  {group.title}
                </dt>
                <dd className="flex flex-wrap gap-2">
                  {group.items.map((item) => {
                    const isJava = item === 'Java';
                    return (
                      <span
                        key={item}
                        className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-xs ${
                          isJava
                            ? 'border-accent/60 bg-accent/15 font-semibold text-accent'
                            : 'border-line bg-card/85 text-ink/90'
                        }`}
                      >
                        <TechIcon name={item} className="h-3.5 w-3.5 text-accent" />
                        <span>{item}</span>
                      </span>
                    );
                  })}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
