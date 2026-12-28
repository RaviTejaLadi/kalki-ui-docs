import { Badge, Button, Tag, TagText } from 'kalki-ui';
import { ArrowUpRight } from 'lucide-react';

const PILLARS = [
  {
    number: '01',
    title: 'Deterministic token layer',
    body: 'Every surface, border, and state reads from semantic CSS variables so themes remain balanced whether switched manually or driven by OS preference.',
    tags: ['Light & dark', 'CSS vars'],
    variant: 'primary' as const,
  },
  {
    number: '02',
    title: 'Accessible by construction',
    body: 'Native semantics, keyboard roving focus, high-contrast focus rings, and reduced-motion safeguards ship built into each primitive instead of retrofit passes.',
    tags: ['WCAG 2.2 AA', 'ARIA ready'],
    variant: 'success' as const,
  },
  {
    number: '03',
    title: 'Composable slot anatomy',
    body: 'Compound exports separate layout structure from visual styling, letting product teams swap icons, actions, and metadata cleanly without prop sprawl.',
    tags: ['Headless API', 'Zero hacks'],
    variant: 'info' as const,
  },
  {
    number: '04',
    title: 'Framework-agnostic output',
    body: 'Minimal React 18+ primitives avoid vendor router lock-in, working reliably inside Vite, Next.js App Router, Remix, and Astro islands alike.',
    tags: ['SSR safe', 'ESM first'],
    variant: 'warning' as const,
  },
  {
    number: '05',
    title: 'Predictable upgrade cadence',
    body: 'Semantic versioning paired with strict TypeScript contracts and visual regression diffs ensures large teams upgrade calmly in minutes.',
    tags: ['Typed props', 'Semver'],
    variant: 'secondary' as const,
  },
];

const FeatureNumberedPillars = () => {
  return (
    <section
      aria-labelledby="numbered-pillars-heading"
      className="w-full bg-background py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Anchored Intro Column */}
          <div className="min-w-0 lg:sticky lg:top-8 lg:col-span-5 lg:self-start">
            <Badge variant="outline" pill size="sm" className="mb-3">
              Architecture Pillars
            </Badge>
            <h2
              id="numbered-pillars-heading"
              className="text-balance text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl lg:text-4xl"
            >
              Five principles that keep interfaces durable
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-md">
              Instead of chasing ephemeral visual trends, our architecture invests in predictable contracts that scale cleanly from a prototype to hundreds of screens.
            </p>

            <div className="mt-7 grid grid-cols-3 gap-3 border-y border-border/80 py-5">
              <div>
                <p className="font-mono text-lg font-bold tabular-nums text-foreground">99.99%</p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">Edge SLA</p>
              </div>
              <div>
                <p className="font-mono text-lg font-bold tabular-nums text-foreground">18ms</p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">Cold start</p>
              </div>
              <div>
                <p className="font-mono text-lg font-bold tabular-nums text-foreground">0</p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">Lock-in</p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <Button variant="primary" size="md">
                Read architecture guide
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button variant="outline" size="md">
                Inspect specs
              </Button>
            </div>
          </div>

          {/* Numbered Pillar List */}
          <div className="min-w-0 lg:col-span-7">
            <ol className="divide-y divide-border/80 border-t border-border/80 lg:border-t-0">
              {PILLARS.map((pillar) => (
                <li
                  key={pillar.number}
                  className="group flex flex-col gap-4 py-6 first:lg:pt-0 sm:flex-row sm:items-start sm:gap-6 sm:py-7"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border/80 bg-card font-mono text-sm font-bold tabular-nums text-primary shadow-sm transition-colors group-hover:border-primary">
                    {pillar.number}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg font-semibold tracking-[-0.02em] text-foreground">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {pillar.body}
                    </p>
                    <div className="mt-3.5 flex flex-wrap gap-2">
                      {pillar.tags.map((tag) => (
                        <Tag key={tag} variant={pillar.variant} size="xs">
                          <TagText>{tag}</TagText>
                        </Tag>
                      ))}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureNumberedPillars;
