import { useState } from 'react';
import { ArrowRight, Check, ChevronDown, Code2, Copy, Terminal } from 'lucide-react';
import { Link } from 'react-router-dom';

const installCommand = 'npm install kalki-ui';
const examples = ['Button', 'Badge', 'Accordion'] as const;

export function HeroSection() {
  const [example, setExample] = useState<(typeof examples)[number]>('Button');
  const [copyStatus, setCopyStatus] = useState('');

  async function copyInstallCommand() {
    try {
      await navigator.clipboard.writeText(installCommand);
      setCopyStatus('Copied');
    } catch {
      setCopyStatus('Select the command to copy it.');
    }
  }

  return (
    <section className="docs-hero border-b border-border">
      <div className="docs-width grid items-center gap-8 py-10 sm:py-14 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:py-16">
        <div className="min-w-0">
          <h1 className="docs-display">
            React component library
          </h1>
          <p className="mt-4 max-w-sm text-sm leading-6 text-muted-foreground">
            Built with TypeScript and Tailwind CSS.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link to="/get-started" className="docs-action docs-action-primary">
              Get started <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link to="/components" className="docs-action docs-action-secondary">Browse components</Link>
          </div>
          <div className="mt-4 flex w-fit max-w-full items-center gap-3 rounded-lg border border-border bg-card px-3 py-0.5">
            <Terminal size={16} className="shrink-0 text-muted-foreground" aria-hidden="true" />
            <code className="select-all text-xs sm:text-sm">{installCommand}</code>
            <button type="button" onClick={copyInstallCommand} aria-label="Copy install command" className="docs-icon">
              {copyStatus === 'Copied' ? <Check size={15} /> : <Copy size={15} />}
            </button>
          </div>
          <span className="sr-only" role="status">{copyStatus}</span>
        </div>

        <div className="docs-demo min-w-0 overflow-hidden rounded-2xl border border-border bg-card">
          <div className="flex items-center gap-2 border-b border-border px-4 py-3.5 text-sm font-semibold sm:px-5">
            <Code2 size={17} className="text-[var(--docs-accent)]" aria-hidden="true" /> Component preview
          </div>
          <div role="group" aria-label="Choose a component preview" className="flex flex-wrap items-center gap-1 px-3 py-2.5 sm:px-4">
            {examples.map((name) => (
              <button
                key={name}
                type="button"
                className="docs-demo-option"
                aria-pressed={example === name}
                onClick={() => setExample(name)}
              >
                {name}
              </button>
            ))}
          </div>
          <div className="docs-demo-stage mx-3 mb-3 grid min-h-[152px] place-items-center rounded-xl border border-border p-5 sm:mx-4 sm:mb-4 sm:min-h-[168px]">
            {example === 'Button' && (
              <div className="flex flex-wrap justify-center gap-2">
                <Link className="docs-action docs-action-primary" to="/components/button">Primary <ArrowRight size={15} /></Link>
                <Link className="docs-action docs-action-secondary" to="/components/button">Outline</Link>
              </div>
            )}
            {example === 'Badge' && (
              <div className="flex flex-wrap justify-center gap-2 text-xs font-semibold">
                <span className="rounded-full bg-emerald-100 px-3 py-1.5 text-emerald-900">Published</span>
                <span className="rounded-full bg-amber-100 px-3 py-1.5 text-amber-900">In review</span>
                <span className="rounded-full bg-muted px-3 py-1.5 text-muted-foreground">Draft</span>
              </div>
            )}
            {example === 'Accordion' && (
              <details className="group w-full max-w-xs rounded-lg border border-border bg-card text-sm">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-2 p-3 font-semibold">
                  Can I customize the components? <ChevronDown size={16} className="shrink-0 group-open:rotate-180" />
                </summary>
                <p className="px-3 pb-3 leading-relaxed text-muted-foreground">Yes. Use Tailwind utilities and design tokens to style components for your app.</p>
              </details>
            )}
          </div>
          <Link to={`/components/${example.toLowerCase()}`} className="flex items-center justify-between gap-2 border-t border-border px-4 py-3.5 text-sm font-semibold hover:bg-muted sm:px-5">
            View {example} documentation <ArrowRight size={16} className="text-[var(--docs-accent)]" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
