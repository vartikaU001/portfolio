import { Code2, Database, Layout, Server, Wrench } from 'lucide-react';
import Reveal from '../common/Reveal.jsx';
import SectionHeader from '../common/SectionHeader.jsx';
import { SKILL_CATEGORIES } from '../../data/skills.js';

const CATEGORY_ICONS = {
  languages: Code2,
  frontend: Layout,
  backend: Server,
  databases: Database,
  tools: Wrench,
};

// Minimalist monochrome/accent geometric badges for each technology
function TechIcon({ name }) {
  const key = name.toLowerCase();

  if (key.includes('react')) {
    return (
      <svg className="h-3.5 w-3.5 text-accent" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="2" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="currentColor" strokeWidth="1.4" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" stroke="currentColor" strokeWidth="1.4" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    );
  }

  if (key.includes('mysql') || key.includes('database')) {
    return <Database className="h-3.5 w-3.5 text-accent" aria-hidden="true" />;
  }

  if (key.includes('spring') || key.includes('rest')) {
    return <Server className="h-3.5 w-3.5 text-accent" aria-hidden="true" />;
  }

  if (key.includes('git') || key.includes('postman')) {
    return <Wrench className="h-3.5 w-3.5 text-accent" aria-hidden="true" />;
  }

  return <Code2 className="h-3.5 w-3.5 text-accent" aria-hidden="true" />;
}

export default function Skills() {
  return (
    <section id="skills" className="relative border-b border-line py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            number="02"
            eyebrow="Technical Skills"
            title="Core stack & tools"
          />
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, index) => {
            const CategoryIcon = CATEGORY_ICONS[category.id] || Code2;
            return (
              <Reveal key={category.id} delay={index * 0.05}>
                <div className="flex h-full flex-col justify-between rounded-xl border border-line bg-surface/80 p-6 transition-colors hover:border-accent/45">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-card text-accent">
                        <CategoryIcon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h3 className="text-base font-semibold text-ink">
                        {category.title}
                      </h3>
                    </div>
                    <span className="font-mono text-xs text-muted">
                      0{index + 1}
                    </span>
                  </div>

                  <ul className="mt-5 flex flex-wrap gap-2.5">
                    {category.items.map((skill) => (
                      <li
                        key={skill}
                        className="inline-flex items-center gap-2 rounded-lg border border-line bg-card px-3 py-2 font-mono text-xs text-ink transition-colors hover:border-accent/50"
                      >
                        <TechIcon name={skill} />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
