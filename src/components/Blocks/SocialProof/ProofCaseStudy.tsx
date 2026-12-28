import { useState } from 'react';
import { ArrowRight, Check, Clock, ShieldCheck, TrendingUp, Users } from 'lucide-react';
import { Badge, Button, Card } from 'kalki-ui';

const KPIS = [
  { label: 'Release velocity', value: '3.4×', detail: 'Faster UI feature delivery', icon: TrendingUp },
  { label: 'Checkout latency', value: '−42%', detail: 'Median TTFB after rebuild', icon: Clock },
  { label: 'Accessibility score', value: '100', detail: 'Lighthouse & axe checks', icon: ShieldCheck },
  { label: 'Active contributors', value: '48', detail: 'Across 5 global hubs', icon: Users },
];

export default function ProofCaseStudy() {
  const [saved, setSaved] = useState(false);

  return (
    <section className="w-full bg-background px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <Card className="overflow-hidden border-border shadow-sm">
          <div className="grid lg:grid-cols-12">
            {/* Left narrative */}
            <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-6 lg:p-11">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="primary" size="sm" pill>
                    Case study
                  </Badge>
                  <Badge variant="outline" size="sm" pill>
                    FinOps &amp; Billing
                  </Badge>
                </div>

                <h2 className="mt-4 text-2xl font-bold leading-tight tracking-[-0.03em] text-foreground sm:text-3xl">
                  How Cobalt Ledger unified four legacy dashboards in six weeks
                </h2>

                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  Before consolidating, Cobalt&apos;s teams maintained three incompatible CSS toolkits and spent nearly a
                  third of every sprint resolving dark-mode regressions and broken mobile tables.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Adopting a single semantic token layer and composable React blocks let engineers ship their new
                  enterprise billing console ahead of schedule — with zero visual drift across platforms.
                </p>

                <blockquote className="mt-6 border-l-2 border-primary pl-4 text-xs italic leading-relaxed text-foreground">
                  &ldquo;Our product design review dropped from ninety minutes to fifteen because the defaults already
                  match the bar we want customers to experience.&rdquo;
                  <footer className="mt-1.5 not-italic font-semibold text-muted-foreground">
                    — Daniel Okafor, Director of Engineering at Cobalt Ledger
                  </footer>
                </blockquote>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button
                  type="button"
                  variant={saved ? 'success' : 'primary'}
                  size="md"
                  onClick={() => setSaved(true)}
                >
                  {saved ? (
                    <>
                      <Check className="mr-1.5 h-4 w-4" aria-hidden="true" />
                      Story bookmarked
                    </>
                  ) : (
                    <>
                      Read full case study
                      <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </Button>
                <span className="text-xs text-muted-foreground">6 min read · Includes architecture notes</span>
              </div>
            </div>

            {/* Right KPI tiles */}
            <div className="flex flex-col justify-center border-t border-border bg-muted/35 p-6 sm:p-9 lg:col-span-6 lg:border-l lg:border-t-0 lg:p-11">
              <p className="mb-4 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Measured 90 days post-launch
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                {KPIS.map(({ label, value, detail, icon: Icon }) => (
                  <div
                    key={label}
                    className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-muted-foreground">{label}</span>
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-muted text-primary">
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                    <p className="mt-4 text-3xl font-bold tracking-[-0.04em] tabular-nums text-foreground">{value}</p>
                    <p className="mt-1 text-[11px] text-muted-foreground">{detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
