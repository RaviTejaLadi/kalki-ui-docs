import React, { useMemo, useState } from 'react';
import { Badge, Button } from 'kalki-ui';
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Compass,
  FileCode2,
  Home,
  Layers,
  LifeBuoy,
  Search,
} from 'lucide-react';

interface SuggestedDestination {
  label: string;
  description: string;
  path: string;
  icon: React.ComponentType<{ className?: string }>;
}

const DESTINATIONS: SuggestedDestination[] = [
  {
    label: 'Quickstart Guide',
    description: 'Install packages and configure semantic theme tokens.',
    path: '/docs/getting-started',
    icon: BookOpen,
  },
  {
    label: 'UI Blocks Catalog',
    description: 'Browse all 100 responsive layout blocks by category.',
    path: '/blocks',
    icon: Layers,
  },
  {
    label: 'Component Reference',
    description: 'Explore props, accessibility notes, and live demos.',
    path: '/components',
    icon: FileCode2,
  },
  {
    label: 'Support & Status',
    description: 'Contact engineering or inspect service health metrics.',
    path: '/support',
    icon: LifeBuoy,
  },
];

const NotFound404: React.FC = () => {
  const [query, setQuery] = useState('');
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DESTINATIONS;
    return DESTINATIONS.filter((item) =>
      `${item.label} ${item.description} ${item.path}`.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <section className="w-full bg-background px-4 py-12 text-foreground sm:px-6 lg:px-10 lg:py-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Oversized Watermark + Search Hub */}
        <div className="lg:col-span-7">
          <div className="flex items-center gap-2.5">
            <Badge variant="primary" pill size="sm">
              HTTP 404
            </Badge>
            <span className="font-mono text-xs text-muted-foreground">/docs/legacy-route</span>
          </div>

          <div
            aria-hidden="true"
            className="mt-4 select-none text-[4rem] font-black leading-none tracking-tighter text-foreground/10 sm:text-[6rem]"
          >
            404
          </div>

          <h2 className="-mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            We couldn&apos;t find that page
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-[1rem]">
            The link may be outdated or renamed during our latest docs reorganization. Search popular destinations
            below or jump back to safety.
          </p>

          {/* Inline Search */}
          <div className="relative mt-6 max-w-lg">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search docs, components, or guides…"
              aria-label="Search destinations"
              className="h-11 w-full rounded-xl border border-border bg-card pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          {/* Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button
              type="button"
              variant="primary"
              size="md"
              onClick={() => setActionNotice('Returning to workspace home (/).')}
            >
              <Home className="mr-1.5 h-4 w-4" aria-hidden="true" />
              Back to home
            </Button>
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={() => setActionNotice('Navigated one step back in session history.')}
            >
              <ArrowLeft className="mr-1.5 h-4 w-4" aria-hidden="true" />
              Previous page
            </Button>
          </div>

          {actionNotice && (
            <p role="status" className="mt-3 text-xs font-medium text-primary">
              {actionNotice}
            </p>
          )}
        </div>

        {/* Right Column: Popular Destinations Panel */}
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
            <div className="flex items-center justify-between border-b border-border bg-muted/40 px-5 py-3.5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <Compass className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                Suggested destinations
              </div>
              <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                {matches.length} found
              </span>
            </div>

            {matches.length > 0 ? (
              <ul className="divide-y divide-border/70">
                {matches.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.path}>
                      <button
                        type="button"
                        onClick={() => setActionNotice(`Selected destination: ${item.path}`)}
                        className="group flex w-full items-start gap-3.5 p-4 text-left transition-colors hover:bg-muted/50"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-500/20 bg-blue-500/10 text-primary">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-semibold text-foreground group-hover:text-primary">
                              {item.label}
                            </span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                              aria-hidden="true"
                            />
                          </div>
                          <p className="mt-0.5 text-xs text-muted-foreground">{item.description}</p>
                          <span className="mt-1.5 inline-block rounded bg-muted px-1.5 py-0.5 font-mono text-[10.5px] text-muted-foreground">
                            {item.path}
                          </span>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <div className="px-5 py-10 text-center text-xs text-muted-foreground">
                No suggested links match &ldquo;{query}&rdquo;.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default NotFound404;
