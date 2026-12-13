import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  GitMerge,
  Layers,
} from 'lucide-react';
import { TechIcon } from './TechMarquee.jsx';

// Illustrative architecture/workflow preview (distinct from actual app screenshots)
function ProjectDiagram({ project, activeNode, onSelectNode }) {
  const isFourStep = project.architectureNodes.length === 4;

  return (
    <div className="mt-4 rounded-xl border border-line bg-[#111419]/90 p-3.5">
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-accent">
          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{project.diagramTitle}</span>
        </span>
        <span className="font-mono text-[10px] text-muted">Illustrative</span>
      </div>

      {/* Main Architecture / Workflow Steps */}
      <div
        className={`grid gap-2 ${
          isFourStep ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-1 sm:grid-cols-3'
        }`}
      >
        {project.architectureNodes.map((node, index) => {
          const isSelected = activeNode === index;
          return (
            <button
              key={node.title}
              type="button"
              onClick={() => onSelectNode(index)}
              className={`flex items-center justify-between gap-1.5 rounded-lg border px-2.5 py-2 text-left transition-colors ${
                isSelected
                  ? 'border-accent/65 bg-card text-ink'
                  : 'border-line bg-surface/60 text-muted hover:text-ink'
              }`}
            >
              <span className="font-mono text-[11px] font-medium leading-tight">
                {node.title}
              </span>
              {index < project.architectureNodes.length - 1 && (
                <ArrowRight
                  className="hidden h-3 w-3 shrink-0 text-accent/70 sm:block"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Optional Compact Sales & Support Workload Distribution Strip (SupportFlow) */}
      {project.workloadFlow && (
        <div className="mt-2.5 flex flex-wrap items-center gap-1.5 rounded-lg border border-line/70 bg-surface/40 px-2.5 py-2 font-mono text-[10px] text-muted">
          <GitMerge className="h-3 w-3 shrink-0 text-accent" aria-hidden="true" />
          <span className="text-ink/85">Routing:</span>
          {project.workloadFlow.map((stage, idx) => (
            <span key={stage} className="inline-flex items-center gap-1.5">
              <span className={idx === 1 ? 'text-accent' : ''}>{stage}</span>
              {idx < project.workloadFlow.length - 1 && (
                <ArrowRight className="h-2.5 w-2.5 text-muted/60" aria-hidden="true" />
              )}
            </span>
          ))}
        </div>
      )}

      {/* Selected stage concise detail */}
      <p className="mt-2.5 border-t border-line/70 pt-2 text-xs leading-relaxed text-muted">
        <span className="font-mono text-accent">
          {project.architectureNodes[activeNode].title}:{' '}
        </span>
        {project.architectureNodes[activeNode].detail}
      </p>
    </div>
  );
}

export default function ProjectCard({ project }) {
  const [activeNode, setActiveNode] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <article className="group flex w-full flex-col justify-between rounded-2xl border border-line bg-surface/75 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/55">
      <div>
        {/* Header: Title + Live Demo (Linkify only) */}
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-accent">
              Project {project.index}
            </span>
            <h3 className="mt-1 text-2xl font-semibold text-ink">{project.name}</h3>
            <p className="mt-0.5 text-xs font-medium text-muted">{project.subtitle}</p>
          </div>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-xs font-semibold text-canvas transition-opacity hover:opacity-90"
            >
              <span>Live Demo</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>

        {/* Short Description */}
        <p className="mt-3 text-sm leading-relaxed text-ink/85">
          {project.summary}
        </p>

        {/* Illustrative Architecture / Workflow Diagram */}
        <ProjectDiagram
          project={project}
          activeNode={activeNode}
          onSelectNode={setActiveNode}
        />

        {/* Compact Key Features (3-4 crisp points) */}
        <ul className="mt-4 space-y-1.5">
          {project.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-xs leading-relaxed text-muted sm:text-[13px]"
            >
              <CheckCircle2
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Recognizable Tech Badges */}
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="inline-flex items-center gap-1.5 rounded-md border border-line bg-card/85 px-2.5 py-1 font-mono text-[11px] text-ink/90"
            >
              <TechIcon name={tech} className="h-3.5 w-3.5 text-accent" />
              <span>{tech}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Expandable Implementation Details */}
      <div className="mt-5 border-t border-line/80 pt-3.5">
        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          aria-expanded={isExpanded}
          className="inline-flex w-full items-center justify-between text-left font-mono text-[11px] uppercase tracking-wider text-accent transition-opacity hover:opacity-85"
        >
          <span>
            {isExpanded ? 'Hide Technical Details' : 'Expand Implementation Details'}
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
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-3.5 space-y-2.5 border-t border-line/60 pt-3.5">
                <p className="text-xs leading-relaxed text-muted">
                  <span className="font-mono uppercase tracking-wider text-ink">
                    Problem:{' '}
                  </span>
                  {project.problem}
                </p>

                <ul className="space-y-1.5">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-xs leading-relaxed text-muted"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </article>
  );
}
