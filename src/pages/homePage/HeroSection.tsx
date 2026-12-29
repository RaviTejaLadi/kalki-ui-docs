import { useState } from 'react';
import { ArrowRight, Check, Copy, Terminal } from 'lucide-react';
import {
  Alert,
  AlertBody,
  AlertHeader,
  Badge,
  Button,
  Dropdown,
  Spinner,
  Tab,
  Tabs,
  Tag,
  TagText,
  Toggle,
} from 'kalki-ui';
import { Link } from 'react-router-dom';
import { categorizedRoutesComponents } from '@/components/Layout/ComponentsLayout/categorizedRoutesComponents';
import { TOTAL_BLOCKS_COUNT } from '@/components/Layout/BlocksLayout/categorizedBlocksRoutes';

const packageManagers = [
  { id: 'npm', label: 'npm', command: 'npm install kalki-ui' },
  { id: 'pnpm', label: 'pnpm', command: 'pnpm add kalki-ui' },
  { id: 'yarn', label: 'yarn', command: 'yarn add kalki-ui' },
] as const;

const totalComponents = categorizedRoutesComponents.reduce((sum, cat) => sum + cat.components.length, 0);

const heroStats = [
  { value: `${totalComponents}+`, label: 'Components' },
  { value: `${TOTAL_BLOCKS_COUNT}`, label: 'UI Blocks' },
  { value: '0', label: 'CSS conflicts' },
  { value: '16.8–19', label: 'React support' },
];

export function HeroSection() {
  const [pm, setPm] = useState<(typeof packageManagers)[number]['id']>('npm');
  const [copyStatus, setCopyStatus] = useState('');
  const [saved, setSaved] = useState(false);
  const [framework, setFramework] = useState('react');

  const activeCommand = packageManagers.find((item) => item.id === pm)?.command ?? 'npm install kalki-ui';

  async function copyInstallCommand() {
    try {
      await navigator.clipboard.writeText(activeCommand);
      setCopyStatus('Copied');
      window.setTimeout(() => setCopyStatus(''), 2000);
    } catch {
      setCopyStatus('Select the command to copy it.');
    }
  }

  return (
    <section className="relative overflow-hidden pb-14 sm:pb-20">
      {/* Subtle fading dot-grid atmosphere */}
      <div
        aria-hidden="true"
        className="docs-dot-grid-fade pointer-events-none absolute inset-x-0 top-0 h-[34rem] opacity-80"
      />

      <div className="docs-width relative">
        <div className="grid items-end gap-10 py-12 sm:py-16 lg:grid-cols-[1.25fr_auto] lg:gap-12 lg:py-20">
          <div className="docs-page-enter">
            <span className="docs-pill-badge">
              <span className="docs-status-dot" aria-hidden="true" />
              <span className="font-semibold text-foreground">v3.3</span>
              <span aria-hidden="true" className="opacity-40">
                ·
              </span>
              <span>Scoped CSS · macOS-inspired</span>
            </span>

            <h1 className="docs-display mt-5">
              Craft interfaces with <span className="docs-gradient-text">clarity</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground [text-wrap:pretty] sm:text-lg">
              A production-ready React component library built with TypeScript. Prebuilt scoped styles, accessible native
              overlays, and cohesive light &amp; dark surfaces inspired by macOS.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link to="/get-started" className="docs-action docs-action-primary group">
                Get started
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </Link>
              <Link to="/components" className="docs-action docs-action-secondary">
                Browse components
              </Link>
              <Link to="/blocks" className="docs-action docs-action-secondary">
                Explore {TOTAL_BLOCKS_COUNT} blocks
              </Link>
            </div>
          </div>

          <div className="docs-page-enter flex w-full flex-col gap-3 lg:w-[22.5rem]">
            {/* Compact install command card */}
            <div className="overflow-hidden rounded-2xl border border-border/90 bg-card/90 shadow-[var(--docs-shadow-card)] backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-border/75 bg-muted/45 px-3 py-1.5">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-muted-foreground">
                  <Terminal size={12} aria-hidden="true" />
                  <span>Quick install</span>
                </div>
                <div className="inline-flex items-center gap-0.5 rounded-md bg-muted/80 p-0.5" role="group" aria-label="Package manager">
                  {packageManagers.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={pm === item.id}
                      onClick={() => {
                        setPm(item.id);
                        setCopyStatus('');
                      }}
                      className={`rounded px-2 py-0.5 text-[11px] font-medium transition-colors ${
                        pm === item.id
                          ? 'bg-card text-foreground shadow-sm'
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2.5 px-3.5 py-2.5">
                <span className="select-none font-mono text-xs text-[var(--docs-accent)]" aria-hidden="true">
                  $
                </span>
                <code className="min-w-0 flex-1 select-all truncate font-mono text-[13px] font-medium text-foreground">
                  {activeCommand}
                </code>
                <button
                  type="button"
                  onClick={copyInstallCommand}
                  aria-label="Copy install command"
                  title={copyStatus === 'Copied' ? 'Copied!' : 'Copy command'}
                  className="inline-flex h-7 items-center gap-1 rounded-md border border-border/80 bg-muted/50 px-2 text-[11px] font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  {copyStatus === 'Copied' ? (
                    <>
                      <Check size={12} className="text-success" aria-hidden="true" />
                      <span className="text-success">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={12} aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Key stats strip */}
            <div className="grid grid-cols-2 gap-2.5">
              {heroStats.map((stat) => (
                <div key={stat.label} className="docs-stat-card py-2.5">
                  <div className="text-base font-bold tabular-nums tracking-[-0.025em] text-foreground">
                    {stat.value}
                  </div>
                  <div className="text-[11px] font-medium text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>

            <span className="sr-only" role="status">
              {copyStatus}
            </span>
          </div>
        </div>

        {/* macOS Window Frame Showcase */}
        <div className="docs-demo overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/80 bg-card/90 px-4 py-3 sm:px-5">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="docs-window-dot bg-[#ff5f57]" />
                <span className="docs-window-dot bg-[#febc2e]" />
                <span className="docs-window-dot bg-[#28c840]" />
              </div>
              <span className="rounded-md border border-border/70 bg-muted/60 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                Kalki UI · Live Playground
              </span>
            </div>
            <Link className="docs-link text-xs font-semibold" to="/components-showcase">
              Open full showcase →
            </Link>
          </div>

          <div className="docs-demo-stage-dots grid gap-3.5 p-4 sm:p-6 md:grid-cols-2 lg:grid-cols-3">
            <article className="docs-preview-card">
              <Link to="/components/button" className="docs-preview-title">
                Button <ArrowRight size={13} aria-hidden="true" />
              </Link>
              <div className="flex flex-1 flex-wrap items-center gap-2">
                <Button variant="primary" size="sm" onClick={() => setSaved(true)}>
                  {saved ? 'Saved' : 'Save changes'}
                </Button>
                <Button variant="outline" size="sm" onClick={() => setSaved(false)}>
                  Reset
                </Button>
                <Button variant="danger" size="sm">
                  Delete
                </Button>
                <span role="status" className="sr-only">
                  {saved ? 'Changes saved in this preview.' : ''}
                </span>
              </div>
            </article>

            <article className="docs-preview-card">
              <Link to="/components/dropdown" className="docs-preview-title">
                Dropdown <ArrowRight size={13} aria-hidden="true" />
              </Link>
              <div className="flex flex-1 items-center">
                <Dropdown value={framework} onValueChange={setFramework} placeholder="Choose stack">
                  <Dropdown.Trigger>
                    <Dropdown.Value />
                  </Dropdown.Trigger>
                  <Dropdown.Content>
                    <Dropdown.Item value="react">React 19</Dropdown.Item>
                    <Dropdown.Item value="next">Next.js App Router</Dropdown.Item>
                    <Dropdown.Item value="vite">Vite + TypeScript</Dropdown.Item>
                  </Dropdown.Content>
                </Dropdown>
              </div>
            </article>

            <article className="docs-preview-card">
              <Link to="/components/badge" className="docs-preview-title">
                Badges &amp; Tags <ArrowRight size={13} aria-hidden="true" />
              </Link>
              <div className="flex flex-1 flex-wrap items-center gap-2">
                <Badge variant="success" pill>
                  Published
                </Badge>
                <Badge variant="warning" pill>
                  Review
                </Badge>
                <Tag variant="primary" size="sm">
                  <TagText>Design</TagText>
                </Tag>
                <Tag variant="info" size="sm">
                  <TagText>macOS</TagText>
                </Tag>
              </div>
            </article>

            <article className="docs-preview-card">
              <Link to="/components/tabs" className="docs-preview-title">
                Segmented Tabs <ArrowRight size={13} aria-hidden="true" />
              </Link>
              <div className="flex flex-1 items-center">
                <Tabs size="sm" aria-label="View mode">
                  <Tab label="Grid" value="grid">
                    <span className="text-xs text-muted-foreground">Grid view enabled.</span>
                  </Tab>
                  <Tab label="List" value="list">
                    <span className="text-xs text-muted-foreground">List view enabled.</span>
                  </Tab>
                </Tabs>
              </div>
            </article>

            <article className="docs-preview-card">
              <Link to="/components/alert" className="docs-preview-title">
                Alert <ArrowRight size={13} aria-hidden="true" />
              </Link>
              <div className="flex flex-1 items-center">
                <Alert variant="primary" className="py-2.5">
                  <AlertHeader>Update available</AlertHeader>
                  <AlertBody>Kalki UI v3.3 is ready to install.</AlertBody>
                </Alert>
              </div>
            </article>

            <article className="docs-preview-card">
              <Link to="/components/spinner" className="docs-preview-title">
                Toggle &amp; Activity <ArrowRight size={13} aria-hidden="true" />
              </Link>
              <div className="flex flex-1 items-center justify-between gap-3">
                <Toggle defaultPressed>Auto-sync</Toggle>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Spinner variant="secondary" size="sm" />
                  <span>Syncing…</span>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
