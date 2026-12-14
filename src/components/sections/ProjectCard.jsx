import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Database,
  ExternalLink,
  GitMerge,
  Link2,
  Monitor,
  Server,
} from 'lucide-react';
import { TechIcon } from './TechMarquee.jsx';

const NODE_ICONS = [Monitor, Server, Database];

// Illustrative architecture/workflow diagram (clearly distinct from real app screenshots)
function ProjectIllustration({ project, activeNode, onSelectNode }) {
  const isSupportFlow = project.id === 'supportflow';

  return (
    <div className="mt-5 rounded-xl border border-line/90 bg-canvas/90 p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-accent">
          {isSupportFlow ? (
            <GitMerge className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span>{project.diagramLabel}</span>
        </span>
        <span className="rounded border border-line bg-surface/80 px-2 py-0.5 font-mono text-[10px] text-ink/75">
          Diagram · Select stage
        </span>
      </div>

      {/* 3-Node Horizontal Pipeline */}
      <div className="grid gap-2.5 sm:grid-cols-3">
        {project.diagramSteps.map((node, index) => {
          const Icon = NODE_ICONS[index] || Server;
          const isSelected = activeNode === index;

          return (
            <button
              key={node.title}
              type="button"
              onClick={() => onSelectNode(index)}
              className={`group/node relative flex flex-col rounded-lg border p-3 text-left transition-colors ${
                isSelected
                  ? 'border-accent/65 bg-card text-ink'
                  : 'border-line bg-surface/75 text-ink/80 hover:border-accent/40 hover:text-ink'
              }`}
            >
              <div className="flex items-center justify-between">
                <Icon
                  className={`h-4 w-4 ${isSelected ? 'text-accent' : 'text-muted'}`}
                  aria-hidden="true"
                />
                {index < project.diagramSteps.length - 1 && (
                  <ArrowRight
                    className="hidden h-3.5 w-3.5 text-accent/70 sm:block"
                    aria-hidden="true"
                  />
                )}
              </div>
              <span className="mt-2 font-mono text-xs font-semibold text-ink">
                {node.title}
              </span>
              <span className="mt-1 text-xs leading-snug text-ink/75">
                {node.sub}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected stage detail */}
      <p className="mt-3 border-t border-line/80 pt-3 text-xs leading-relaxed text-ink/90 sm:text-[13px]">
        <span className="font-mono text-accent">
          0{activeNode + 1} · {project.diagramSteps[activeNode].title}:{' '}
        </span>
        {project.diagramSteps[activeNode].detail}
      </p>
    </div>
  );
}

export default function ProjectCard({ project }) {
  const [activeNode, setActiveNode] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <article className="group flex h-full w-full flex-col justify-between rounded-2xl border border-line bg-surface/80 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/55 hover:bg-surface/90 sm:p-7">
      <div>
        {/* Top Row: Index, Title, Verified Live Demo (Linkify only) */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-accent">
              Project {project.index}
            </span>
            <h3 className="mt-1.5 text-2xl font-semibold text-ink">{project.name}</h3>
            <p className="mt-0.5 text-sm text-muted">{project.subtitle}</p>
          </div>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-canvas transition-opacity hover:opacity-90"
            >
              <span>Live Demo</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>

        {/* Compact Summary */}
        <p className="mt-3.5 text-sm leading-relaxed text-ink/90">
          {project.summary}
        </p>

        {/* Illustrative Visual Architecture / Workflow Diagram */}
        <ProjectIllustration
          project={project}
          activeNode={activeNode}
          onSelectNode={setActiveNode}
        />

        {/* Technology Stack Badges with recognizable icons */}
        <ul className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="inline-flex items-center gap-1.5 rounded-md border border-line bg-card/90 px-2.5 py-1 font-mono text-xs text-ink/90"
            >
              <TechIcon name={tech} className="h-3.5 w-3.5 shrink-0 text-accent" />
              <span>{tech}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Expandable Implemented Details */}
      <div className="mt-6 border-t border-line/80 pt-4">
        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          aria-expanded={isExpanded}
          className="inline-flex w-full items-center justify-between text-left font-mono text-xs uppercase tracking-wider text-accent transition-opacity hover:opacity-85"
        >
          <span>
            {isExpanded ? 'Hide Implementation Details' : 'View Implementation Details'}
          </span>
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-300 ${
              isExpanded ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-4 space-y-3 border-t border-line/60 pt-4">
                <p className="text-xs leading-relaxed text-ink/85 sm:text-sm">
                  <span className="font-mono uppercase tracking-wider text-accent">
                    Problem:{' '}
                  </span>
                  {project.problem}
                </p>

                <div>
                  <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-ink">
                    Implemented Features
                  </p>
                  <ul className="space-y-2">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-muted sm:text-sm"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </article>
  );
}
