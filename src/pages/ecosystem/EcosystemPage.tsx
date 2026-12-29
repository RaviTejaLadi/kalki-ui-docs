import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Layers, Search } from 'lucide-react';
import { Badge } from 'kalki-ui';
import Head from '@/components/Head';
import { ecosystemPackages, type EcosystemPackage } from './ecosystemData';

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

      <header className="relative mb-10 overflow-hidden rounded-2xl border border-border/85 bg-card/85 p-6 shadow-[var(--docs-shadow-card)] sm:p-8">
        <div
          aria-hidden="true"
          className="docs-dot-grid-fade pointer-events-none absolute -right-8 -top-8 h-48 w-80 opacity-55"
        />
        <div className="relative">
          <span className="docs-pill-badge">
            <Layers className="size-3.5 text-[var(--docs-accent)]" aria-hidden="true" />
            6 Companion Sub-Packages
          </span>
          <h1 className="docs-page-title mt-4">Ecosystem &amp; Sub-Packages</h1>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted-foreground [text-wrap:pretty] sm:text-base">
            Focused libraries built to complement Kalki UI—spanning reusable React hooks, toast notifications, image
            viewing, icons, essential UI kits, and expressive SVG typography.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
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
              <Search
                size={14}
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sub-packages…"
                aria-label="Search ecosystem sub-packages"
                className="docs-input h-9 pl-9 text-xs"
              />
            </div>
          </div>
        </div>
      </header>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((pkg) => (
          <article
            key={pkg.slug}
            className="docs-elevated-card group flex flex-col justify-between p-5"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-bold text-white shadow-sm"
                    style={{ backgroundColor: pkg.accent }}
                  >
                    {pkg.shortName.slice(0, 2).toUpperCase()}
                  </span>
                  <div>
                    <h2 className="text-[15px] font-semibold tracking-[-0.015em] text-foreground">
                      {pkg.name}
                    </h2>
                    <span className="text-[11px] font-medium text-muted-foreground">{pkg.category}</span>
                  </div>
                </div>
                <Badge variant="outline" pill size="sm">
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
                Reference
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
    </div>
  );
};

export default EcosystemPage;
