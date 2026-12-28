import { useState } from 'react';
import {
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Heading,
  Paragraph,
  Tag,
  TagText,
} from 'kalki-ui';
import { ArrowRight, BookOpen, CheckCircle2, Copy } from 'lucide-react';

interface ReleaseInfo {
  version: string;
  date: string;
  summary: string;
  authors: string[];
  items: Array<{ type: 'Added' | 'Improved' | 'Fixed'; variant: 'success' | 'info' | 'warning'; text: string }>;
}

const RELEASES: ReleaseInfo[] = [
  {
    version: 'v3.2',
    date: 'Dec 2026',
    summary: 'Adaptive elevation tokens and keyboard-first roving focus across menu primitives.',
    authors: ['AR', 'KM', 'SL'],
    items: [
      { type: 'Added', variant: 'success', text: 'Zero-config dark mode contrast checker in CLI build step.' },
      { type: 'Improved', variant: 'info', text: 'Reduced dialog portal hydration overhead by 38%.' },
      { type: 'Fixed', variant: 'warning', text: 'Resolved nested popover escape key propagation.' },
    ],
  },
  {
    version: 'v3.1',
    date: 'Oct 2026',
    summary: 'New segmented control ergonomics, tabular numerals, and refreshed docs templates.',
    authors: ['DP', 'AR'],
    items: [
      { type: 'Added', variant: 'success', text: 'Compact and roomy density presets for data tables.' },
      { type: 'Improved', variant: 'info', text: 'Crisper focus-visible ring offsets on translucent surfaces.' },
      { type: 'Fixed', variant: 'warning', text: 'Corrected sticky header z-index overlap in Safari 18.' },
    ],
  },
  {
    version: 'v3.0',
    date: 'Aug 2026',
    summary: 'Full architectural refresh unifying TypeScript strict props and Tailwind CSS variables.',
    authors: ['KM', 'DP', 'JN'],
    items: [
      { type: 'Added', variant: 'success', text: 'Standalone subpath exports for every component module.' },
      { type: 'Improved', variant: 'info', text: 'Unified CVA variant tokens across Button, Badge, and Tag.' },
      { type: 'Fixed', variant: 'warning', text: 'Eliminated layout shift on asynchronous avatar fallback.' },
    ],
  },
];

const METRICS = [
  { label: 'Core components', value: '62' },
  { label: 'Median bundle', value: '14 kB' },
  { label: 'Release uptime', value: '99.98%' },
];

const HeroSectionFour = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const release = RELEASES[selectedIndex];

  const handleCopy = () => {
    const summaryText = `${release.version} (${release.date}): ${release.summary}`;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(summaryText).catch(() => undefined);
    }
    setCopiedSummary(true);
    window.setTimeout(() => setCopiedSummary(false), 1800);
  };

  return (
    <section className="relative overflow-hidden bg-background text-foreground">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
        {/* Left Editorial Column */}
        <div className="min-w-0 lg:col-span-7">
          <div className="mb-5 flex flex-wrap items-center gap-2">
            <Tag variant="primary" size="sm">
              <TagText>Documentation</TagText>
            </Tag>
            <span className="text-xs text-muted-foreground">Updated weekly by the core team</span>
          </div>

          <Heading
            as="h1"
            className="text-[2.2rem] font-bold leading-[1.07] tracking-[-0.04em] text-foreground sm:text-[2.95rem] lg:text-[3.35rem]"
          >
            Architecture notes written for teams who ship carefully
          </Heading>

          <Paragraph className="mt-5 max-w-xl text-md leading-relaxed text-muted-foreground sm:text-lg">
            Every primitive ships with annotated guidelines, predictable keyboard behavior, and changelog summaries your
            engineers can audit in seconds before upgrading.
          </Paragraph>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button type="button" variant="primary" size="lg" rounded className="max-sm:w-full px-6">
              Read the handbook
              <ArrowRight className="ml-2 size-4" aria-hidden="true" />
            </Button>
            <Button type="button" variant="outline" size="lg" rounded className="max-sm:w-full px-6">
              <BookOpen className="mr-2 size-4" aria-hidden="true" />
              API reference
            </Button>
          </div>

          <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-border/80 pt-6">
            {METRICS.map((metric) => (
              <div key={metric.label} className="min-w-0">
                <dt className="truncate text-2xs font-medium text-muted-foreground">{metric.label}</dt>
                <dd className="mt-1 text-xl font-bold tabular-nums tracking-[-0.03em] text-foreground sm:text-2xl">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right Interactive Release Summary Card */}
        <div className="min-w-0 lg:col-span-5">
          <Card className="overflow-hidden border-border/90 bg-card shadow-lg">
            <CardHeader className="border-b border-border/75 bg-muted/35 pb-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <CardTitle className="text-md font-semibold tracking-[-0.015em]">Release Summary</CardTitle>
                  <CardDescription className="mt-0.5 text-xs">
                    {release.version} · Published {release.date}
                  </CardDescription>
                </div>
                <div className="inline-flex rounded-lg border border-border bg-background/80 p-0.5" role="tablist" aria-label="Select release version">
                  {RELEASES.map((item, idx) => (
                    <button
                      key={item.version}
                      type="button"
                      role="tab"
                      aria-selected={selectedIndex === idx}
                      onClick={() => setSelectedIndex(idx)}
                      className={`rounded-md px-2.5 py-1 text-2xs font-semibold transition-colors ${
                        selectedIndex === idx
                          ? 'bg-card text-foreground shadow-sm'
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {item.version}
                    </button>
                  ))}
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4 pt-5">
              <p className="text-sm leading-relaxed text-foreground">{release.summary}</p>

              <ul className="space-y-2.5">
                {release.items.map((item) => (
                  <li
                    key={item.text}
                    className="flex items-start gap-2.5 rounded-xl border border-border/70 bg-muted/30 p-2.5"
                  >
                    <Badge variant={item.variant} size="sm" pill className="mt-0.5 shrink-0">
                      {item.type}
                    </Badge>
                    <span className="text-xs leading-relaxed text-foreground">{item.text}</span>
                  </li>
                ))}
              </ul>
            </CardContent>

            <CardFooter className="flex flex-wrap items-center justify-between gap-3 border-t border-border/75 bg-muted/25 py-3.5">
              <div className="flex items-center gap-2.5">
                <div className="flex -space-x-2">
                  {release.authors.map((initials) => (
                    <Avatar key={initials} size="sm" shape="circle" className="ring-2 ring-card">
                      <AvatarFallback className="text-3xs font-semibold">{initials}</AvatarFallback>
                    </Avatar>
                  ))}
                </div>
                <span className="text-2xs text-muted-foreground">Verified release</span>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
              >
                {copiedSummary ? (
                  <>
                    <CheckCircle2 className="size-3.5 text-success" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="size-3.5 text-muted-foreground" aria-hidden="true" />
                    Copy note
                  </>
                )}
              </button>
            </CardFooter>
          </Card>
          {copiedSummary && (
            <p role="status" className="sr-only">
              Copied release summary
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default HeroSectionFour;
