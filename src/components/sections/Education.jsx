import Reveal from '../common/Reveal.jsx';
import SectionHeader from '../common/SectionHeader.jsx';
import { EDUCATION } from '../../data/education.js';

export default function Education() {
  return (
    <section id="education" className="relative border-b border-line/70 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            number="05"
            eyebrow="Education"
            title="Academic timeline"
          />
        </Reveal>

        {/* Clean Vertical Academic Timeline (no ordinary rectangular cards) */}
        <ol className="relative ml-2 space-y-10 border-l border-line pl-7 sm:ml-4 sm:pl-10">
          {EDUCATION.map((item, index) => {
            const titleText = item.field
              ? `B.E. ${item.field}`
              : item.id === 'hsc'
                ? 'HSC'
                : 'SSC';

            const scoreDisplay =
              item.scoreLabel === 'CGPA'
                ? `${item.year} | CGPA: ${item.scoreValue}`
                : `${item.year} | ${item.scoreValue}`;

            return (
              <Reveal key={item.id} delay={index * 0.06}>
                <li className="relative">
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[35px] top-2 rounded-full border-2 border-[#050608] sm:-left-[47px] ${
                      item.highlight
                        ? 'h-4 w-4 bg-accent ring-4 ring-accent/20'
                        : 'h-3 w-3 bg-card ring-2 ring-line'
                    }`}
                  />

                  <div className="flex flex-col gap-3 border-b border-line/50 pb-6 sm:flex-row sm:items-baseline sm:justify-between">
                    <div>
                      <h3
                        className={
                          item.highlight
                            ? 'text-2xl font-semibold text-ink sm:text-[26px]'
                            : 'text-lg font-semibold text-ink/90'
                        }
                      >
                        {titleText}
                      </h3>
                      <p className="mt-1 text-sm text-muted sm:text-base">
                        {item.institution}
                      </p>
                    </div>

                    <span
                      className={`shrink-0 font-mono text-xs tracking-wider sm:text-sm ${
                        item.highlight
                          ? 'inline-flex items-center rounded-full border border-accent/45 bg-accent/15 px-3.5 py-1 font-medium text-accent'
                          : 'text-muted'
                      }`}
                    >
                      {scoreDisplay}
                    </span>
                  </div>
                </li>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
