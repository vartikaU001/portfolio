import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Database,
  ExternalLink,
  Layers,
  Monitor,
  Shield,
  Server,
} from 'lucide-react';

const STEP_ICONS = [Monitor, Shield, Server, Database];

export default function ProjectCard({ project }) {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <article className="group flex w-full flex-col justify-between rounded-2xl border border-line bg-surface/85 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 sm:p-8">
      <div>
        {/* Card header */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-accent">
              Project {project.index}
            </span>
            <h3 className="mt-1.5 text-2xl font-semibold text-ink">{project.name}</h3>
            <p className="mt-0.5 text-sm font-medium text-muted">{project.subtitle}</p>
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

        {/* Concise Overview */}
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[15px]">
          {project.overview}
        </p>

        {/* Visual Interactive Architecture Pipeline */}
        <div className="mt-6 rounded-xl border border-line bg-canvas/70 p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-accent">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Architecture Flow</span>
            </span>
            <span className="font-mono text-[11px] text-muted">
              Click a node to inspect
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {project.architectureFlow.map((node, index) => {
              const Icon = STEP_ICONS[index] || Server;
              const isSelected = activeStep === index;

              return (
                <button
                  key={node.step}
                  type="button"
                  onClick={() => setActiveStep(index)}
                  className={`relative flex flex-col items-start rounded-lg border p-2.5 text-left transition-colors ${
                    isSelected
                      ? 'border-accent/60 bg-card text-ink'
                      : 'border-line bg-surface/60 text-muted hover:border-line hover:text-ink'
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <Icon
                      className={`h-3.5 w-3.5 ${isSelected ? 'text-accent' : 'text-muted'}`}
                      aria-hidden="true"
                    />
                    {index < project.architectureFlow.length - 1 && (
                      <ArrowRight
                        className="hidden h-3 w-3 text-muted/60 sm:block"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <span className="mt-2 font-mono text-[11px] font-medium leading-tight">
                    {node.step}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="mt-3 border-t border-line pt-3 text-xs leading-relaxed text-ink/90">
            <span className="font-mono text-accent">
              0{activeStep + 1} · {project.architectureFlow[activeStep].step}:{' '}
            </span>
            {project.architectureFlow[activeStep].detail}
          </p>
        </div>

        {/* Concise Key Features */}
        <ul className="mt-5 space-y-2">
          {project.features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-muted"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                aria-hidden="true"
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Technology Stack Chips */}
      <div className="mt-6 border-t border-line pt-4">
        <ul className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-line bg-card px-2.5 py-1 font-mono text-xs text-ink"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
