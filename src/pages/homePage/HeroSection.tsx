import { useState } from 'react';
import { ArrowRight, Check, Copy, Sparkles, Terminal } from 'lucide-react';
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

const installCommand = 'npm install kalki-ui';

export function HeroSection() {
  const [copyStatus, setCopyStatus] = useState('');
  const [saved, setSaved] = useState(false);
  const [framework, setFramework] = useState('react');

  async function copyInstallCommand() {
    try {
      await navigator.clipboard.writeText(installCommand);
      setCopyStatus('Copied');
      window.setTimeout(() => setCopyStatus(''), 2000);
    } catch {
      setCopyStatus('Select the command to copy it.');
    }
  }

  return (
    <section className="docs-width pb-12 sm:pb-16">
      <div className="grid items-end gap-8 py-12 sm:py-16 lg:grid-cols-[1fr_auto] lg:py-20">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm">
            <Sparkles size={12} className="text-[var(--docs-accent)]" aria-hidden="true" />
            v3.2 · Scoped styles · macOS-inspired
          </span>
          <h1 className="docs-display mt-5">Craft interfaces with clarity</h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            A production-ready React component library built with TypeScript. Prebuilt scoped styles, accessible native
            overlays, and cohesive light &amp; dark surfaces inspired by macOS.
          </p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <Link to="/get-started" className="docs-action docs-action-primary">
              Get started <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link to="/components" className="docs-action docs-action-secondary">
              Browse components
            </Link>
          </div>
        </div>
        <div>
          <div className="flex w-fit max-w-full items-center gap-2.5 rounded-xl border border-border bg-card py-1 pl-3.5 pr-1 shadow-sm">
            <Terminal size={15} className="shrink-0 text-muted-foreground" aria-hidden="true" />
            <code className="select-all text-xs font-medium sm:text-sm">{installCommand}</code>
            <button type="button" onClick={copyInstallCommand} aria-label="Copy install command" className="docs-icon">
              {copyStatus === 'Copied' ? <Check size={14} className="text-success" /> : <Copy size={14} />}
            </button>
          </div>
          <span className="sr-only" role="status">
            {copyStatus}
          </span>
        </div>
      </div>

      {/* macOS Window Frame Showcase */}
      <div className="docs-demo overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/80 bg-card/80 px-4 py-3 sm:px-5">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="docs-window-dot bg-[#ff5f57]" />
              <span className="docs-window-dot bg-[#febc2e]" />
              <span className="docs-window-dot bg-[#28c840]" />
            </div>
            <span className="text-xs font-medium text-muted-foreground">Kalki UI Playground</span>
          </div>
          <Link className="docs-link text-xs font-semibold" to="/components-showcase">
            Open full showcase →
          </Link>
        </div>

        <div className="docs-demo-stage grid gap-3 p-4 sm:p-6 md:grid-cols-2 lg:grid-cols-3">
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
                <AlertBody>Kalki UI v3.2 is ready to install.</AlertBody>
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
    </section>
  );
}
