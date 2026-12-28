import { useState } from 'react';
import { Badge, Button } from 'kalki-ui';
import {
  ArrowRight,
  CheckCircle2,
  GitBranch,
  Rocket,
  SlidersHorizontal,
} from 'lucide-react';

interface FlagRule {
  id: string;
  env: string;
  rollout: number;
  enabled: boolean;
}

const INITIAL_FLAGS: FlagRule[] = [
  { id: 'staging', env: 'Staging Cluster', rollout: 100, enabled: true },
  { id: 'canary', env: 'Canary Region (EU)', rollout: 25, enabled: true },
  { id: 'prod', env: 'Global Production', rollout: 10, enabled: false },
];

const FeatureZigZagTour = () => {
  const [promoted, setPromoted] = useState(false);
  const [flags, setFlags] = useState<FlagRule[]>(INITIAL_FLAGS);

  const toggleFlag = (id: string) => {
    setFlags((prev) =>
      prev.map((flag) => (flag.id === id ? { ...flag, enabled: !flag.enabled } : flag))
    );
  };

  return (
    <section
      aria-labelledby="zigzag-tour-heading"
      className="w-full bg-background py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-6xl space-y-16 px-4 sm:px-6 lg:space-y-24 lg:px-8">
        <div className="sr-only">
          <h2 id="zigzag-tour-heading">Product workflow tour</h2>
        </div>

        {/* Row 1 */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="min-w-0 lg:col-span-5">
            <Badge variant="primary" pill size="sm" className="mb-3">
              <GitBranch className="mr-1 h-3 w-3" aria-hidden="true" />
              Branch Previews
            </Badge>
            <h3 className="text-balance text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl">
              Review every pull request in a live environment
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-md">
              Every commit spins up an isolated preview URL wired to seeded data, visual diffs, and automated accessibility assertions before merge.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-foreground">
              {[
                'Zero manual staging queue collisions across squads',
                'Instant side-by-side check status with bundle deltas',
                'One-click promotion to production with instant rollback',
              ].map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-success"
                    aria-hidden="true"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button size="md" variant="primary" onClick={() => setPromoted((prev) => !prev)}>
                {promoted ? 'Revert preview' : 'Promote preview'}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              {promoted && (
                <span className="text-xs font-medium text-success" role="status">
                  Promoted to production edge
                </span>
              )}
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-border/80 bg-card shadow-sm">
              <div className="flex items-center justify-between border-b border-border/75 bg-muted/40 px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" aria-hidden="true" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" aria-hidden="true" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  <span className="ml-2 truncate font-mono text-xs text-muted-foreground">
                    feat/token-contrast-polish · #482
                  </span>
                </div>
                <Badge variant={promoted ? 'success' : 'info'} size="sm" pill>
                  {promoted ? 'Production' : 'Preview ready'}
                </Badge>
              </div>

              <div className="space-y-4 p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border/70 bg-muted/35 px-3.5 py-2.5">
                  <code className="truncate font-mono text-xs text-foreground">
                    preview-482.workspace.app
                  </code>
                  <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                    Built in 28.4s
                  </span>
                </div>

                <div className="space-y-2.5">
                  {[
                    { name: 'TypeScript strict check', duration: '4.1s', meta: '0 errors' },
                    { name: 'Accessibility audit', duration: '6.8s', meta: 'AA pass' },
                    { name: 'Bundle budget diff', duration: '1.9s', meta: '-1.4 kB' },
                    { name: 'Edge deploy verification', duration: '15.6s', meta: '3/3 regions' },
                  ].map((check) => (
                    <div
                      key={check.name}
                      className="flex items-center justify-between gap-3 rounded-xl border border-border/65 bg-background/60 px-3.5 py-2.5 text-xs"
                    >
                      <span className="flex min-w-0 items-center gap-2 font-medium text-foreground">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                        <span className="truncate">{check.name}</span>
                      </span>
                      <span className="flex shrink-0 items-center gap-3 font-mono tabular-nums text-muted-foreground">
                        <span className="text-foreground">{check.meta}</span>
                        <span>{check.duration}</span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Row 2 (reversed on desktop) */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="min-w-0 lg:order-2 lg:col-span-5">
            <Badge variant="outline" pill size="sm" className="mb-3">
              <SlidersHorizontal className="mr-1 h-3 w-3 text-primary" aria-hidden="true" />
              Progressive Rollouts
            </Badge>
            <h3 className="text-balance text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl">
              Decouple every code deploy from customer release
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-md">
              Ship dark behind granular environment flags, verify real user metrics across canary traffic, and flip switches globally in milliseconds.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-foreground">
              {[
                'Percentage-based traffic targeting with deterministic hashing',
                'Separate controls for staging, regional canary, and production',
                'Audit-ready change trail tied to every operator action',
              ].map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <Button
                size="md"
                variant="outline"
                onClick={() =>
                  setFlags((prev) => prev.map((flag) => ({ ...flag, enabled: true })))
                }
              >
                <Rocket className="h-4 w-4" aria-hidden="true" />
                Enable all environments
              </Button>
            </div>
          </div>

          <div className="min-w-0 lg:order-1 lg:col-span-7">
            <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm sm:p-6">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-border/75 pb-4">
                <div>
                  <p className="font-mono text-xs font-semibold text-foreground">
                    flag.adaptive-checkout-v2
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Toggle an environment below to simulate progressive traffic
                  </p>
                </div>
                <Badge variant="primary" pill size="sm">
                  {flags.filter((f) => f.enabled).length} of {flags.length} live
                </Badge>
              </div>

              <div className="space-y-3">
                {flags.map((flag) => (
                  <div
                    key={flag.id}
                    className="rounded-xl border border-border/70 bg-background/60 p-4 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-foreground">
                          {flag.env}
                        </p>
                        <p className="mt-0.5 text-xs tabular-nums text-muted-foreground">
                          {flag.enabled ? `Serving ${flag.rollout}% of traffic` : 'Paused · 0% traffic'}
                        </p>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={flag.enabled}
                        aria-label={`Toggle ${flag.env}`}
                        onClick={() => toggleFlag(flag.id)}
                        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border border-transparent transition-colors ${
                          flag.enabled ? 'bg-primary' : 'bg-muted'
                        }`}
                      >
                        <span
                          className={`inline-block h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
                            flag.enabled ? 'translate-x-5' : 'translate-x-0.5'
                          }`}
                        />
                      </button>
                    </div>
                    <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-primary transition-all duration-300"
                        style={{ width: flag.enabled ? `${flag.rollout}%` : '0%' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureZigZagTour;
