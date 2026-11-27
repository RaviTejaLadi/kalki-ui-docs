import { useState } from 'react';
import { ArrowRight, Check, Copy, Layers3, Terminal } from 'lucide-react';
import { Badge, Button, Toggle } from 'kalki-ui';
import { Link } from 'react-router-dom';

const installCommand = 'npm install kalki-ui';

export function HeroSection() {
  const [copyStatus, setCopyStatus] = useState('');
  const [saved, setSaved] = useState(false);

  async function copyInstallCommand() {
    try {
      await navigator.clipboard.writeText(installCommand);
      setCopyStatus('Copied');
    } catch {
      setCopyStatus('Select the command to copy it.');
    }
  }

  return (
    <section className="docs-width pb-10 sm:pb-14">
      <div className="docs-hero grid items-end gap-8 py-12 sm:py-16 lg:grid-cols-[1fr_auto] lg:py-20">
        <div>
          <h1 className="docs-display">Build with Kalki UI</h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            A React component library built with TypeScript and Tailwind CSS.
            Explore live examples and find the components your app needs.
          </p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <Link to="/get-started" className="docs-action docs-action-primary">
              Get started <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/components" className="docs-action docs-action-secondary">Browse components</Link>
          </div>
        </div>
        <div>
          <div className="flex w-fit max-w-full items-center gap-3 rounded-lg border border-border bg-card pl-3 pr-1">
            <Terminal size={16} className="shrink-0 text-muted-foreground" aria-hidden="true" />
            <code className="select-all text-xs sm:text-sm">{installCommand}</code>
            <button type="button" onClick={copyInstallCommand} aria-label="Copy install command" className="docs-icon">
              {copyStatus === 'Copied' ? <Check size={15} /> : <Copy size={15} />}
            </button>
          </div>
          <span className="sr-only" role="status">{copyStatus}</span>
        </div>
      </div>

      <div className="docs-demo overflow-hidden rounded-xl border border-border">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-card px-4 py-3 sm:px-6">
          <h2 className="flex items-center gap-2 text-sm font-semibold">
            <Layers3 size={17} className="text-[var(--docs-accent)]" aria-hidden="true" />
            Component playground
          </h2>
          <Link className="docs-link text-sm font-medium" to="/components-showcase">View showcase</Link>
        </div>
        <div className="docs-demo-stage grid gap-3 p-4 sm:p-6 md:grid-cols-3">
          <article className="docs-preview-card">
            <Link to="/components/button" className="docs-preview-title">Button <ArrowRight size={14} aria-hidden="true" /></Link>
            <div className="flex flex-1 flex-wrap items-center gap-2">
              <Button variant="primary" size="sm" onClick={() => setSaved(true)}>{saved ? 'Saved' : 'Save changes'}</Button>
              <Button variant="outline" size="sm" onClick={() => setSaved(false)}>Reset</Button>
              <span role="status" className="sr-only">{saved ? 'Changes saved in this preview.' : ''}</span>
            </div>
          </article>
          <article className="docs-preview-card">
            <Link to="/components/badge" className="docs-preview-title">Badge <ArrowRight size={14} aria-hidden="true" /></Link>
            <div className="flex flex-1 flex-wrap items-center gap-2">
              <Badge variant="success" pill>Published</Badge>
              <Badge variant="warning" pill>In review</Badge>
              <Badge variant="secondary" pill>Draft</Badge>
            </div>
          </article>
          <article className="docs-preview-card">
            <Link to="/components/toggle" className="docs-preview-title">Toggle <ArrowRight size={14} aria-hidden="true" /></Link>
            <div className="flex flex-1 items-center">
              <Toggle>Show archived items</Toggle>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
