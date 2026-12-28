import { Badge } from 'kalki-ui';
import { ArrowRight, CheckCircle2, Clock, XCircle, Zap } from 'lucide-react';

const BEFORE_STEPS = [
  { label: 'Manually export staging env variables', time: '35m' },
  { label: 'Copy design specs between chat threads', time: '1h 10m' },
  { label: 'Run regression checklist in spreadsheets', time: '1h 45m' },
  { label: 'Wait for shared QA server window', time: '45m' },
  { label: 'Patch rollbacks via SSH during incidents', time: '20m' },
];

const AFTER_STEPS = [
  { label: 'Encrypted environment sync per branch', time: 'Instant' },
  { label: 'Inline preview annotations tied to commits', time: '45s' },
  { label: 'Automated a11y & bundle budget assertions', time: '1m 20s' },
  { label: 'Isolated preview URL created on every push', time: '28s' },
  { label: 'One-click atomic rollback with full trace', time: '7s' },
];

const IMPACT_BARS = [
  { metric: 'Release prep time', before: 94, after: 8, summary: '-91% effort' },
  { metric: 'Review handoff latency', before: 82, after: 14, summary: '5.8x faster' },
  { metric: 'Rollback recovery window', before: 78, after: 6, summary: 'Under 10 sec' },
];

const FeatureBeforeAfter = () => {
  return (
    <section
      aria-labelledby="before-after-heading"
      className="w-full bg-background py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <Badge variant="outline" pill size="sm" className="mb-3">
            Workflow Comparison
          </Badge>
          <h2
            id="before-after-heading"
            className="text-balance text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl lg:text-4xl"
          >
            From brittle handoffs to effortless flow
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-md">
            See how replacing fragmented legacy steps with an automated pipeline reclaims over 11 hours per weekly release cycle.
          </p>
        </div>

        <div className="relative grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
          {/* Before column */}
          <article className="flex min-w-0 flex-col justify-between rounded-2xl border border-border/85 bg-muted/35 p-6">
            <div>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-border/75 pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-danger" aria-hidden="true" />
                  <h3 className="text-md font-semibold text-foreground">
                    Before · Legacy manual flow
                  </h3>
                </div>
                <Badge variant="danger" size="sm" pill>
                  High friction
                </Badge>
              </div>

              <ul className="space-y-3">
                {BEFORE_STEPS.map((step) => (
                  <li
                    key={step.label}
                    className="flex items-center justify-between gap-3 rounded-xl border border-border/70 bg-card/70 px-4 py-3 text-sm"
                  >
                    <span className="flex min-w-0 items-center gap-2.5 text-muted-foreground">
                      <XCircle className="h-4 w-4 shrink-0 text-danger" aria-hidden="true" />
                      <span className="truncate">{step.label}</span>
                    </span>
                    <span className="shrink-0 font-mono text-xs tabular-nums text-muted-foreground">
                      {step.time}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex items-center justify-between rounded-xl border border-border/70 bg-card/60 px-4 py-3 text-xs">
              <span className="flex items-center gap-1.5 font-medium text-muted-foreground">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                Total time per release
              </span>
              <span className="font-mono text-sm font-bold tabular-nums text-danger">
                4h 35m
              </span>
            </div>
          </article>

          {/* Center VS marker (desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card font-mono text-[11px] font-bold text-muted-foreground shadow-sm lg:flex"
          >
            <ArrowRight className="h-4 w-4 text-primary" />
          </div>

          {/* After column */}
          <article className="flex min-w-0 flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm ring-1 ring-inset ring-blue-500/15 dark:ring-blue-400/20">
            <div>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-border/75 pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-success" aria-hidden="true" />
                  <h3 className="text-md font-semibold text-foreground">
                    After · Automated workspace
                  </h3>
                </div>
                <Badge variant="success" size="sm" pill>
                  <Zap className="mr-1 h-3 w-3" aria-hidden="true" />
                  98% faster
                </Badge>
              </div>

              <ul className="space-y-3">
                {AFTER_STEPS.map((step) => (
                  <li
                    key={step.label}
                    className="flex items-center justify-between gap-3 rounded-xl border border-border/75 bg-background/70 px-4 py-3 text-sm"
                  >
                    <span className="flex min-w-0 items-center gap-2.5 text-foreground">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                      <span className="truncate font-medium">{step.label}</span>
                    </span>
                    <span className="shrink-0 font-mono text-xs font-semibold tabular-nums text-success">
                      {step.time}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex items-center justify-between rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-4 py-3 text-xs">
              <span className="flex items-center gap-1.5 font-medium text-emerald-800 dark:text-emerald-300">
                <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                Total time per release
              </span>
              <span className="font-mono text-sm font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
                2m 40s
              </span>
            </div>
          </article>
        </div>

        {/* Summary metric comparison bars */}
        <div className="mt-6 grid grid-cols-1 gap-4 rounded-2xl border border-border/80 bg-card p-5 md:grid-cols-3">
          {IMPACT_BARS.map((item) => (
            <div key={item.metric} className="space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-medium text-foreground">{item.metric}</span>
                <span className="font-mono font-semibold text-primary">{item.summary}</span>
              </div>
              <div className="space-y-1.5">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-rose-500/70"
                    style={{ width: `${item.before}%` }}
                  />
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-emerald-500"
                    style={{ width: `${item.after}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureBeforeAfter;
