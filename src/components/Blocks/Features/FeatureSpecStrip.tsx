import { Badge } from 'kalki-ui';
import { Check, Cpu, Gauge, Package, Shield, Sparkles } from 'lucide-react';
import type { ComponentType } from 'react';

interface SpecItem {
  value: string;
  label: string;
  detail: string;
  icon: ComponentType<{ className?: string }>;
}

const SPECS: SpecItem[] = [
  {
    value: '4.2 kB',
    label: 'Gzipped core',
    detail: 'Tree-shakeable ESM',
    icon: Package,
  },
  {
    value: '18 ms',
    label: 'Global p95',
    detail: 'Edge cached routes',
    icon: Gauge,
  },
  {
    value: '100%',
    label: 'TypeScript',
    detail: 'Strict mode exports',
    icon: Cpu,
  },
  {
    value: '0',
    label: 'Runtime CSS',
    detail: 'Pure utility output',
    icon: Sparkles,
  },
  {
    value: 'WCAG 2.2',
    label: 'AA verified',
    detail: 'Contrast & keyboard',
    icon: Shield,
  },
];

const COMPAT_TARGETS = ['React 18+', 'Next.js', 'Vite', 'Astro', 'Remix'];

const GUARANTEES = [
  'Zero hydration mismatches',
  'SSR & RSC compatible',
  'RTL layout aware',
  'Honors prefers-reduced-motion',
];

const FeatureSpecStrip = () => {
  return (
    <section
      aria-labelledby="spec-strip-heading"
      className="w-full bg-background py-10 sm:py-14"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-border/85 bg-card shadow-sm">
          {/* Header row */}
          <div className="flex flex-col gap-3 border-b border-border/80 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <h2
                id="spec-strip-heading"
                className="text-sm font-semibold tracking-[-0.015em] text-foreground"
              >
                Technical performance specifications
              </h2>
              <Badge variant="success" pill size="sm">
                Benchmark v3.2
              </Badge>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {COMPAT_TARGETS.map((target) => (
                <span
                  key={target}
                  className="rounded-md border border-border/80 bg-muted/60 px-2 py-0.5 font-mono text-[11px] font-medium text-muted-foreground"
                >
                  {target}
                </span>
              ))}
            </div>
          </div>

          {/* Metrics band */}
          <dl className="grid grid-cols-2 divide-y divide-border/75 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-y-0">
            {SPECS.map(({ value, label, detail, icon: Icon }) => (
              <div
                key={label}
                className="flex flex-col gap-1 p-5 transition-colors hover:bg-muted/25 sm:p-6"
              >
                <div className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <dd className="font-mono text-2xl font-bold tracking-tight tabular-nums text-foreground">
                  {value}
                </dd>
                <dt className="text-xs font-semibold text-foreground">{label}</dt>
                <p className="text-[11px] text-muted-foreground">{detail}</p>
              </div>
            ))}
          </dl>

          {/* Footer guarantee row */}
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-border/80 bg-muted/35 px-5 py-3 text-xs text-muted-foreground sm:px-6">
            {GUARANTEES.map((item) => (
              <span key={item} className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureSpecStrip;
