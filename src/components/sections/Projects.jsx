import { ArrowUpRight, Github } from 'lucide-react';
import Reveal from '../common/Reveal.jsx';
import SectionHeader from '../common/SectionHeader.jsx';
import ProjectCard from './ProjectCard.jsx';
import { PROJECTS } from '../../data/projects.js';
import { PROFILE } from '../../data/profile.js';

export default function Projects() {
  return (
    <section id="projects" className="relative border-b border-line py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            number="04"
            eyebrow="Featured Projects"
            title="Full-stack systems I've built"
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.08} className="flex">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12}>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
            <p className="text-sm text-muted">
              Explore more of my code and repositories on GitHub.
            </p>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2 text-sm font-medium text-accent transition-colors hover:border-accent/50"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>github.com/vartikaU001</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
