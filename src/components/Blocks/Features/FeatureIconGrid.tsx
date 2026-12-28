import {
  Badge,
  SectionHeader,
  SectionHeaderSubTitle,
  SectionHeaderTitle,
} from 'kalki-ui';
import {
  Activity,
  Blocks,
  Globe,
  Layers,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import type { ComponentType } from 'react';

interface Capability {
  title: string;
  description: string;
  metric: string;
  icon: ComponentType<{ className?: string }>;
  tone: string;
}

const CAPABILITIES: Capability[] = [
  {
    title: 'Sub-millisecond styling',
    description:
      'Composable utility classes resolve cleanly at build time with zero runtime style injection or layout thrashing.',
    metric: '0 kB runtime CSS',
    icon: Zap,
    tone: 'bg-blue-500/10 text-blue-600 ring-blue-500/20 dark:bg-blue-500/15 dark:text-blue-400 dark:ring-blue-400/20',
  },
  {
    title: 'Adaptive dark surfaces',
    description:
      'Semantic color tokens keep borders, muted labels, and interactive states legible across light, dark, and high-contrast modes.',
    metric: 'WCAG 2.2 AA',
    icon: Layers,
    tone: 'bg-violet-500/10 text-violet-600 ring-violet-500/20 dark:bg-violet-500/15 dark:text-violet-400 dark:ring-violet-400/20',
  },
  {
    title: 'Global edge delivery',
    description:
      'Deploy static bundles and streaming routes to regional nodes automatically with built-in stale-while-revalidate caching.',
    metric: 'Sub-40ms p95',
    icon: Globe,
    tone: 'bg-sky-500/10 text-sky-600 ring-sky-500/20 dark:bg-sky-500/15 dark:text-sky-400 dark:ring-sky-400/20',
  },
  {
    title: 'Enterprise safeguards',
    description:
      'Enforce strict role policies, SSO sessions, and encrypted secret storage out of the box without bolted-on proxies.',
    metric: 'SOC 2 Type II',
    icon: ShieldCheck,
    tone: 'bg-emerald-500/10 text-emerald-600 ring-emerald-500/20 dark:bg-emerald-500/15 dark:text-emerald-400 dark:ring-emerald-400/20',
  },
  {
    title: 'Live observability',
    description:
      'Trace render timings, webhook retries, and error budgets inside a unified timeline that maps directly to releases.',
    metric: '99.99% uptime',
    icon: Activity,
    tone: 'bg-amber-500/10 text-amber-600 ring-amber-500/20 dark:bg-amber-500/15 dark:text-amber-400 dark:ring-amber-400/20',
  },
  {
    title: 'Modular primitives',
    description:
      'Ship only the components your product uses. Every export stays tree-shakeable with strict TypeScript definitions.',
    metric: '100% typed',
    icon: Blocks,
    tone: 'bg-rose-500/10 text-rose-600 ring-rose-500/20 dark:bg-rose-500/15 dark:text-rose-400 dark:ring-rose-400/20',
  },
];

const FeatureIconGrid = () => {
  return (
    <section
      aria-labelledby="feature-icon-grid-heading"
      className="w-full bg-background py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
          <Badge variant="primary" pill size="sm" className="mb-3">
            Core Platform
          </Badge>
          <SectionHeader variant="transparent" size="lg" align="center" className="p-0 sm:p-0">
            <SectionHeaderTitle
              id="feature-icon-grid-heading"
              className="text-balance text-2xl font-bold tracking-[-0.03em] sm:text-3xl lg:text-4xl"
            >
              Everything teams rely on to ship calmly
            </SectionHeaderTitle>
            <SectionHeaderSubTitle className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-md">
              Six foundational building blocks engineered for speed, accessibility, and predictable maintenance as your interface scales.
            </SectionHeaderSubTitle>
          </SectionHeader>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {CAPABILITIES.map(({ title, description, metric, icon: Icon, tone }) => (
            <article
              key={title}
              className="group flex h-full min-w-0 flex-col rounded-2xl border border-border/80 bg-card p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-border hover:shadow-md"
            >
              <div
                className={`mb-5 inline-flex h-11 w-11 items-center justify-center rounded-[12px] ring-1 ring-inset ${tone}`}
                aria-hidden="true"
              >
                <Icon className="h-5 w-5" />
              </div>

              <h3 className="text-md font-semibold tracking-[-0.015em] text-foreground">
                {title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {description}
              </p>

              <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-3.5 text-xs">
                <span className="font-mono font-medium tabular-nums text-foreground">
                  {metric}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureIconGrid;
