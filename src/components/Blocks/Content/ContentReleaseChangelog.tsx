import React, { useMemo, useState } from 'react';
import { Badge, Tag, TagText } from 'kalki-ui';
import { Calendar, ChevronDown, ChevronUp, GitCommit, Sparkles } from 'lucide-react';

type ChangeKind = 'Added' | 'Improved' | 'Fixed' | 'Breaking';

interface ChangelogEntry {
  kind: ChangeKind;
  text: string;
}

interface ReleaseRecord {
  version: string;
  date: string;
  label?: string;
  headline: string;
  summary: string;
  commit: string;
  notes: string;
  changes: ChangelogEntry[];
}

const KIND_FILTERS: Array<'All' | ChangeKind> = ['All', 'Added', 'Improved', 'Fixed', 'Breaking'];

const KIND_VARIANT: Record<ChangeKind, 'success' | 'info' | 'warning' | 'danger'> = {
  Added: 'success',
  Improved: 'info',
  Fixed: 'warning',
  Breaking: 'danger',
};

const RELEASES: ReleaseRecord[] = [
  {
    version: 'v3.4.0',
    date: 'Dec 18, 2026',
    label: 'Latest',
    headline: 'Refined disclosure animations & 20 new content/status blocks',
    summary:
      'Introduces smoother CSS-grid accordion reveals, dark-mode-safe semantic surface tokens, and expanded keyboard navigation hooks across menus.',
    commit: '9f4a21c',
    notes: 'Drop-in upgrade for v3.x users. Rebuild your Tailwind cache if extending custom semantic surface tokens.',
    changes: [
      { kind: 'Added', text: 'Shipped searchable FAQ accordion, roadmap board, and cookie preference blocks.' },
      { kind: 'Added', text: 'Added accessible roving focus helpers to Tabs and ToggleGroup components.' },
      { kind: 'Improved', text: 'Reduced Accordion bundle size by 14% using native grid-template-rows transitions.' },
      { kind: 'Fixed', text: 'Resolved focus ring clipping inside scrollable modal headers on Safari 18.' },
    ],
  },
  {
    version: 'v3.3.2',
    date: 'Nov 29, 2026',
    headline: 'Stepper code block styling & table alignment polish',
    summary:
      'Maintenance patch focused on tabular numeral alignment inside hairline data tables and improved horizontal scroll handling on narrow screens.',
    commit: '4d82e0b',
    notes: 'No configuration or markup changes required.',
    changes: [
      { kind: 'Improved', text: 'Updated Table cells to preserve crisp hairline dividers under high-DPI scaling.' },
      { kind: 'Fixed', text: 'Fixed Stepper vertical connector line height when step descriptions wrap onto 3+ lines.' },
      { kind: 'Fixed', text: 'Prevented Badge icons from shrinking beside long localized status labels.' },
    ],
  },
  {
    version: 'v3.3.0',
    date: 'Nov 04, 2026',
    headline: 'Alert dark-mode token overhaul & strict ARIA labeling',
    summary:
      'Unified Alert, Tag, and Code variants onto semantic CSS variables with stronger WCAG AA contrast in both light and dark modes.',
    commit: 'c17b54f',
    notes: 'Replace deprecated AlertProps.color usages with AlertProps.variant (`info`, `success`, `warning`, `danger`).',
    changes: [
      { kind: 'Breaking', text: 'Removed legacy `color` prop on Alert in favor of typed `variant` prop.' },
      { kind: 'Added', text: 'Introduced TagClose dismiss button slot with built-in keyboard accessibility.' },
      { kind: 'Improved', text: 'Boosted contrast ratios on secondary labels across dark mode card surfaces.' },
    ],
  },
];

const ContentReleaseChangelog: React.FC = () => {
  const [filter, setFilter] = useState<'All' | ChangeKind>('All');
  const [expanded, setExpanded] = useState<Record<string, boolean>>({ 'v3.4.0': true });

  const filteredReleases = useMemo(() => {
    return RELEASES.map((release) => ({
      ...release,
      changes:
        filter === 'All' ? release.changes : release.changes.filter((entry) => entry.kind === filter),
    })).filter((release) => release.changes.length > 0);
  }, [filter]);

  const toggleDetails = (version: string) => {
    setExpanded((prev) => ({ ...prev, [version]: !prev[version] }));
  };

  return (
    <section className="mx-auto w-full max-w-4xl text-foreground">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Release Notes
          </div>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Product changelog
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Track new components, accessibility refinements, and breaking changes across every release.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter changelog by type">
          {KIND_FILTERS.map((kind) => {
            const active = filter === kind;
            return (
              <button
                key={kind}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(kind)}
                className={`rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${
                  active
                    ? 'border-blue-500/40 bg-blue-500/10 text-primary'
                    : 'border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
              >
                {kind}
              </button>
            );
          })}
        </div>
      </div>

      {/* Timeline */}
      <div className="relative space-y-10">
        {filteredReleases.map((release) => {
          const isOpen = Boolean(expanded[release.version]);
          return (
            <article key={release.version} className="grid grid-cols-1 gap-4 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-8">
              {/* Sticky Version Column */}
              <div className="md:sticky md:top-6 md:self-start">
                <div className="flex flex-wrap items-center gap-2">
                  <Tag variant={release.label ? 'primary' : 'secondary'} size="sm">
                    <TagText className="font-mono">{release.version}</TagText>
                  </Tag>
                  {release.label && (
                    <Badge variant="success" pill size="sm">
                      {release.label}
                    </Badge>
                  )}
                </div>
                <div className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{release.date}</span>
                </div>
              </div>

              {/* Release Body with Spine */}
              <div className="relative border-l border-border pl-6 md:pl-7">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-background ${
                    release.label ? 'bg-primary' : 'bg-muted-foreground'
                  }`}
                />

                <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
                  <h3 className="text-lg font-semibold tracking-tight text-foreground">{release.headline}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{release.summary}</p>

                  <ul className="mt-4 space-y-2.5 border-t border-border/70 pt-4">
                    {release.changes.map((entry) => (
                      <li key={`${release.version}-${entry.text}`} className="flex flex-col gap-1.5 sm:flex-row sm:items-start sm:gap-3">
                        <Badge
                          variant={KIND_VARIANT[entry.kind]}
                          size="sm"
                          className="w-fit shrink-0 justify-center sm:min-w-[4.75rem]"
                        >
                          {entry.kind}
                        </Badge>
                        <span className="text-sm leading-relaxed text-foreground">{entry.text}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Expandable Upgrade Note */}
                  <div className="mt-4 border-t border-border/70 pt-3">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleDetails(release.version)}
                      className="inline-flex w-full items-center justify-between text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <GitCommit className="h-3.5 w-3.5" aria-hidden="true" />
                        <span className="font-mono">{release.commit}</span>
                        <span>·</span>
                        <span>Upgrade notes</span>
                      </span>
                      {isOpen ? (
                        <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>
                    {isOpen && (
                      <p className="mt-2.5 rounded-lg border border-border/70 bg-muted/60 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
                        {release.notes}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default ContentReleaseChangelog;
