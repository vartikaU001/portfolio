import { useState } from 'react';
import { Coffee, FileCode2, Terminal } from 'lucide-react';
import Reveal from '../common/Reveal.jsx';
import SectionHeader from '../common/SectionHeader.jsx';

// Structured line-by-line Java tokens for safe JSX syntax highlighting
const JAVA_LINES = [
  {
    tokens: [
      { text: 'public class ', cls: 'text-accent' },
      { text: 'VartikaUpadhyay', cls: 'text-[#e5c07b]' },
      { text: ' {', cls: 'text-ink' },
    ],
  },
  { tokens: [] },
  {
    tokens: [
      { text: '    ', cls: '' },
      { text: 'String ', cls: 'text-[#93c5fd]' },
      { text: 'role', cls: 'text-ink' },
      { text: ' = ', cls: 'text-muted' },
      { text: '"Aspiring Software Developer"', cls: 'text-[#a7f3d0]' },
      { text: ';', cls: 'text-muted' },
    ],
  },
  {
    active: true,
    tokens: [
      { text: '    ', cls: '' },
      { text: 'String ', cls: 'text-[#93c5fd]' },
      { text: 'coreLanguage', cls: 'text-ink' },
      { text: ' = ', cls: 'text-muted' },
      { text: '"Java"', cls: 'text-[#a7f3d0]' },
      { text: ';', cls: 'text-muted' },
    ],
  },
  { tokens: [] },
  {
    tokens: [
      { text: '    ', cls: '' },
      { text: 'String[] ', cls: 'text-[#93c5fd]' },
      { text: 'backendStack', cls: 'text-ink' },
      { text: ' = {', cls: 'text-muted' },
      { text: '"Spring Boot"', cls: 'text-[#a7f3d0]' },
      { text: ', ', cls: 'text-muted' },
      { text: '"REST APIs"', cls: 'text-[#a7f3d0]' },
      { text: ', ', cls: 'text-muted' },
      { text: '"MySQL"', cls: 'text-[#a7f3d0]' },
      { text: '};', cls: 'text-muted' },
    ],
  },
  {
    tokens: [
      { text: '    ', cls: '' },
      { text: 'String[] ', cls: 'text-[#93c5fd]' },
      { text: 'frontendStack', cls: 'text-ink' },
      { text: ' = {', cls: 'text-muted' },
      { text: '"React.js"', cls: 'text-[#a7f3d0]' },
      { text: ', ', cls: 'text-muted' },
      { text: '"JavaScript"', cls: 'text-[#a7f3d0]' },
      { text: '};', cls: 'text-muted' },
    ],
  },
  { tokens: [] },
  {
    tokens: [
      { text: '    ', cls: '' },
      { text: 'String[] ', cls: 'text-[#93c5fd]' },
      { text: 'interests', cls: 'text-ink' },
      { text: ' = {', cls: 'text-muted' },
    ],
  },
  {
    tokens: [
      { text: '        ', cls: '' },
      { text: '"Backend Development"', cls: 'text-[#a7f3d0]' },
      { text: ', ', cls: 'text-muted' },
      { text: '"Full-Stack Applications"', cls: 'text-[#a7f3d0]' },
      { text: ',', cls: 'text-muted' },
    ],
  },
  {
    tokens: [
      { text: '        ', cls: '' },
      { text: '"API Integration"', cls: 'text-[#a7f3d0]' },
      { text: ', ', cls: 'text-muted' },
      { text: '"Problem Solving"', cls: 'text-[#a7f3d0]' },
    ],
  },
  { tokens: [{ text: '    };', cls: 'text-muted' }] },
  { tokens: [] },
  {
    tokens: [
      { text: '    ', cls: '' },
      { text: 'public void ', cls: 'text-accent' },
      { text: 'buildSoftware', cls: 'text-[#e5c07b]' },
      { text: '() {', cls: 'text-ink' },
    ],
  },
  {
    tokens: [
      { text: '        ', cls: '' },
      { text: 'System.out.println', cls: 'text-[#93c5fd]' },
      { text: '(', cls: 'text-muted' },
    ],
  },
  {
    tokens: [
      { text: '            ', cls: '' },
      { text: '"Turning ideas into working applications."', cls: 'text-[#a7f3d0]' },
    ],
  },
  { tokens: [{ text: '        );', cls: 'text-muted' }] },
  { tokens: [{ text: '    }', cls: 'text-ink' }] },
  { tokens: [{ text: '}', cls: 'text-ink', cursor: true }] },
];

const ILLUSTRATIVE_OUTPUT = [
  { label: 'Role', value: 'Aspiring Software Developer' },
  { label: 'Core', value: 'Java -> Spring Boot -> REST APIs -> MySQL' },
  { label: 'Frontend', value: 'React.js + JavaScript' },
  { label: 'Stdout', value: 'Turning ideas into working applications.' },
];

const JAVA_CONCEPTS = [
  {
    term: 'Typed Fields & Arrays',
    detail: 'Groups backend, frontend, and engineering interests with explicit String and String[] types.',
  },
  {
    term: 'Object-Oriented Design',
    detail: 'Mirrors how Spring Boot models encapsulate state and behavior cleanly.',
  },
  {
    term: 'buildSoftware()',
    detail: 'Reflects turning requirements into working API- and database-backed software.',
  },
];

export default function JavaWorkspace() {
  const [panelView, setPanelView] = useState('terminal');

  return (
    <section id="workspace" className="relative border-b border-line/70 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            number="00"
            eyebrow="Java Developer Profile"
            title="Inside My Developer Workspace"
            description="An illustrative Java class representing my core language, backend focus, and full-stack toolkit."
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left 7 Columns: Professional Java IDE Panel */}
          <Reveal className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-line bg-[#111419] shadow-xl">
              {/* IDE Window Tab Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface/90 px-4 py-2.5">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-line" />
                    <span className="h-2.5 w-2.5 rounded-full bg-line" />
                    <span className="h-2.5 w-2.5 rounded-full bg-accent/70" />
                  </div>

                  <div className="inline-flex items-center gap-2 rounded-md border border-line bg-[#111419] px-3 py-1 font-mono text-xs text-ink">
                    <Coffee className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    <span>VartikaUpadhyay.java</span>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent">
                  <FileCode2 className="h-3 w-3" aria-hidden="true" />
                  <span>Java Profile</span>
                </span>
              </div>

              {/* Code Gutter + Syntax-Highlighted Lines + Active Line Highlight */}
              <div className="overflow-x-auto py-3.5 font-mono text-[11.5px] leading-6 sm:text-[13px]">
                <div className="min-w-[440px]">
                  {JAVA_LINES.map((line, index) => (
                    <div
                      key={index}
                      className={`flex px-4 transition-colors ${
                        line.active
                          ? 'border-l-2 border-accent/80 bg-accent/[0.07]'
                          : 'border-l-2 border-transparent hover:bg-surface/40'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`w-7 shrink-0 select-none pr-3 text-right ${
                          line.active ? 'text-accent' : 'text-muted/45'
                        }`}
                      >
                        {index + 1}
                      </span>
                      <code className="whitespace-pre">
                        {line.tokens.length === 0 ? (
                          ' '
                        ) : (
                          <>
                            {line.tokens.map((token, tokenIdx) => (
                              <span key={tokenIdx} className={token.cls}>
                                {token.text}
                                {token.cursor && (
                                  <span
                                    aria-hidden="true"
                                    className="ml-1 inline-block h-3.5 w-[2px] align-middle bg-accent motion-safe:animate-pulse"
                                  />
                                )}
                              </span>
                            ))}
                          </>
                        )}
                      </code>
                    </div>
                  ))}
                </div>
              </div>

              {/* Editor Status Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-surface/75 px-4 py-1.5 font-mono text-[11px] text-muted">
                <span>UTF-8 · LF · Illustrative Class</span>
                <span className="text-accent">Active: Ln 4 · Core Language</span>
              </div>
            </div>
          </Reveal>

          {/* Right 5 Columns: Compact Illustrative Console & Concise Approach */}
          <Reveal delay={0.08} className="flex flex-col gap-5 lg:col-span-5">
            {/* Illustrative Terminal Preview */}
            <div className="overflow-hidden rounded-2xl border border-line bg-[#111419]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-surface/90 px-4 py-2.5">
                <span className="inline-flex items-center gap-2 font-mono text-xs text-ink">
                  <Terminal className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  <span>Console Preview</span>
                </span>

                <div
                  role="tablist"
                  aria-label="Workspace panel view"
                  className="inline-flex rounded-md border border-line bg-[#111419] p-0.5 font-mono text-[10px]"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={panelView === 'terminal'}
                    onClick={() => setPanelView('terminal')}
                    className={`rounded px-2 py-0.5 transition-colors ${
                      panelView === 'terminal'
                        ? 'bg-card text-accent'
                        : 'text-muted hover:text-ink'
                    }`}
                  >
                    Output
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={panelView === 'concepts'}
                    onClick={() => setPanelView('concepts')}
                    className={`rounded px-2 py-0.5 transition-colors ${
                      panelView === 'concepts'
                        ? 'bg-card text-accent'
                        : 'text-muted hover:text-ink'
                    }`}
                  >
                    Structure
                  </button>
                </div>
              </div>

              <div className="p-4 font-mono text-xs leading-relaxed">
                {panelView === 'terminal' ? (
                  <div className="space-y-2.5">
                    <p className="text-[11px] text-muted">
                      // Illustrative output preview (static UI, not live JVM execution)
                    </p>
                    <div className="space-y-1.5 border-t border-line/70 pt-2.5">
                      {ILLUSTRATIVE_OUTPUT.map((row) => (
                        <div key={row.label} className="flex gap-2">
                          <span className="w-16 shrink-0 text-accent/90">
                            {row.label}:
                          </span>
                          <span className="text-ink/90">{row.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <ul className="space-y-3 font-sans">
                    {JAVA_CONCEPTS.map((note) => (
                      <li
                        key={note.term}
                        className="border-b border-line/60 pb-2.5 last:border-b-0 last:pb-0"
                      >
                        <p className="font-mono text-[11px] font-semibold text-accent">
                          {note.term}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-muted">
                          {note.detail}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* Balanced Engineering Approach Panel (tight spacing, zero empty dead space) */}
            <div className="rounded-2xl border border-line bg-surface/75 p-5">
              <p className="font-mono text-[11px] uppercase tracking-widest text-accent">
                Why Java First
              </p>
              <h3 className="mt-1.5 text-base font-semibold text-ink sm:text-lg">
                Structured backend thinking paired with full-stack delivery
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Java builds strong object-oriented habits and type safety—the exact
                foundation behind my Spring Boot REST APIs and MySQL schemas, paired
                with React.js on the frontend.
              </p>

              <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-line/70 pt-3.5 font-mono text-[11px]">
                <div className="rounded-lg border border-line bg-card/65 px-3 py-2">
                  <span className="block text-muted">Backend Core</span>
                  <span className="mt-0.5 block text-ink">Java · Spring Boot</span>
                </div>
                <div className="rounded-lg border border-line bg-card/65 px-3 py-2">
                  <span className="block text-muted">UI &amp; Data</span>
                  <span className="mt-0.5 block text-ink">React.js · MySQL</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
