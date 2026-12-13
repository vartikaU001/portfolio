import { Award, PenTool, Sparkles } from 'lucide-react';
import Reveal from '../common/Reveal.jsx';
import SectionHeader from '../common/SectionHeader.jsx';
import { ACHIEVEMENTS } from '../../data/education.js';

const ITEM_ICONS = {
  rotaract: Sparkles,
  'multicon-poster': Award,
  'department-magazine': PenTool,
};

export default function Achievements() {
  return (
    <section id="achievements" className="relative border-b border-line py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            number="06"
            eyebrow="Activities & Recognition"
            title="Leadership & honors"
          />
        </Reveal>

        {/* Clean Editorial List with Hairline Dividers (no rectangular cards) */}
        <ul className="divide-y divide-line border-y border-line">
          {ACHIEVEMENTS.map((item, index) => {
            const Icon = ITEM_ICONS[item.id] || Award;
            return (
              <Reveal key={item.id} delay={index * 0.06}>
                <li className="group flex flex-col gap-4 py-6 transition-colors sm:flex-row sm:items-start sm:justify-between sm:gap-8">
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-accent transition-colors group-hover:border-accent/50">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-ink transition-colors group-hover:text-accent sm:text-lg">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 pl-13 font-mono text-[11px] uppercase tracking-widest text-muted sm:pl-0 sm:pt-1">
                    {item.category}
                  </span>
                </li>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
