import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Layers, Search, Sparkles, X } from 'lucide-react';
import { Badge } from 'kalki-ui';
import Head from '@/components/Head';
import { ecosystemPackages, type EcosystemPackage } from './ecosystemData';
import { EcosystemVisualPreview } from './EcosystemVisualPreview';

const CATEGORIES: Array<'All' | EcosystemPackage['category']> = [
  'All',
  'Hooks',
  'Notifications',
  'Media',
  'Icons',
  'UI Kit',
  'Typography',
];

const EcosystemPage = () => {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | EcosystemPackage['category']>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ecosystemPackages.filter((pkg) => {
      if (activeCategory !== 'All' && pkg.category !== activeCategory) return false;
      if (!q) return true;
      return `${pkg.name} ${pkg.category} ${pkg.tagline} ${pkg.description} ${pkg.highlights.join(' ')}`
        .toLowerCase()
        .includes(q);
    });
  }, [query, activeCategory]);

  return (
    <div className="docs-width py-10 sm:py-14">
      <Head
        title="Ecosystem & Sub-Packages"
        description="Explore companion sub-packages in the Kalki UI and React UI Essentials ecosystem including Hooks, Toast, Image Viewer, Icons, UI Essentials, and Creative Text."
      />

      {/* Flagship Hero */}
      <header className="relative mb-10 overflow-hidden rounded-2xl border border-border/85 bg-card/85 p-6 shadow-[var(--docs-shadow-card)] sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 65% 85% at 88% -10%, var(--docs-wash-strong), transparent 62%), radial-gradient(ellipse 45% 65% at 5% 100%, var(--docs-violet-wash), transparent 64%)',
          }}
        />
        <div
          aria-hidden="true"
          className="docs-dot-grid-fade pointer-events-none absolute -right-8 -top-8 h-52 w-80 opacity-60"
        />

        <div className="relative">
          <span className="docs-pill-badge">
            <Layers className="size-3.5 text-[var(--docs-accent)]" aria-hidden="true" />
            Interactive previews · 6 companion sub-packages
          </span>

          <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h1 className="docs-page-title">Ecosystem &amp; Sub-Packages</h1>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground [text-wrap:pretty] sm:text-base">
                Focused libraries built to complement Kalki UI — test interactive previews directly inside each card
                covering React hooks, toast notifications, image inspection, icons, UI kits, and expressive SVG
                typography.
              </p>
            </div>

            <div className="grid shrink-0 grid-cols-3 gap-2.5">
              <div className="docs-stat-card text-center">
                <div className="text-xl font-bold tabular-nums tracking-[-0.025em] text-foreground">
                  {ecosystemPackages.length}
                </div>
                <div className="text-[11px] font-medium text-muted-foreground">Packages</div>
              </div>
              <div className="docs-stat-card text-center">
                <div className="text-xl font-bold tabular-nums tracking-[-0.025em] text-foreground">16.8–19</div>
                <div className="text-[11px] font-medium text-muted-foreground">React support</div>
              </div>
              <div className="docs-stat-card text-center">
                <div className="text-xl font-bold tracking-[-0.025em] text-foreground">Open</div>
                <div className="text-[11px] font-medium text-muted-foreground">Live docs</div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 border-t border-border/70 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter sub-packages">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                  className="docs-filter-pill cursor-pointer"
                >
                  {category}
                </button>
              ))}
            </div>
            <div className="relative w-full sm:w-64">
              <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">
                <Search size={14} aria-hidden="true" />
              </span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sub-packages…"
                aria-label="Search ecosystem sub-packages"
                className="docs-input h-9 pl-9 pr-8 text-xs"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search query"
                  className="absolute inset-y-0 right-0 flex items-center pr-2.5 text-muted-foreground hover:text-foreground"
                >
                  <X className="size-3.5" aria-hidden="true" />
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </header>

      {/* Interactive Preview Cards Grid — 3 cols xl = 2 exact balanced rows */}
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((pkg) => (
          <article
            key={pkg.slug}
            className="docs-elevated-card group flex flex-col overflow-hidden p-0"
          >
            {/* Interactive Visual Canvas */}
            <EcosystemVisualPreview slug={pkg.slug} accent={pkg.accent} />

            {/* Details */}
            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-bold text-white shadow-sm"
                      style={{ backgroundColor: pkg.accent }}
                    >
                      {pkg.shortName.slice(0, 2).toUpperCase()}
                    </span>
                    <div className="min-w-0">
                      <h2 className="truncate text-[15px] font-semibold tracking-[-0.015em] text-foreground">
                        {pkg.name}
                      </h2>
                      <span className="text-[11px] font-medium text-muted-foreground">{pkg.category}</span>
                    </div>
                  </div>
                  <Badge variant="outline" pill size="sm" className="shrink-0">
                    External Docs
                  </Badge>
                </div>

                <p className="mt-3 text-sm font-medium leading-snug text-foreground">{pkg.tagline}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{pkg.description}</p>

                <ul className="mt-4 space-y-1.5 border-t border-border/65 pt-3 text-xs text-muted-foreground">
                  {pkg.highlights.slice(0, 3).map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: pkg.accent }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-border/65 pt-4">
                <Link
                  to={`/ecosystem/${pkg.slug}`}
                  className="docs-action docs-action-secondary h-8 flex-1 justify-center px-3 text-xs"
                >
                  Reference Guide
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
                <a
                  href={pkg.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="docs-action docs-action-primary h-8 flex-1 justify-center px-3 text-xs"
                >
                  Open Docs
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-border bg-card/50 px-6 py-14 text-center">
          <p className="text-sm font-medium text-foreground">No sub-packages match your filter.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setActiveCategory('All');
            }}
            className="docs-action docs-action-secondary mt-4"
          >
            Reset filters
          </button>
        </div>
      ) : null}

      {/* Ecosystem Architecture Map */}
      <section
        aria-labelledby="architecture-map-heading"
        className="relative mt-14 overflow-hidden rounded-2xl border border-border/85 bg-card/85 p-6 shadow-[var(--docs-shadow-card)] sm:p-8"
      >
        <div
          aria-hidden="true"
          className="docs-dot-grid-fade pointer-events-none absolute inset-0 opacity-45"
        />

        <div className="relative">
          <div className="mx-auto max-w-xl text-center">
            <p className="docs-eyebrow mb-1 justify-center">
              <Sparkles className="size-3.5" aria-hidden="true" />
              Architecture Map
            </p>
            <h2 id="architecture-map-heading" className="text-xl font-semibold tracking-[-0.02em] text-foreground sm:text-2xl">
              How everything connects
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
              Adopt Kalki UI Core on its own, or compose any focused companion sub-package without style collisions.
            </p>
          </div>

          {/* Hub Node */}
          <div className="mt-7 flex flex-col items-center">
            <Link
              to="/components"
              className="group relative flex flex-col items-center rounded-2xl border border-[var(--docs-accent)]/40 bg-card px-7 py-4 text-center shadow-[var(--docs-shadow-window)] transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-2xl"
                style={{
                  background: 'radial-gradient(ellipse 80% 80% at 50% 0%, var(--docs-wash-strong), transparent 70%)',
                }}
              />
              <span className="relative inline-flex items-center gap-1.5 rounded-full border border-[var(--docs-accent)]/30 bg-[var(--docs-wash)] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--docs-accent)]">
                v3.3 Core
              </span>
              <span className="relative mt-2 text-base font-bold tracking-[-0.02em] text-foreground group-hover:text-[var(--docs-accent)]">
                Kalki UI Component System
              </span>
              <span className="relative mt-0.5 text-xs text-muted-foreground">
                149 components · 200 blocks · Scoped <code className="docs-inline-code">.kalki-ui</code> styles
              </span>
            </Link>

            {/* Hairline Stem + Horizontal Bus */}
            <div aria-hidden="true" className="h-6 w-px bg-border" />
            <div aria-hidden="true" className="hidden h-px w-full max-w-5xl bg-gradient-to-r from-transparent via-border to-transparent md:block" />

            {/* Spoke Nodes */}
            <div className="mt-3 grid w-full max-w-6xl gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 md:mt-0">
              {ecosystemPackages.map((pkg) => (
                <div key={pkg.slug} className="flex flex-col items-center">
                  <div aria-hidden="true" className="hidden h-4 w-px bg-border md:block" />
                  <Link
                    to={`/ecosystem/${pkg.slug}`}
                    className="group flex h-full w-full flex-col items-center rounded-xl border border-border/80 bg-background/85 px-3 py-3.5 text-center shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--docs-accent)]/50 hover:shadow-md"
                  >
                    <span
                      aria-hidden="true"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[11px] font-bold text-white shadow-sm"
                      style={{ backgroundColor: pkg.accent }}
                    >
                      {pkg.shortName.slice(0, 2).toUpperCase()}
                    </span>
                    <span className="mt-2 text-xs font-semibold text-foreground group-hover:text-[var(--docs-accent)]">
                      {pkg.shortName}
                    </span>
                    <span className="mt-0.5 text-[10.5px] font-medium text-muted-foreground">
                      {pkg.category}
                    </span>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EcosystemPage;
