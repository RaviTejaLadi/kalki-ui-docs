import { ArrowRight, ArrowUpRight, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';
import { categorizedBlocksRoutesData, TOTAL_BLOCKS_COUNT } from '@/components/Layout/BlocksLayout/categorizedBlocksRoutes';

export function BlocksSpotlightSection() {
  return (
    <section className="docs-width border-t border-border/80 py-12 sm:py-16" aria-labelledby="blocks-spotlight-heading">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="docs-eyebrow mb-1.5">
            <Layers size={13} aria-hidden="true" />
            Ready to copy
          </p>
          <h2 id="blocks-spotlight-heading" className="text-2xl font-semibold tracking-[-0.025em] sm:text-3xl">
            {TOTAL_BLOCKS_COUNT} production-ready UI blocks
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground [text-wrap:pretty] sm:text-base">
            Responsive sections across 10 categories with live viewport frames, fullscreen preview, and copy-paste TSX.
          </p>
        </div>
        <Link to="/blocks" className="docs-action docs-action-primary group">
          Explore all blocks
          <ArrowRight
            size={15}
            aria-hidden="true"
            className="transition-transform duration-150 group-hover:translate-x-0.5"
          />
        </Link>
      </div>

      {/* 10 categories in balanced 2-col / 5-col layout so there are zero orphan cards */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {categorizedBlocksRoutesData.map((cat) => {
          const Icon = cat.icon;
          return (
            <Link key={cat.id} to={cat.path} className="docs-elevated-card group flex flex-col justify-between p-4">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="docs-category-icon h-9 w-9 flex-none">
                    <Icon size={16} strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="rounded-md bg-muted/80 px-1.5 py-0.5 font-mono text-[10px] font-semibold tabular-nums text-muted-foreground">
                    {cat.count}
                  </span>
                </div>
                <h3 className="mt-3 text-[13.5px] font-semibold tracking-[-0.01em] text-foreground transition-colors group-hover:text-[var(--docs-accent)]">
                  {cat.shortLabel}
                </h3>
                <p className="mt-1 line-clamp-2 text-[11.5px] leading-relaxed text-muted-foreground">
                  {cat.highlights.slice(0, 2).join(' · ')}
                </p>
              </div>
              <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--docs-accent)] opacity-85 transition-opacity group-hover:opacity-100">
                View blocks
                <ArrowUpRight
                  size={12}
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
