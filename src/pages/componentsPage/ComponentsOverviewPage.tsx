import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Search } from 'lucide-react';
import { categorizedRoutesComponents } from '@/components/Layout/ComponentsLayout/categorizedRoutesComponents';

const totalComponents = categorizedRoutesComponents.reduce((sum, cat) => sum + cat.components.length, 0);

const ComponentsOverviewPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return categorizedRoutesComponents
      .filter((category) => selectedCategory === 'all' || category.id === selectedCategory)
      .map((category) => ({
        ...category,
        components: !query
          ? category.components
          : category.components.filter(
              (component) =>
                component.label.toLowerCase().includes(query) || component.description?.toLowerCase().includes(query)
            ),
      }))
      .filter((category) => category.components.length > 0);
  }, [searchQuery, selectedCategory]);

  const matchingCount = filteredCategories.reduce((sum, cat) => sum + cat.components.length, 0);

  return (
    <div className="mx-auto w-full max-w-[82rem] px-4 py-2 sm:px-6 lg:px-8">
      {/* Header Hero */}
      <header className="relative mb-8 border-b border-border/80 pb-7">
        <div
          aria-hidden="true"
          className="docs-dot-grid-fade pointer-events-none absolute -top-6 right-0 h-44 w-72 opacity-55"
        />
        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="docs-eyebrow mb-2">Catalog</p>
            <h1 className="docs-page-title">Components</h1>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted-foreground [text-wrap:pretty] sm:text-base">
              Accessible, macOS-inspired React primitives with scoped styles, interactive playgrounds, live examples,
              and complete prop tables.
            </p>
          </div>

          <div className="grid shrink-0 grid-cols-2 gap-2.5 sm:grid-cols-3">
            <div className="docs-stat-card text-center">
              <div className="text-xl font-bold tabular-nums tracking-[-0.025em] text-foreground">
                {totalComponents}
              </div>
              <div className="text-[11px] font-medium text-muted-foreground">Components</div>
            </div>
            <div className="docs-stat-card text-center">
              <div className="text-xl font-bold tabular-nums tracking-[-0.025em] text-foreground">
                {categorizedRoutesComponents.length}
              </div>
              <div className="text-[11px] font-medium text-muted-foreground">Categories</div>
            </div>
            <div className="docs-stat-card col-span-2 text-center sm:col-span-1">
              <div className="text-xl font-bold tabular-nums tracking-[-0.025em] text-foreground">100%</div>
              <div className="text-[11px] font-medium text-muted-foreground">TypeScript</div>
            </div>
          </div>
        </div>

        {/* Inline search on mobile/tablet where sidebar is collapsed */}
        <div className="relative mt-5 max-w-md lg:hidden">
          <Search
            size={15}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            placeholder="Filter components…"
            className="docs-input pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search components"
          />
        </div>

        {/* Category Filter Pills */}
        <div className="mt-5 flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by category">
          <button
            type="button"
            aria-pressed={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className="docs-filter-pill"
          >
            All ({totalComponents})
          </button>
          {categorizedRoutesComponents.map((cat) => (
            <button
              key={cat.id}
              type="button"
              aria-pressed={selectedCategory === cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className="docs-filter-pill"
            >
              {cat.category} ({cat.components.length})
            </button>
          ))}
        </div>
      </header>

      {/* Categorized Grid */}
      <div className="space-y-10 pb-6">
        {filteredCategories.length > 0 ? (
          filteredCategories.map(({ category, components, id, Icon: CategoryIcon }) => (
            <section key={id} id={id} className="scroll-mt-24">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  {CategoryIcon ? (
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--docs-wash)] text-[var(--docs-accent)]">
                      <CategoryIcon className="size-3.5" aria-hidden="true" />
                    </span>
                  ) : null}
                  <h2 className="text-[15px] font-semibold tracking-[-0.015em] text-foreground">{category}</h2>
                  <span className="rounded-md bg-muted/80 px-1.5 py-0.5 font-mono text-[10.5px] font-semibold tabular-nums text-muted-foreground">
                    {components.length}
                  </span>
                </div>
                {selectedCategory !== 'all' && (
                  <button
                    type="button"
                    onClick={() => setSelectedCategory('all')}
                    className="text-xs font-medium text-[var(--docs-accent)] hover:underline"
                  >
                    Show all categories
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {components.map(({ path, label, description, Icon }) => (
                  <Link
                    key={path}
                    to={path}
                    className="docs-elevated-card group flex flex-col justify-between p-4"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          {Icon ? (
                            <span className="docs-category-icon h-9 w-9 flex-none">
                              <Icon className="size-4" aria-hidden="true" />
                            </span>
                          ) : null}
                          <h3 className="text-[14px] font-semibold tracking-[-0.01em] text-foreground transition-colors group-hover:text-[var(--docs-accent)]">
                            {label}
                          </h3>
                        </div>
                        <ArrowUpRight
                          size={15}
                          aria-hidden="true"
                          className="mt-0.5 shrink-0 text-muted-foreground/70 transition-all duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--docs-accent)]"
                        />
                      </div>
                      {description ? (
                        <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                          {description}
                        </p>
                      ) : null}
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ))
        ) : (
          <div className="rounded-2xl border border-dashed border-border bg-card/60 px-6 py-16 text-center">
            <p className="text-sm font-medium text-foreground">
              No components found matching &ldquo;{searchQuery}&rdquo;.
            </p>
            <p className="mt-1 text-xs text-muted-foreground">Try clearing your filter or browsing all categories.</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="docs-action docs-action-secondary mt-4"
            >
              Reset filters
            </button>
          </div>
        )}
        {selectedCategory !== 'all' && matchingCount > 0 && (
          <p className="sr-only" role="status">
            Showing {matchingCount} components.
          </p>
        )}
      </div>
    </div>
  );
};

export default ComponentsOverviewPage;
