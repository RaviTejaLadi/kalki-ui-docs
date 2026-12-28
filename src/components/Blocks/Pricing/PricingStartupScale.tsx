import { useState } from 'react';
import { ArrowRight, Check, Rocket, ShieldCheck, Zap } from 'lucide-react';
import { Badge, Button } from 'kalki-ui';

const STARTUP_FEATURES = [
  'Up to 10 workspace collaborators',
  '250,000 monthly event ingestions',
  'Automatic preview deployments',
  'Shared Slack community support',
  'Standard 30-day log retention',
];

const SCALE_FEATURES = [
  'Unlimited seats, teams & environments',
  '10M+ events with autoscaling burst pool',
  'Multi-region failover & 99.99% SLA',
  'SAML SSO, SCIM & custom RBAC policies',
  'Dedicated solutions engineer & 1-hr SLA',
];

export default function PricingStartupScale() {
  const [selected, setSelected] = useState<'startup' | 'scale' | null>(null);

  return (
    <div className="mx-auto w-full max-w-5xl">
      <div className="mb-8 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <Badge variant="outline" size="sm" pill>
            Dual-tier focus
          </Badge>
          <h2 className="mt-2.5 text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl">
            Two paths. Zero clutter.
          </h2>
        </div>
        <p className="max-w-sm text-xs leading-relaxed text-muted-foreground sm:text-right">
          Launch lean with transparent flat pricing, then transition directly to enterprise guarantees when traffic
          accelerates.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {/* Light Startup Card */}
        <article className="flex flex-col justify-between rounded-2xl border border-border bg-card p-7 shadow-sm transition-shadow hover:shadow-md sm:p-8">
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-muted/60 text-foreground">
                <Rocket className="h-5 w-5" aria-hidden="true" />
              </div>
              <Badge variant="outline" size="sm" pill>
                Self-serve
              </Badge>
            </div>

            <h3 className="mt-5 text-xl font-bold tracking-tight text-foreground">Startup</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              Everything an ambitious seed or Series A team needs to ship fast without operational overhead.
            </p>

            <div className="mt-6 flex items-baseline gap-1.5 border-y border-border/80 py-5">
              <span className="text-4xl font-bold tracking-[-0.04em] tabular-nums text-foreground">$49</span>
              <span className="text-xs font-medium text-muted-foreground">/ month flat</span>
            </div>

            <ul className="mt-6 space-y-3">
              {STARTUP_FEATURES.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-xs text-foreground">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-muted text-foreground">
                    <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <Button
              type="button"
              variant="outline"
              size="lg"
              block
              onClick={() => setSelected('startup')}
            >
              {selected === 'startup' ? 'Startup selected' : 'Start 14-day free trial'}
              {selected !== 'startup' && <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />}
            </Button>
            <p className="mt-2.5 text-center text-[11px] text-muted-foreground">No credit card needed to begin</p>
          </div>
        </article>

        {/* Intentional Dark Scale Card */}
        <article className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 p-7 text-zinc-50 shadow-xl sm:p-8">
          <div
            className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full opacity-25 blur-3xl"
            style={{ background: 'radial-gradient(circle, #38bdf8 0%, transparent 70%)' }}
            aria-hidden="true"
          />

          <div className="relative">
            <div className="flex items-center justify-between gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-700 bg-zinc-900 text-sky-400">
                <Zap className="h-5 w-5" aria-hidden="true" />
              </div>
              <span className="inline-flex items-center gap-1 rounded-full border border-sky-400/30 bg-sky-400/10 px-2.5 py-0.5 text-[11px] font-medium text-sky-300">
                <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                Recommended at scale
              </span>
            </div>

            <h3 className="mt-5 text-xl font-bold tracking-tight text-zinc-50">Scale</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
              High-availability infrastructure, private networking, and enterprise governance bundled cleanly.
            </p>

            <div className="mt-6 flex items-baseline gap-1.5 border-y border-zinc-800 py-5">
              <span className="text-4xl font-bold tracking-[-0.04em] tabular-nums text-white">$249</span>
              <span className="text-xs font-medium text-zinc-400">/ month · billed annually</span>
            </div>

            <ul className="mt-6 space-y-3">
              {SCALE_FEATURES.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-xs text-zinc-200">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-sky-400/15 text-sky-300">
                    <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mt-8">
            <button
              type="button"
              onClick={() => setSelected('scale')}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-zinc-50 px-4 py-2.5 text-sm font-semibold text-zinc-950 shadow-sm transition-colors hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
            >
              {selected === 'scale' ? 'Scale plan selected' : 'Deploy on Scale'}
              {selected !== 'scale' && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
            </button>
            <p className="mt-2.5 text-center text-[11px] text-zinc-400">
              Includes guided onboarding &amp; SOC 2 packet
            </p>
          </div>
        </article>
      </div>

      {selected && (
        <p role="status" className="mt-4 text-center text-xs font-medium text-muted-foreground">
          You chose <strong className="capitalize text-foreground">{selected}</strong>. Switch anytime without losing
          data.
        </p>
      )}
    </div>
  );
}
