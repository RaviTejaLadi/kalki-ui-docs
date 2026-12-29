import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, LayoutGrid, List, Play, Search, Sparkles, X } from 'lucide-react';
import { Badge } from 'kalki-ui';
import { cn } from '@/utils';
import { BlockCategoryPreview } from '@/components/Blocks/BlockCategoryPreview';
import { categorizedBlocksRoutesData, TOTAL_BLOCKS_COUNT } from '@/components/Layout/BlocksLayout/categorizedBlocksRoutes';
import { blocksCatalog } from '@/components/Layout/BlocksLayout/blocksCatalog';
import GradientBuilderStudio from '@/components/Blocks/ColorDesign/GradientBuilderStudio';
import ExecutiveStatMatrix from '@/components/Blocks/DataTelemetry/ExecutiveStatMatrix';
import ContainedConsoleShell from '@/components/Blocks/NavigationHierarchy/ContainedConsoleShell';
import EventTicketQrCard from '@/components/Blocks/DataTelemetry/EventTicketQrCard';
import TeamMentionComposer from '@/components/Blocks/ComboboxPickers/TeamMentionComposer';
import ReleaseTickerCarouselBar from '@/components/Blocks/FeedbackContent/ReleaseTickerCarouselBar';

interface FeaturedBlockItem {
  id: string;
  number: number;
  title: string;
  category: string;
  categoryPath: string;
  variant: string;
  description: string;
  stageClassName?: string;
  Component: React.ComponentType;
}

const FEATURED_BLOCKS: FeaturedBlockItem[] = [
  {
    id: 'color-gradient-builder',
    number: 123,
    title: 'Live CSS Gradient Studio',
    category: 'Color & Design Tools',
    categoryPath: '/blocks/color-design',
    variant: 'Interactive',
    description: 'HueSlider, AlphaSlider, and AngleSlider wired into a live gradient canvas with one-click CSS copy.',
    Component: GradientBuilderStudio,
  },
  {
    id: 'nav-console-shell',
    number: 171,
    title: 'Contained AppShell Console',
    category: 'Navigation & Hierarchy',
    categoryPath: '/blocks/navigation-hierarchy',
    variant: 'App Shell',
    description: 'Static-positioned AppShell with crisp hairline header, NavLink rail, and responsive workspace.',
    Component: ContainedConsoleShell,
  },
  {
    id: 'data-stat-matrix',
    number: 163,
    title: 'Executive KPI Matrix',
    category: 'Data & Telemetry',
    categoryPath: '/blocks/data-telemetry',
    variant: 'Metrics',
    description: 'Equal-width SimpleGrid pairing compound Stat cards with smooth RollingNumber counters.',
    Component: ExecutiveStatMatrix,
  },
  {
    id: 'data-event-qr',
    number: 161,
    title: 'Conference Pass QR Ticket',
    category: 'Data & Telemetry',
    categoryPath: '/blocks/data-telemetry',
    variant: 'Pure-TS QR',
    description: 'Scannable QRCode pass card with venue metadata and instant copyable ticket ID.',
    Component: EventTicketQrCard,
  },
  {
    id: 'combo-mention-composer',
    number: 146,
    title: 'Team Mention Composer',
    category: 'Combobox & Pickers',
    categoryPath: '/blocks/combobox-pickers',
    variant: 'Interactive',
    description: 'Multi-prefix Mentions input supporting @users and #channels paired with a Persona header.',
    stageClassName: 'items-start pt-6 min-h-[19rem] overflow-visible',
    Component: TeamMentionComposer,
  },
  {
    id: 'fb-ticker-carousel',
    number: 200,
    title: 'Release Ticker Bar',
    category: 'Feedback & Content',
    categoryPath: '/blocks/feedback-content',
    variant: 'Carousel',
    description: 'Rotating announcement TextCarousel strip with version pill and CLI install CopyButton.',
    Component: ReleaseTickerCarouselBar,
  },
];

const BlocksOverViewPage = () => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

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
      {/* Hero Banner */}
      <section className="relative mb-10 overflow-hidden rounded-2xl border border-border/85 bg-card/85 p-6 shadow-[var(--docs-shadow-card)] sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 65% 80% at 88% 0%, var(--docs-wash-strong), transparent 62%), radial-gradient(ellipse 45% 65% at 10% 100%, var(--docs-violet-wash), transparent 65%)',
          }}
        />
        <div
          aria-hidden="true"
          className="docs-dot-grid-fade pointer-events-none absolute -right-10 -top-10 h-56 w-96 opacity-60"
        />

        <div className="relative">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="docs-pill-badge">
              <Sparkles className="size-3.5 text-[var(--docs-accent)]" aria-hidden="true" />
              Visual previews · Live interactive demos · Copy-paste TSX
            </span>
            <a
              href="#featured-previews"
              className="docs-jump-pill"
            >
              <Play className="size-3 text-[var(--docs-accent)]" aria-hidden="true" />
              Try live previews
            </a>
          </div>

          <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h1 className="docs-page-title">{TOTAL_BLOCKS_COUNT} UI Blocks</h1>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground [text-wrap:pretty] sm:text-base">
                Browse {TOTAL_BLOCKS_COUNT} distinct, production-ready React blocks built with Kalki UI and Tailwind CSS.
                Preview layouts visually across every category, interact with live demos, inspect Desktop / Tablet /
                Mobile viewports, and copy clean TSX source code.
              </p>
            </div>

            <div className="grid shrink-0 grid-cols-3 gap-2.5">
              <div className="docs-stat-card text-center">
                <div className="text-xl font-bold tabular-nums tracking-[-0.025em] text-foreground">{TOTAL_BLOCKS_COUNT}</div>
                <div className="text-[11px] font-medium text-muted-foreground">Blocks</div>
              </div>
              <div className="docs-stat-card text-center">
                <div className="text-xl font-bold tabular-nums tracking-[-0.025em] text-foreground">
                  {categorizedBlocksRoutesData.length}
                </div>
                <div className="text-[11px] font-medium text-muted-foreground">Categories</div>
              </div>
              <div className="docs-stat-card text-center">
                <div className="text-xl font-bold tabular-nums tracking-[-0.025em] text-foreground">3</div>
                <div className="text-[11px] font-medium text-muted-foreground">Viewports</div>
              </div>
            </div>
          </div>

          {/* Search Bar (visible on ALL screen sizes) + Filter Pills */}
          <div className="mt-6 space-y-3 border-t border-border/70 pt-5">
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative w-full sm:max-w-md">
                <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-muted-foreground">
                  <Search size={15} aria-hidden="true" />
                </span>
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={`Search all ${TOTAL_BLOCKS_COUNT} blocks (e.g. QR, gradient, AppShell, OTP, 404)…`}
                  aria-label="Search all blocks"
                  className="docs-input h-10 pl-10 pr-9 text-sm"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search query"
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-muted-foreground hover:text-foreground"
                  >
                    <X className="size-3.5" aria-hidden="true" />
                  </button>
                ) : null}
              </div>

              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span role="status" className="tabular-nums">
                  {isFiltering
                    ? `${filteredBlocks.length} matching of ${TOTAL_BLOCKS_COUNT}`
                    : `${TOTAL_BLOCKS_COUNT} unique blocks ready`}
                </span>
                {isFiltering ? (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      setSelectedCategory('all');
                    }}
                    className="font-medium text-[var(--docs-accent)] hover:underline"
                  >
                    Clear
                  </button>
                ) : null}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by category">
              <button
                type="button"
                aria-pressed={selectedCategory === 'all'}
                onClick={() => setSelectedCategory('all')}
                className="docs-filter-pill cursor-pointer"
              >
                All ({TOTAL_BLOCKS_COUNT})
              </button>
              {categorizedBlocksRoutesData.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={selectedCategory === cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className="docs-filter-pill cursor-pointer"
                >
                  {cat.shortLabel} ({cat.count})
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Live Interactive Previews */}
      {!isFiltering && (
        <section id="featured-previews" className="mb-12 scroll-mt-24" aria-labelledby="featured-heading">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="docs-eyebrow mb-1">Live Interactive Showcase</p>
              <h2 id="featured-heading" className="text-xl font-semibold tracking-[-0.02em] text-foreground">
                Featured live previews
              </h2>
              <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                Real Kalki UI blocks running interactively right here — drag sliders, type mentions, or jump straight to the TSX.
              </p>
            </div>
            <a href="#catalog-heading" className="docs-jump-pill">
              Jump to all {TOTAL_BLOCKS_COUNT}
              <ArrowRight className="size-3" aria-hidden="true" />
            </a>
          </div>

          <div className="grid gap-5 xl:grid-cols-2">
            {FEATURED_BLOCKS.map(({ id, number, title, category, categoryPath, variant, description, stageClassName, Component }) => (
              <article
                key={id}
                className="docs-elevated-card flex flex-col rounded-2xl border border-border/85 bg-card"
              >
                {/* macOS Window Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-t-2xl border-b border-border/80 bg-card/95 px-4 py-2.5">
                  <div className="flex min-w-0 items-center gap-2">
                    <div className="hidden items-center gap-1.5 pr-1 sm:flex" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/90" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/90" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/90" />
                    </div>
                    <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10.5px] font-semibold tabular-nums text-muted-foreground">
                      #{number}
                    </span>
                    <h3 className="truncate text-[13.5px] font-semibold text-foreground">{title}</h3>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <Badge variant="outline" pill size="sm" className="hidden text-[10.5px] sm:inline-flex">
                      {variant}
                    </Badge>
                    <Link
                      to={`${categoryPath}#${id}`}
                      className="inline-flex items-center gap-1 rounded-md border border-border/80 bg-background/80 px-2 py-1 text-[11px] font-medium text-foreground transition-colors hover:border-[var(--docs-accent)] hover:text-[var(--docs-accent)]"
                    >
                      Open block
                      <ArrowUpRight className="size-3" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                {/* Live Interactive Stage */}
                <div
                  className={cn(
                    'docs-demo-stage-dots relative flex flex-1 items-center justify-center p-4 sm:p-6 min-h-[16.5rem] overflow-x-auto',
                    stageClassName
                  )}
                >
                  <div className="w-full min-w-0">
                    <Component />
                  </div>
                </div>

                {/* Card Footer */}
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-b-2xl border-t border-border/75 bg-muted/25 px-4 py-2.5 text-xs">
                  <p className="min-w-0 flex-1 truncate text-muted-foreground">{description}</p>
                  <Link
                    to={`${categoryPath}#${id}`}
                    className="inline-flex shrink-0 items-center gap-1 font-medium text-[var(--docs-accent)] hover:underline"
                  >
                    <span>{category}</span>
                    <ArrowRight className="size-3" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Visual Category Preview Gallery — 2 cols sm/md/lg (10 rows), 4 cols xl (5 exact rows, zero orphans) */}
      {!isFiltering && (
        <section className="mb-12" aria-labelledby="categories-heading">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="docs-eyebrow mb-1">Visual Directory</p>
              <h2 id="categories-heading" className="text-xl font-semibold tracking-[-0.02em] text-foreground">
                Browse by category
              </h2>
              <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                {categorizedBlocksRoutesData.length} curated collections, each previewed in macOS browser chrome with 10 unique blocks inside.
              </p>
            </div>
            <span className="text-xs font-medium tabular-nums text-muted-foreground">
              {categorizedBlocksRoutesData.length} × 10 = {TOTAL_BLOCKS_COUNT} blocks
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {categorizedBlocksRoutesData.map((cat) => {
              const Icon = cat.icon;
              return (
                <Link
                  to={cat.path}
                  key={cat.id}
                  className="docs-elevated-card group flex flex-col overflow-hidden p-0"
                >
                  {/* Visual Preview Frame */}
                  <div className="relative overflow-hidden">
                    <div className="transition-transform duration-300 ease-out group-hover:scale-[1.03]">
                      <BlockCategoryPreview categoryId={cat.id} />
                    </div>
                  </div>

                  {/* Details */}
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex min-w-0 items-center gap-2">
                          <div className="docs-category-icon h-8 w-8 flex-none rounded-lg">
                            <Icon className="size-4" aria-hidden="true" />
                          </div>
                          <h3 className="truncate text-[14px] font-semibold text-foreground transition-colors group-hover:text-[var(--docs-accent)]">
                            {cat.category}
                          </h3>
                        </div>
                        <Badge variant="outline" pill size="sm" className="shrink-0 font-mono text-[10.5px] tabular-nums">
                          {cat.count}
                        </Badge>
                      </div>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                        {cat.description}
                      </p>
                    </div>

                    <div className="mt-3.5 space-y-2.5 border-t border-border/60 pt-3">
                      <div className="flex flex-wrap gap-1 overflow-hidden">
                        {cat.highlights.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="whitespace-nowrap rounded-md bg-muted/75 px-1.5 py-0.5 text-[10.5px] font-medium text-muted-foreground"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center justify-between text-[11.5px] font-medium text-[var(--docs-accent)]">
                        <span>Explore {cat.count} blocks</span>
                        <ArrowRight
                          className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* Complete Block Index — Visual Grid or Compact List */}
      <section aria-labelledby="catalog-heading" className="scroll-mt-24 pb-6">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="docs-eyebrow mb-1">Complete Index</p>
            <h2 id="catalog-heading" className="text-xl font-semibold tracking-[-0.02em] text-foreground">
              {isFiltering ? `Matching blocks (${filteredBlocks.length})` : `All blocks (01–${TOTAL_BLOCKS_COUNT})`}
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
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

            {/* Grid / List View Switcher */}
            <div
              role="group"
              aria-label="Block index layout"
              className="inline-flex items-center rounded-lg border border-border/85 bg-muted/65 p-0.5"
            >
              <button
                type="button"
                aria-pressed={viewMode === 'grid'}
                onClick={() => setViewMode('grid')}
                className={cn(
                  'inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors',
                  viewMode === 'grid'
                    ? 'bg-card text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <LayoutGrid className="size-3.5" aria-hidden="true" />
                <span>Grid</span>
              </button>
              <button
                type="button"
                aria-pressed={viewMode === 'list'}
                onClick={() => setViewMode('list')}
                className={cn(
                  'inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors',
                  viewMode === 'list'
                    ? 'bg-card text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <List className="size-3.5" aria-hidden="true" />
                <span>List</span>
              </button>
            </div>
          </div>
        </div>

        {filteredBlocks.length > 0 ? (
          viewMode === 'grid' ? (
            <div className="grid gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
              {filteredBlocks.map((block) => (
                <Link
                  key={block.id}
                  to={`${block.categoryPath}#${block.id}`}
                  className="docs-elevated-card group flex flex-col overflow-hidden p-0"
                >
                  <BlockCategoryPreview categoryId={block.categoryId} compact />

                  <div className="flex flex-1 flex-col justify-between p-3.5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex min-w-0 items-center gap-1.5">
                          <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] font-semibold tabular-nums text-muted-foreground">
                            #{String(block.number).padStart(2, '0')}
                          </span>
                          <span className="truncate text-[10.5px] font-medium text-muted-foreground">
                            {block.category}
                          </span>
                        </div>
                        <ArrowUpRight
                          className="size-3.5 shrink-0 text-muted-foreground opacity-60 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--docs-accent)] group-hover:opacity-100"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="mt-2 text-[13px] font-semibold text-foreground transition-colors group-hover:text-[var(--docs-accent)]">
                        {block.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-[11.5px] leading-relaxed text-muted-foreground">
                        {block.description}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-border/55 pt-2.5">
                      <Badge variant="outline" size="sm" pill className="text-[10px]">
                        {block.variant}
                      </Badge>
                      <span className="text-[11px] font-medium text-[var(--docs-accent)] opacity-80 transition-opacity group-hover:opacity-100">
                        Open →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="overflow-hidden rounded-2xl border border-border/85 bg-card shadow-[var(--docs-shadow-card)]">
              <div className="divide-y divide-border/70">
                {filteredBlocks.map((block) => (
                  <Link
                    key={block.id}
                    to={`${block.categoryPath}#${block.id}`}
                    className="group flex items-center gap-3 px-4 py-3 transition-colors hover:bg-muted/45 sm:gap-4"
                  >
                    <div className="hidden w-20 shrink-0 overflow-hidden rounded-lg border border-border/75 sm:block">
                      <BlockCategoryPreview categoryId={block.categoryId} compact className="h-11 border-b-0" />
                    </div>
                    <span className="w-10 shrink-0 rounded bg-muted py-0.5 text-center font-mono text-[10.5px] font-semibold tabular-nums text-muted-foreground">
                      #{String(block.number).padStart(2, '0')}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="truncate text-[13.5px] font-semibold text-foreground transition-colors group-hover:text-[var(--docs-accent)]">
                          {block.title}
                        </h3>
                        <span className="hidden text-[11px] text-muted-foreground md:inline">
                          · {block.category}
                        </span>
                      </div>
                      <p className="truncate text-xs text-muted-foreground">{block.description}</p>
                    </div>
                    <Badge variant="outline" size="sm" pill className="hidden shrink-0 text-[10.5px] lg:inline-flex">
                      {block.variant}
                    </Badge>
                    <ArrowUpRight
                      className="size-4 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--docs-accent)]"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </div>
          )
        ) : (
          <div className="rounded-2xl border border-dashed border-border bg-card/50 px-6 py-14 text-center">
            <p className="text-sm font-medium text-foreground">No blocks found for &ldquo;{query}&rdquo;</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Try searching a component or layout style like &ldquo;QR&rdquo;, &ldquo;gradient&rdquo;, &ldquo;AppShell&rdquo;, or &ldquo;404&rdquo;.
            </p>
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
