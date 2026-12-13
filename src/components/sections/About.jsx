import { Code2, Database, ShieldCheck, Webhook } from 'lucide-react';
import Reveal from '../common/Reveal.jsx';
import SectionHeader from '../common/SectionHeader.jsx';
import { PROFILE } from '../../data/profile.js';

const HIGHLIGHTS = [
  {
    icon: Code2,
    label: 'Full-Stack Focus',
    value: 'React.js + Spring Boot',
  },
  {
    icon: Webhook,
    label: 'API Diagnostics',
    value: 'REST, Webhooks & Postman',
  },
  {
    icon: Database,
    label: 'Backend Data',
    value: 'MySQL Query & Schema Design',
  },
  {
    icon: ShieldCheck,
    label: 'Academic Track',
    value: 'Cyber Security · 9.61 CGPA',
  },
];

export default function About() {
  return (
    <section id="about" className="relative border-b border-line py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            number="01"
            eyebrow="About"
            title="Engineering mindset & background"
          />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Concise Story */}
          <Reveal className="space-y-4 lg:col-span-6">
            {PROFILE.about.map((paragraph, index) => (
              <p key={index} className="text-base leading-relaxed text-muted sm:text-[17px]">
                {paragraph}
              </p>
            ))}
          </Reveal>

          {/* Compact Visual Highlight Strips (fewer heavy cards) */}
          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="divide-y divide-line rounded-2xl border border-line bg-surface/75">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-card/50"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-card text-accent">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs uppercase tracking-wider text-muted">
                        {item.label}
                      </span>
                    </div>
                    <span className="text-right text-sm font-medium text-ink">
                      {item.value}
                    </span>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
