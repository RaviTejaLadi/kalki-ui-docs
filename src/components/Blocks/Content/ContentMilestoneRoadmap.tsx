import React, { useState } from 'react';
import { Badge } from 'kalki-ui';
import { ArrowUp, CheckCircle2, Clock, Compass, Layers } from 'lucide-react';

type MilestoneStatus = 'Shipped' | 'Active' | 'Planned';

interface RoadmapItem {
  id: string;
  title: string;
  detail: string;
  area: string;
  status: MilestoneStatus;
  votes: number;
}

interface QuarterColumn {
  quarter: string;
  theme: string;
  progress: number;
  items: RoadmapItem[];
}

const ROADMAP_QUARTERS: QuarterColumn[] = [
  {
    quarter: 'Q1 2026',
    theme: 'Core Foundations',
    progress: 100,
    items: [
      {
        id: 'token-v3',
        title: 'Semantic Dark Tokens',
        detail: 'Unified HSL surface tokens and accessible color contrast pairs.',
        area: 'Design',
        status: 'Shipped',
        votes: 148,
      },
      {
        id: 'kbd-nav',
        title: 'Roving Keyboard Focus',
        detail: 'Full arrow-key and Home/End support across Tabs and menus.',
        area: 'A11y',
        status: 'Shipped',
        votes: 92,
      },
    ],
  },
  {
    quarter: 'Q2 2026',
    theme: 'Blocks Ecosystem',
    progress: 72,
    items: [
      {
        id: 'blocks-100',
        title: '100-Block Registry',
        detail: 'Responsive showcase blocks spanning heroes, dashboards, and docs.',
        area: 'Library',
        status: 'Active',
        votes: 214,
      },
      {
        id: 'copy-cli',
        title: 'CLI Block Installer',
        detail: 'Scaffold individual TSX blocks straight into your repository.',
        area: 'Tooling',
        status: 'Active',
        votes: 176,
      },
    ],
  },
  {
    quarter: 'Q3 2026',
    theme: 'Data & Motion',
    progress: 28,
    items: [
      {
        id: 'data-grid',
        title: 'Virtualized Data Grid',
        detail: 'Pinned columns, inline editing, and smooth sorting for 50k rows.',
        area: 'Components',
        status: 'Active',
        votes: 263,
      },
      {
        id: 'motion-presets',
        title: 'Reduced-Motion Presets',
        detail: 'Opt-in spring transitions honoring prefers-reduced-motion.',
        area: 'Motion',
        status: 'Planned',
        votes: 89,
      },
    ],
  },
  {
    quarter: 'Q4 2026',
    theme: 'Enterprise Scale',
    progress: 0,
    items: [
      {
        id: 'figma-sync',
        title: 'Figma Variable Sync',
        detail: 'Two-way export linking Figma variables to CSS token files.',
        area: 'Design',
        status: 'Planned',
        votes: 311,
      },
      {
        id: 'audit-kit',
        title: 'Compliance Audit Kit',
        detail: 'Automated contrast and landmark regression checks in CI.',
        area: 'Quality',
        status: 'Planned',
        votes: 67,
      },
    ],
  },
];

const STATUS_FILTERS: Array<'All' | MilestoneStatus> = ['All', 'Shipped', 'Active', 'Planned'];

const STATUS_META: Record<
  MilestoneStatus,
  { badge: 'success' | 'info' | 'secondary'; icon: React.ComponentType<{ className?: string }> }
> = {
  Shipped: { badge: 'success', icon: CheckCircle2 },
  Active: { badge: 'info', icon: Clock },
  Planned: { badge: 'secondary', icon: Compass },
};

const ContentMilestoneRoadmap: React.FC = () => {
  const [statusFilter, setStatusFilter] = useState<'All' | MilestoneStatus>('All');
  const [upvoted, setUpvoted] = useState<Record<string, boolean>>({});

  const toggleVote = (id: string) => {
    setUpvoted((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className="w-full bg-background px-4 py-10 text-foreground sm:px-6 lg:px-10 lg:py-12">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              Public Direction
            </div>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Quarterly product roadmap
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Compare shipped milestones, active engineering tracks, and upcoming priorities. Vote on what matters most.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter roadmap by status">
            {STATUS_FILTERS.map((status) => {
              const selected = statusFilter === status;
              return (
                <button
                  key={status}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setStatusFilter(status)}
                  className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                    selected
                      ? 'border-blue-500/40 bg-blue-500/10 text-primary'
                      : 'border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  {status}
                </button>
              );
            })}
          </div>
        </div>

        {/* Horizontal Quarter Track */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {ROADMAP_QUARTERS.map((column) => {
            const visibleItems = column.items.filter(
              (item) => statusFilter === 'All' || item.status === statusFilter
            );
            return (
              <div
                key={column.quarter}
                className="flex flex-col rounded-2xl border border-border bg-card p-4 shadow-sm"
              >
                <div className="border-b border-border/70 pb-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-foreground">{column.quarter}</span>
                    <span className="text-[11px] font-medium tabular-nums text-muted-foreground">
                      {column.progress}% done
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm font-semibold text-foreground">{column.theme}</p>
                  <div
                    className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-muted"
                    role="progressbar"
                    aria-valuenow={column.progress}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${column.quarter} completion`}
                  >
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        column.progress === 100
                          ? 'bg-emerald-500'
                          : column.progress > 0
                          ? 'bg-primary'
                          : 'bg-muted-foreground'
                      }`}
                      style={{ width: `${column.progress}%` }}
                    />
                  </div>
                </div>

                <div className="mt-3.5 flex flex-1 flex-col gap-3">
                  {visibleItems.length > 0 ? (
                    visibleItems.map((item) => {
                      const meta = STATUS_META[item.status];
                      const StatusIcon = meta.icon;
                      const isVoted = Boolean(upvoted[item.id]);
                      const voteCount = item.votes + (isVoted ? 1 : 0);
                      return (
                        <article
                          key={item.id}
                          className="flex flex-col justify-between rounded-xl border border-border/80 bg-background p-3.5 transition-colors hover:border-border"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <Badge variant={meta.badge} size="sm" pill>
                                <StatusIcon className="mr-1 h-3 w-3" aria-hidden="true" />
                                {item.status}
                              </Badge>
                              <span className="text-[11px] font-medium text-muted-foreground">{item.area}</span>
                            </div>
                            <h3 className="mt-2.5 text-sm font-semibold leading-snug text-foreground">{item.title}</h3>
                            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{item.detail}</p>
                          </div>

                          <div className="mt-3 flex items-center justify-end border-t border-border/60 pt-2.5">
                            <button
                              type="button"
                              aria-pressed={isVoted}
                              aria-label={`Upvote ${item.title}`}
                              onClick={() => toggleVote(item.id)}
                              className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-medium tabular-nums transition-colors ${
                                isVoted
                                  ? 'border-blue-500/40 bg-blue-500/10 text-primary'
                                  : 'border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground'
                              }`}
                            >
                              <ArrowUp className="h-3 w-3" aria-hidden="true" />
                              {voteCount}
                            </button>
                          </div>
                        </article>
                      );
                    })
                  ) : (
                    <div className="flex flex-1 items-center justify-center rounded-xl border border-dashed border-border/80 bg-background/50 px-3 py-8 text-center text-xs text-muted-foreground">
                      No {statusFilter.toLowerCase()} items this quarter.
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ContentMilestoneRoadmap;
