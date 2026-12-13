import { useState } from 'react';
import { Coffee, Terminal } from 'lucide-react';
import Reveal from '../common/Reveal.jsx';
import SectionHeader from '../common/SectionHeader.jsx';

// Structured line-by-line Java tokens for clean, authentic IDE syntax highlighting
const JAVA_LINES = [
  [
    { text: 'public class ', cls: 'text-accent' },
    { text: 'VartikaUpadhyay', cls: 'text-[#e5c07b]' },
    { text: ' {', cls: 'text-ink' },
  ],
  [],
  [
    { text: '    ', cls: '' },
    { text: 'String ', cls: 'text-[#93c5fd]' },
    { text: 'role', cls: 'text-ink' },
    { text: ' = ', cls: 'text-muted' },
    { text: '"Aspiring Software Developer"', cls: 'text-[#a7f3d0]' },
    { text: ';', cls: 'text-muted' },
  ],
  [],
  [
    { text: '    ', cls: '' },
    { text: 'String ', cls: 'text-[#93c5fd]' },
    { text: 'coreLanguage', cls: 'text-ink' },
    { text: ' = ', cls: 'text-muted' },
    { text: '"Java"', cls: 'text-[#a7f3d0]' },
    { text: ';', cls: 'text-muted' },
  ],
  [],
  [
    { text: '    ', cls: '' },
    { text: 'String[] ', cls: 'text-[#93c5fd]' },
    { text: 'backendStack', cls: 'text-ink' },
    { text: ' = {', cls: 'text-muted' },
  ],
  [
    { text: '        ', cls: '' },
    { text: '"Spring Boot"', cls: 'text-[#a7f3d0]' },
    { text: ', ', cls: 'text-muted' },
    { text: '"REST APIs"', cls: 'text-[#a7f3d0]' },
    { text: ', ', cls: 'text-muted' },
    { text: '"MySQL"', cls: 'text-[#a7f3d0]' },
  ],
  [{ text: '    };', cls: 'text-muted' }],
  [],
  [
    { text: '    ', cls: '' },
    { text: 'String[] ', cls: 'text-[#93c5fd]' },
    { text: 'frontendStack', cls: 'text-ink' },
    { text: ' = {', cls: 'text-muted' },
  ],
  [
    { text: '        ', cls: '' },
    { text: '"React.js"', cls: 'text-[#a7f3d0]' },
    { text: ', ', cls: 'text-muted' },
    { text: '"JavaScript"', cls: 'text-[#a7f3d0]' },
  ],
  [{ text: '    };', cls: 'text-muted' }],
  [],
  [
    { text: '    ', cls: '' },
    { text: 'String[] ', cls: 'text-[#93c5fd]' },
    { text: 'interests', cls: 'text-ink' },
    { text: ' = {', cls: 'text-muted' },
  ],
  [
    { text: '        ', cls: '' },
    { text: '"Backend Development"', cls: 'text-[#a7f3d0]' },
    { text: ', ', cls: 'text-muted' },
    { text: '"Full-Stack Applications"', cls: 'text-[#a7f3d0]' },
    { text: ',', cls: 'text-muted' },
  ],
  [
    { text: '        ', cls: '' },
    { text: '"API Integration"', cls: 'text-[#a7f3d0]' },
    { text: ', ', cls: 'text-muted' },
    { text: '"Problem Solving"', cls: 'text-[#a7f3d0]' },
  ],
  [{ text: '    };', cls: 'text-muted' }],
  [],
  [
    { text: '    ', cls: '' },
    { text: 'public void ', cls: 'text-accent' },
    { text: 'buildSoftware', cls: 'text-[#e5c07b]' },
    { text: '() {', cls: 'text-ink' },
  ],
  [
    { text: '        ', cls: '' },
    { text: 'System.out.println', cls: 'text-[#93c5fd]' },
    { text: '(', cls: 'text-muted' },
  ],
  [
    { text: '            ', cls: '' },
    { text: '"Turning ideas into working applications."', cls: 'text-[#a7f3d0]' },
  ],
  [{ text: '        );', cls: 'text-muted' }],
  [{ text: '    }', cls: 'text-ink' }],
  [{ text: '}', cls: 'text-ink', cursor: true }],
];

const TERMINAL_OUTPUT = [
  { label: 'Class', value: 'VartikaUpadhyay.java (Illustrative Profile)' },
  { label: 'Role', value: 'Aspiring Software Developer' },
  { label: 'Core', value: 'Java -> Spring Boot -> REST APIs -> MySQL' },
  { label: 'UI', value: 'React.js + JavaScript' },
  { label: 'Stdout', value: 'Turning ideas into working applications.' },
];

const JAVA_NOTES = [
  {
    term: 'Typed Fields & Arrays',
    detail: 'Groups backend, frontend, and engineering interests with explicit String and String[] types.',
  },
  {
    term: 'Object-Oriented Structure',
    detail: 'Mirrors how Spring Boot backend models encapsulate state and behavior cleanly.',
  },
  {
    term: 'buildSoftware() Method',
    detail: 'Represents a practical focus on shipping working, API- and database-backed software.',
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
            description="An illustrative Java class representing my core programming language, backend focus, and full-stack toolkit."
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left 7 Columns: Professional Java IDE Panel */}
          <Reveal className="lg:col-span-7">
            <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-[#111419] shadow-xl">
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

                <span className="rounded-full border border-accent/40 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent">
                  Java
                </span>
              </div>

              {/* Code Gutter + Syntax-Highlighted Lines */}
              <div className="flex-1 overflow-x-auto py-4 font-mono text-xs leading-6 sm:text-[13px]">
                <div className="min-w-[460px]">
                  {JAVA_LINES.map((tokens, index) => (
                    <div
                      key={index}
                      className="flex px-4 transition-colors hover:bg-surface/40"
                    >
                      <span
                        aria-hidden="true"
                        className="w-8 shrink-0 select-none pr-4 text-right text-muted/45"
                      >
                        {index + 1}
                      </span>
                      <code className="whitespace-pre">
                        {tokens.length === 0 ? (
                          ' '
                        ) : (
                          <>
                            {tokens.map((token, tokenIdx) => (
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
              <div className="flex items-center justify-between border-t border-line bg-surface/70 px-4 py-1.5 font-mono text-[11px] text-muted">
                <span>UTF-8 · LF · Illustrative Class</span>
                <span className="text-accent">Ln 25, Col 2</span>
              </div>
            </div>
          </Reveal>

          {/* Right 5 Columns: Illustrative Terminal Output & Engineering Approach */}
          <Reveal delay={0.08} className="flex flex-col gap-5 lg:col-span-5">
            {/* Terminal Output Window */}
            <div className="overflow-hidden rounded-2xl border border-line bg-[#111419]">
              <div className="flex items-center justify-between border-b border-line bg-surface/90 px-4 py-2.5">
                <span className="inline-flex items-center gap-2 font-mono text-xs text-ink">
                  <Terminal className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  <span>Console Output</span>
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
                  <div className="space-y-2">
                    <p className="text-muted">
                      <span className="text-accent">$</span> java VartikaUpadhyay{' '}
                      <span className="text-muted/60">// illustrative</span>
                    </p>
                    <div className="space-y-1.5 border-t border-line/70 pt-2.5">
                      {TERMINAL_OUTPUT.map((row) => (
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
                    {JAVA_NOTES.map((note) => (
                      <li key={note.term} className="border-b border-line/60 pb-2.5 last:border-b-0 last:pb-0">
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

            {/* Brief Recruiter Explanation */}
            <div className="flex-1 rounded-2xl border border-line bg-surface/75 p-6">
              <p className="font-mono text-[11px] uppercase tracking-widest text-accent">
                Why Java First
              </p>
              <h3 className="mt-2 text-lg font-semibold text-ink">
                Structured backend thinking paired with full-stack delivery
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                Java gives me strong object-oriented fundamentals and type safety,
                which I apply directly when building Spring Boot REST APIs and MySQL
                data layers—connected to React.js interfaces on the frontend.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
