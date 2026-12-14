import { Briefcase } from 'lucide-react';
import Reveal from '../common/Reveal.jsx';
import SectionHeader from '../common/SectionHeader.jsx';
import { EXPERIENCES } from '../../data/experience.js';

export default function Experience() {
  return (
    <section id="experience" className="relative border-b border-line/70 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            number="03"
            eyebrow="Experience"
            title="Professional timeline"
          />
        </Reveal>

        {/* Vertical rail sits on the outer edge; each item pads inward so left-0 -translate-x-1/2 centers dots at all widths */}
        <div className="relative ml-2 space-y-10 border-l border-line sm:ml-4">
          {EXPERIENCES.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.08}>
              <div className="relative pl-6 sm:pl-10">
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-7 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-[#050608] ${
                    item.current
                      ? 'bg-accent ring-4 ring-accent/20'
                      : 'bg-card ring-2 ring-line'
                  }`}
                />

                <article
                  className={`rounded-xl border p-6 backdrop-blur-sm transition-colors sm:p-7 ${
                    item.current
                      ? 'border-accent/45 bg-surface/65'
                      : 'border-line/80 bg-surface/40'
                  }`}
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-xl font-semibold text-ink">{item.role}</h3>
                        {item.current && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/15 px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent">
                            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                            Current
                          </span>
                        )}
                      </div>
                      <p className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-muted">
                        <Briefcase className="h-4 w-4 text-accent" aria-hidden="true" />
                        <span>{item.company}</span>
                      </p>
                    </div>

                    <span className="shrink-0 font-mono text-xs uppercase tracking-wider text-muted">
                      {item.period}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2 border-t border-line/70 pt-4">
                    {item.responsibilities.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm leading-relaxed text-muted"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {item.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-line bg-card/85 px-2.5 py-1 font-mono text-xs text-ink/90"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
