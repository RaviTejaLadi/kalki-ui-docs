import { ArrowUpRight, Github } from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from '@/components/shared/TopBar/Logo';
import { cn } from '@/utils';

interface FooterSectionProps {
  compact?: boolean;
  className?: string;
}

const footerGroups = [
  {
    heading: 'Documentation',
    links: [
      { label: 'Quick start', to: '/get-started' },
      { label: 'Components', to: '/components' },
      { label: 'Live showcase', to: '/components-showcase' },
      { label: '200 UI Blocks', to: '/blocks' },
      { label: 'Ecosystem', to: '/ecosystem' },
    ],
  },
  {
    heading: 'Popular Components',
    links: [
      { label: 'Button', to: '/components/button' },
      { label: 'Modal', to: '/components/modal' },
      { label: 'Dropdown', to: '/components/dropdown' },
      { label: 'Table', to: '/components/table' },
    ],
  },
  {
    heading: 'Ecosystem',
    links: [
      { label: 'Kalki UI Hooks', href: 'https://kalki-ui-hooks-docs.vercel.app/' },
      { label: 'Kalki UI Toast', href: 'https://kalki-ui-toast-docs.vercel.app/' },
      { label: 'Kalki UI Image Viewer', href: 'https://kalki-ui-image-viewer-docs.vercel.app/' },
      { label: 'UI Essentials Icons', href: 'https://react-ui-essentials-icons.vercel.app/' },
      { label: 'React UI Essentials', href: 'https://react-ui-essentials.vercel.app/' },
      { label: 'React Creative Text', href: 'https://react-creative-text-docs.vercel.app/' },
    ],
  },
];

export const FooterSection = ({ compact = false, className }: FooterSectionProps) => {
  return (
    <footer className={cn('relative mt-auto border-t border-border/80 bg-card/55 backdrop-blur-sm', className)}>
      <div
        className={cn(
          compact ? 'mx-auto w-full max-w-[82rem] px-4 sm:px-6 lg:px-8' : 'docs-width',
          compact ? 'py-8' : 'py-12'
        )}
      >
        <div
          className={cn(
            'grid gap-8',
            compact ? 'grid-cols-2 lg:grid-cols-[1.5fr_repeat(3,1fr)]' : 'sm:grid-cols-2 lg:grid-cols-[1.8fr_repeat(3,1fr)]'
          )}
        >
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2">
              <Link to="/" className="group inline-flex items-center" aria-label="Kalki UI home">
                <Logo />
              </Link>
              <span className="rounded-full border border-border/80 bg-muted/70 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-muted-foreground">
                v3.3
              </span>
            </div>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-muted-foreground">
              Production-ready React components and UI blocks with scoped styles and calibrated light &amp; dark
              surfaces.
            </p>
            <div className="mt-4 flex items-center gap-2">
              <a
                href="https://github.com/RaviTejaLadi/kalki-ui"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border/80 bg-card px-2.5 py-1.5 text-xs font-medium text-muted-foreground shadow-sm transition-colors hover:border-[var(--docs-accent)]/40 hover:text-foreground"
              >
                <Github className="size-3.5" aria-hidden="true" />
                Star on GitHub
              </a>
            </div>
          </div>

          {footerGroups.map((group) => (
            <div key={group.heading}>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.09em] text-foreground">
                {group.heading}
              </h3>
              <ul className="mt-3 space-y-2 text-xs">
                {group.links.map((item) => (
                  <li key={item.label}>
                    {'to' in item && item.to ? (
                      <Link
                        to={item.to}
                        className="text-muted-foreground transition-colors hover:text-[var(--docs-accent)]"
                      >
                        {item.label}
                      </Link>
                    ) : 'href' in item && item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-[var(--docs-accent)]"
                      >
                        {item.label}
                        <ArrowUpRight className="size-3 opacity-60" aria-hidden="true" />
                      </a>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-border/70 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            Designed and developed by{' '}
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://ravitejaladi.vercel.app/"
              className="font-medium text-foreground transition-colors hover:text-[var(--docs-accent)]"
            >
              Ravi Teja Ladi
            </a>
            .
          </p>
          <p className="text-muted-foreground/85">React 16.8–19 · TypeScript · Scoped CSS</p>
        </div>
      </div>
    </footer>
  );
};
