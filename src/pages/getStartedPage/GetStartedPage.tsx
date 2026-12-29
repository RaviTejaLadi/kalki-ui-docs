import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Boxes,
  CheckCircle2,
  Clock,
  Code2,
  Eye,
  Layers,
  LayoutGrid,
  MoonStar,
  Package,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Alert, AlertBody, AlertHeader, Button, Stepper, Tab, Tabs } from 'kalki-ui';
import Head from '@/components/Head';
import { SyntaxHighlighter } from '@/components/shared/SyntaxHighLighter/SyntaxHighLighter';
import { TOTAL_BLOCKS_COUNT } from '@/components/Layout/BlocksLayout/categorizedBlocksRoutes';
import { usage } from './tabsData';
import { compExampleCode, componentCode, setupSnippet } from './Snippet';

const requirements = [
  { label: 'React', value: '^16.8 – ^19' },
  { label: 'TypeScript', value: 'Built-in .d.ts' },
  { label: 'Tailwind CSS', value: 'Not required' },
  { label: 'CSS Scoping', value: '.kalki-ui' },
];

const nextSteps = [
  {
    title: 'Components catalog',
    description: 'Interactive playgrounds, live examples, and full prop tables for every component.',
    to: '/components',
    icon: Boxes,
  },
  {
    title: 'Live showcase',
    description: 'Scan all components together in your current light or dark appearance.',
    to: '/components-showcase',
    icon: LayoutGrid,
  },
  {
    title: `${TOTAL_BLOCKS_COUNT} UI Blocks`,
    description: 'Copy-paste responsive sections with Desktop, Tablet, and Mobile preview frames.',
    to: '/blocks',
    icon: Layers,
  },
];

const frameworks = [
  {
    name: 'Vite + React',
    file: 'src/main.tsx',
    note: 'Import kalki-ui/styles.css once before rendering <App />.',
  },
  {
    name: 'Next.js App Router',
    file: 'app/layout.tsx',
    note: 'Import the stylesheet in your root layout; add "use client" for interactive components.',
  },
  {
    name: 'Tailwind v3 / v4',
    file: 'Coexists cleanly',
    note: 'Styles stay scoped inside .kalki-ui so your utility classes never clash.',
  },
];

const GetStarted: React.FC = () => {
  const [clicks, setClicks] = useState(0);

  return (
    <div className="docs-width max-w-5xl py-10 sm:py-14">
      <Head title="Quick start" />

      {/* Page Hero */}
      <header className="relative mb-10 border-b border-border/80 pb-8">
        <div
          aria-hidden="true"
          className="docs-dot-grid-fade pointer-events-none absolute -top-8 right-0 h-56 w-80 opacity-60"
        />
        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="docs-pill-badge mb-4">
              <Clock size={12} className="text-[var(--docs-accent)]" aria-hidden="true" />
              4 steps · ~2 min setup
            </span>
            <h1 className="docs-page-title">Quick start</h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground [text-wrap:pretty] sm:text-base">
              Install Kalki UI and ship cohesive, macOS-inspired React components in minutes — zero Tailwind setup
              required in your application.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <Link to="/components" className="docs-action docs-action-secondary">
              Browse components
            </Link>
            <Link to="/blocks" className="docs-action docs-action-primary group">
              {TOTAL_BLOCKS_COUNT} UI Blocks
              <ArrowRight
                size={14}
                aria-hidden="true"
                className="transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </header>

      {/* Main balanced two-column grid */}
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start">
        <div className="docs-stepper-clean min-w-0">
          <Stepper>
            <Stepper.Step step="1" title="Install the package" status="current">
              <Stepper.Description>
                Peer dependencies: <code className="docs-inline-code">react</code> and{' '}
                <code className="docs-inline-code">react-dom</code> (^16.8 – ^19). Prebuilt styles are automatically
                scoped to <code className="docs-inline-code">.kalki-ui</code> — no wrapper div required.
              </Stepper.Description>
              <Tabs size="sm" aria-label="Package manager">
                {usage.map((item) => (
                  <Tab label={item.label} key={item.label} value={item.label} leftIcon={item.icon}>
                    <SyntaxHighlighter code={item.content.trim()} language="bash" />
                  </Tab>
                ))}
              </Tabs>
            </Stepper.Step>

            <Stepper.Step step="2" title="Import styles once" status="upcoming">
              <Stepper.Description>
                Import the prebuilt stylesheet once in your app entry file (e.g.{' '}
                <code className="docs-inline-code">main.tsx</code> or{' '}
                <code className="docs-inline-code">layout.tsx</code>).
              </Stepper.Description>
              <SyntaxHighlighter code={setupSnippet.trim()} language="ts" />
            </Stepper.Step>

            <Stepper.Step step="3" title="Import components" status="upcoming">
              <Stepper.Description>
                Prefer tree-shakeable deep imports or pull straight from the root package entry.
              </Stepper.Description>
              <SyntaxHighlighter code={componentCode.trim()} language="tsx" />
            </Stepper.Step>

            <Stepper.Step step="4" title="Render your first component" status="upcoming">
              <Stepper.Description>
                Toggle between the live interactive preview and the exact source code.
              </Stepper.Description>
              <Tabs size="sm" aria-label="Example view">
                <Tab label="Preview" value="preview" leftIcon={<Eye className="size-3.5" aria-hidden="true" />}>
                  <div className="docs-demo-stage flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border/80 p-5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <Button size="sm" variant="primary" onClick={() => setClicks((count) => count + 1)}>
                        Click me
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => setClicks(0)}>
                        Reset
                      </Button>
                    </div>
                    <span
                      role="status"
                      className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-card px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm"
                    >
                      <CheckCircle2
                        size={13}
                        className={clicks > 0 ? 'text-success' : 'text-muted-foreground/60'}
                        aria-hidden="true"
                      />
                      {clicks === 0 ? 'Waiting for click' : `Clicked ${clicks} ${clicks === 1 ? 'time' : 'times'}`}
                    </span>
                  </div>
                </Tab>
                <Tab label="Code" value="code" leftIcon={<Code2 className="size-3.5" aria-hidden="true" />}>
                  <SyntaxHighlighter code={compExampleCode.trim()} language="tsx" />
                </Tab>
              </Tabs>
            </Stepper.Step>
          </Stepper>

          <div className="mt-8">
            <Alert variant="info">
              <AlertHeader className="flex items-center gap-2">
                <MoonStar size={15} aria-hidden="true" />
                Dark mode support
              </AlertHeader>
              <AlertBody>
                Add the <code className="docs-inline-code">.dark</code> class to{' '}
                <code className="docs-inline-code">&lt;html&gt;</code> (or any ancestor container) to switch every
                Kalki UI surface and token to its calibrated macOS dark appearance.
              </AlertBody>
            </Alert>
          </div>
        </div>

        {/* Sticky sidebar summary card */}
        <aside className="space-y-4 lg:sticky lg:top-20" aria-label="Setup overview">
          <div className="rounded-2xl border border-border/85 bg-card p-5 shadow-[var(--docs-shadow-card)]">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
              <Package size={13} className="text-[var(--docs-accent)]" aria-hidden="true" />
              Compatibility
            </div>
            <dl className="mt-3.5 space-y-2.5 text-xs">
              {requirements.map((item) => (
                <div key={item.label} className="flex items-center justify-between gap-2 border-b border-border/60 pb-2 last:border-b-0 last:pb-0">
                  <dt className="text-muted-foreground">{item.label}</dt>
                  <dd className="font-mono font-semibold text-foreground">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-2xl border border-border/85 bg-card p-5 shadow-[var(--docs-shadow-card)]">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
              <ShieldCheck size={13} className="text-[var(--docs-accent)]" aria-hidden="true" />
              Good to know
            </div>
            <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-muted-foreground">
              <li className="flex gap-2">
                <Sparkles size={13} className="mt-0.5 shrink-0 text-[var(--docs-accent)]" aria-hidden="true" />
                <span>149 tree-shakeable package entry points keep production bundles lean.</span>
              </li>
              <li className="flex gap-2">
                <Sparkles size={13} className="mt-0.5 shrink-0 text-[var(--docs-accent)]" aria-hidden="true" />
                <span>Modals &amp; drawers render inside the native browser top layer.</span>
              </li>
            </ul>
          </div>
        </aside>
      </div>

      {/* Framework integration notes */}
      <section className="mt-14 border-t border-border/80 pt-10" aria-labelledby="framework-heading">
        <p className="docs-eyebrow mb-1.5">Integrations</p>
        <h2 id="framework-heading" className="text-xl font-semibold tracking-[-0.02em] text-foreground sm:text-2xl">
          Works across your stack
        </h2>
        <div className="mt-5 grid gap-3.5 sm:grid-cols-3">
          {frameworks.map((fw) => (
            <div key={fw.name} className="docs-elevated-card p-5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-foreground">{fw.name}</h3>
                <span className="rounded-md bg-muted/80 px-2 py-0.5 font-mono text-[10.5px] font-medium text-muted-foreground">
                  {fw.file}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{fw.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* What to explore next */}
      <section className="mt-12 border-t border-border/80 pt-10" aria-labelledby="next-steps-heading">
        <p className="docs-eyebrow mb-1.5">Next steps</p>
        <h2 id="next-steps-heading" className="text-xl font-semibold tracking-[-0.02em] text-foreground sm:text-2xl">
          Keep exploring
        </h2>
        <div className="mt-5 grid gap-3.5 sm:grid-cols-3">
          {nextSteps.map(({ title, description, to, icon: Icon }) => (
            <Link key={to} to={to} className="docs-elevated-card group flex flex-col justify-between p-5">
              <div>
                <div className="docs-category-icon h-10 w-10 flex-none">
                  <Icon size={18} strokeWidth={2} aria-hidden="true" />
                </div>
                <h3 className="mt-4 flex items-center justify-between text-sm font-semibold text-foreground transition-colors group-hover:text-[var(--docs-accent)]">
                  <span>{title}</span>
                  <ArrowRight
                    size={14}
                    aria-hidden="true"
                    className="text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[var(--docs-accent)]"
                  />
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default GetStarted;
