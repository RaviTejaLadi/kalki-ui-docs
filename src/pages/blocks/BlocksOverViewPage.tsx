import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Search, Sparkles } from 'lucide-react';
import { Badge } from 'kalki-ui';
import { cn } from '@/utils';
import { categorizedBlocksRoutesData, TOTAL_BLOCKS_COUNT } from '@/components/Layout/BlocksLayout/categorizedBlocksRoutes';
import { blocksCatalog } from '@/components/Layout/BlocksLayout/blocksCatalog';

const BlocksOverViewPage = () => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredBlocks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return blocksCatalog.filter((block) => {
      if (selectedCategory !== 'all' && block.categoryId !== selectedCategory) return false;
      if (!q) return true;
      return `${block.title} ${block.description} ${block.category} ${block.variant} ${block.tags.join(' ')} #${block.number}`
        .toLowerCase()
        .includes(q);
    });
  }, [query, selectedCategory]);

  const isFiltering = query.trim().length > 0 || selectedCategory !== 'all';

  return (
    <div className="mx-auto w-full max-w-[82rem] px-4 sm:px-6 lg:px-8">
      {/* Header Hero */}
      <section className="mb-8 border-b border-border/80 pb-8">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm">
          <Sparkles className="size-3.5 text-[var(--docs-accent)]" aria-hidden="true" />
          100% unique layouts · Copy-paste TSX
        </span>

        <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="docs-page-title">{TOTAL_BLOCKS_COUNT} UI Blocks</h1>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-[1rem] leading-6">
              Explore {TOTAL_BLOCKS_COUNT} distinct, production-ready React blocks built with Kalki UI and Tailwind CSS.
              Every block includes responsive Desktop/Tablet/Mobile preview frames, fullscreen inspection, light &amp;
              dark support, and exact TSX source code.
            </p>
          </div>

          <div className="grid shrink-0 grid-cols-3 gap-2.5">
            <div className="rounded-xl border border-border/80 bg-card px-4 py-2.5 text-center shadow-sm">
              <div className="text-xl font-bold tabular-nums tracking-[-0.02em] text-foreground">{TOTAL_BLOCKS_COUNT}</div>
              <div className="text-[11px] font-medium text-muted-foreground">Unique blocks</div>
            </div>
            <div className="rounded-xl border border-border/80 bg-card px-4 py-2.5 text-center shadow-sm">
              <div className="text-xl font-bold tabular-nums tracking-[-0.02em] text-foreground">
                {categorizedBlocksRoutesData.length}
              </div>
              <div className="text-[11px] font-medium text-muted-foreground">Categories</div>
            </div>
            <div className="rounded-xl border border-border/80 bg-card px-4 py-2.5 text-center shadow-sm">
              <div className="text-xl font-bold tabular-nums tracking-[-0.02em] text-foreground">3</div>
              <div className="text-[11px] font-medium text-muted-foreground">Viewports</div>
            </div>
          </div>
        </div>

        {/* Search + Filter Controls */}
        <div className="mt-6 flex flex-col gap-3">
          <div className="relative max-w-xl">
            <Search
              size={15}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search all 100 blocks (e.g. bento, OTP, pricing, kanban, 404, chart)…"
              aria-label="Search all blocks"
              className="docs-input h-10 pl-10 text-sm"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by category">
            <button
              type="button"
              aria-pressed={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={cn(
                'rounded-full border px-3 py-1 text-xs font-medium transition-colors',
                selectedCategory === 'all'
                  ? 'border-[var(--docs-accent)] bg-[var(--docs-wash)] text-[var(--docs-accent)]'
                  : 'border-border/80 bg-card text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
            >
              All ({TOTAL_BLOCKS_COUNT})
            </button>
            {categorizedBlocksRoutesData.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={cn(
                    'rounded-full border px-3 py-1 text-xs font-medium transition-colors',
                    isSelected
                      ? 'border-[var(--docs-accent)] bg-[var(--docs-wash)] text-[var(--docs-accent)]'
                      : 'border-border/80 bg-card text-muted-foreground hover:bg-muted hover:text-foreground'
                  )}
                >
                  {cat.shortLabel} ({cat.count})
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Categories Directory (shown when browsing unfiltered) */}
      {!isFiltering && (
        <section className="mb-10" aria-labelledby="categories-heading">
          <div className="mb-4 flex items-center justify-between">
            <h2 id="categories-heading" className="text-lg font-semibold tracking-[-0.02em] text-foreground">
              Browse by category
            </h2>
            <span className="text-xs text-muted-foreground">10 unique blocks per category</span>
          </div>
          <div className="grid gap-3.5 sm:grid-cols-2 xl:grid-cols-3">
            {categorizedBlocksRoutesData.map((cat) => {
              const Icon = cat.icon;
              return (
                <Link
                  to={cat.path}
                  key={cat.id}
                  className="group flex flex-col justify-between rounded-2xl border border-border/85 bg-card p-5 shadow-[var(--docs-shadow-card)] transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--docs-accent)]/60 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--docs-wash)] text-[var(--docs-accent)]">
                        <Icon className="size-5" aria-hidden="true" />
                      </div>
                      <Badge variant="outline" pill size="sm" className="font-mono tabular-nums">
                        {cat.count} blocks
                      </Badge>
                    </div>
                    <h3 className="mt-4 flex items-center justify-between text-[15px] font-semibold text-foreground group-hover:text-[var(--docs-accent)]">
                      <span>{cat.category}</span>
                      <ArrowRight
                        className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--docs-accent)]"
                        aria-hidden="true"
                      />
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{cat.description}</p>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-border/60 pt-3">
                    {cat.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-muted/75 px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* Complete 100-Block Index */}
      <section aria-labelledby="catalog-heading">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 id="catalog-heading" className="text-lg font-semibold tracking-[-0.02em] text-foreground">
            {isFiltering ? `Matching blocks (${filteredBlocks.length})` : 'Complete block index (01–100)'}
          </h2>
          {isFiltering && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('all');
              }}
              className="text-xs font-medium text-[var(--docs-accent)] hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>

        {filteredBlocks.length > 0 ? (
          <div className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
            {filteredBlocks.map((block) => (
              <Link
                key={block.id}
                to={`${block.categoryPath}#${block.id}`}
                className="group flex flex-col justify-between rounded-xl border border-border/80 bg-card p-3.5 transition-colors hover:border-[var(--docs-accent)]/60 hover:bg-muted/25"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10.5px] font-semibold tabular-nums text-muted-foreground">
                        #{String(block.number).padStart(2, '0')}
                      </span>
                      <span className="text-[11px] font-medium text-muted-foreground">{block.category}</span>
                    </div>
                    <ArrowUpRight
                      className="size-3.5 shrink-0 text-muted-foreground opacity-60 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--docs-accent)] group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-2 text-[13.5px] font-semibold text-foreground group-hover:text-[var(--docs-accent)]">
                    {block.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">{block.description}</p>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <Badge variant="outline" size="sm" pill className="text-[10.5px]">
                    {block.variant}
                  </Badge>
                  <span className="text-[11px] font-medium text-[var(--docs-accent)] opacity-0 transition-opacity group-hover:opacity-100">
                    Open preview
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-border bg-card/50 px-6 py-14 text-center">
            <p className="text-sm font-medium text-foreground">No blocks found for &ldquo;{query}&rdquo;</p>
            <p className="mt-1 text-xs text-muted-foreground">Try searching a layout style like &ldquo;split&rdquo;, &ldquo;dark&rdquo;, &ldquo;bento&rdquo;, or &ldquo;table&rdquo;.</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('all');
              }}
              className="docs-action docs-action-secondary mt-4"
            >
              Reset search
            </button>
          </div>
        )}
      </section>
    </div>
  );
};

export default BlocksOverViewPage;
