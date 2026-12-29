import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Search } from 'lucide-react';
import { Badge } from 'kalki-ui';
import { cn } from '@/utils';
import { BlockShowcaseCard } from '@/components/Blocks/BlockShowcaseCard';
import type { BlockEntry } from '@/components/Blocks/blockTypes';
import { categorizedBlocksRoutesData } from '@/components/Layout/BlocksLayout/categorizedBlocksRoutes';

interface BlocksCategoryPageProps {
  categoryId: string;
  blocks: BlockEntry[];
}

export const BlocksCategoryPage: React.FC<BlocksCategoryPageProps> = ({ categoryId, blocks }) => {
  const location = useLocation();
  const [query, setQuery] = useState('');
  const [activeVariant, setActiveVariant] = useState<string>('All');
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  const categoryIndex = categorizedBlocksRoutesData.findIndex((item) => item.id === categoryId);
  const category = categorizedBlocksRoutesData[categoryIndex];
  const prevCategory = categoryIndex > 0 ? categorizedBlocksRoutesData[categoryIndex - 1] : null;
  const nextCategory =
    categoryIndex >= 0 && categoryIndex < categorizedBlocksRoutesData.length - 1
      ? categorizedBlocksRoutesData[categoryIndex + 1]
      : null;

  useEffect(() => {
    setQuery('');
    setActiveVariant('All');
  }, [categoryId]);

  useEffect(() => {
    const hash = location.hash.replace(/^#/, '');
    if (!hash) {
      setHighlightedId(null);
      return;
    }
    const target = document.getElementById(hash);
    if (target) {
      window.setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
      setHighlightedId(hash);
      const timer = window.setTimeout(() => setHighlightedId(null), 2200);
      return () => window.clearTimeout(timer);
    }
  }, [location.hash, blocks]);

  const variants = useMemo(() => {
    const set = new Set(blocks.map((block) => block.variant));
    return ['All', ...Array.from(set)];
  }, [blocks]);

  const filteredBlocks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return blocks.filter((block) => {
      if (activeVariant !== 'All' && block.variant !== activeVariant) return false;
      if (!q) return true;
      return `${block.title} ${block.description} ${block.variant} ${block.tags.join(' ')} #${block.number}`
        .toLowerCase()
        .includes(q);
    });
  }, [blocks, query, activeVariant]);

  if (!category) return null;
  const CategoryIcon = category.icon;

  return (
    <div className="mx-auto w-full max-w-[82rem] px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="relative mb-8 border-b border-border/80 pb-6">
        <div
          aria-hidden="true"
          className="docs-dot-grid-fade pointer-events-none absolute -top-6 right-0 h-44 w-72 opacity-50"
        />
        <div className="relative mb-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <Link to="/blocks" className="inline-flex items-center gap-1 transition-colors hover:text-foreground">
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            All Blocks
          </Link>
          <span aria-hidden="true">/</span>
          <span>
            Category {String(categoryIndex + 1).padStart(2, '0')} of {categorizedBlocksRoutesData.length}
          </span>
        </div>

        <div className="relative flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <div className="docs-category-icon h-11 w-11 flex-none">
                <CategoryIcon className="size-5" aria-hidden="true" />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl">
                  {category.category}
                </h1>
              </div>
              <Badge variant="primary" pill size="sm" className="shrink-0">
                {blocks.length} unique
              </Badge>
            </div>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted-foreground [text-wrap:pretty]">{category.description}</p>
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              size={14}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${category.shortLabel.toLowerCase()}…`}
              aria-label={`Search ${category.category}`}
              className="docs-input h-9 pl-9 text-xs"
            />
          </div>
        </div>

        {/* Variant Filter Pills */}
        <div className="mt-4 flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by layout style">
          {variants.map((variant) => {
            const isSelected = activeVariant === variant;
            return (
              <button
                key={variant}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveVariant(variant)}
                className={cn(
                  'rounded-full border px-3 py-1 text-xs font-medium transition-colors',
                  isSelected
                    ? 'border-[var(--docs-accent)] bg-[var(--docs-wash)] text-[var(--docs-accent)]'
                    : 'border-border/80 bg-card text-muted-foreground hover:bg-muted hover:text-foreground'
                )}
              >
                {variant}
              </button>
            );
          })}
          {(query || activeVariant !== 'All') && (
            <span className="ml-auto text-xs text-muted-foreground" role="status">
              Showing {filteredBlocks.length} of {blocks.length}
            </span>
          )}
        </div>
      </header>

      {/* Blocks Stack (single full-width column so every layout renders crisply!) */}
      <div className="space-y-8">
        {filteredBlocks.length > 0 ? (
          filteredBlocks.map((block) => (
            <BlockShowcaseCard
              key={block.id}
              block={block}
              categoryLabel={category.shortLabel}
              highlighted={highlightedId === block.id}
            />
          ))
        ) : (
          <div className="rounded-2xl border border-dashed border-border bg-card/50 px-6 py-16 text-center">
            <p className="text-sm font-medium text-foreground">No blocks match your current filters.</p>
            <p className="mt-1 text-xs text-muted-foreground">Try clearing your search or selecting &ldquo;All&rdquo;.</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveVariant('All');
              }}
              className="docs-action docs-action-secondary mt-4"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>

      {/* Prev / Next Category Pagination */}
      {(prevCategory || nextCategory) && (
        <nav
          aria-label="Category pagination"
          className="mt-12 grid gap-3 border-t border-border/80 pt-7 sm:grid-cols-2"
        >
          {prevCategory ? (
            <Link
              to={prevCategory.path}
              className="group flex items-center gap-3 rounded-xl border border-border/80 bg-card p-4 transition-colors hover:border-[var(--docs-accent)]"
            >
              <ArrowLeft
                className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-0.5 group-hover:text-[var(--docs-accent)]"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-muted-foreground">Previous category</p>
                <p className="truncate text-sm font-semibold text-foreground">{prevCategory.category}</p>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextCategory && (
            <Link
              to={nextCategory.path}
              className="group flex items-center justify-end gap-3 rounded-xl border border-border/80 bg-card p-4 text-right transition-colors hover:border-[var(--docs-accent)]"
            >
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-muted-foreground">Next category</p>
                <p className="truncate text-sm font-semibold text-foreground">{nextCategory.category}</p>
              </div>
              <ArrowRight
                className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--docs-accent)]"
                aria-hidden="true"
              />
            </Link>
          )}
        </nav>
      )}
    </div>
  );
};
