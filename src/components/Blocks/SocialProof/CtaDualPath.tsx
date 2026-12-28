import { useState } from 'react';
import { ArrowRight, Building2, Check, Terminal } from 'lucide-react';
import { Badge, Button } from 'kalki-ui';

const DEV_PERKS = [
  'Copy-ready TypeScript components',
  'Zero-config light & dark theming',
  'MIT license for personal tooling',
];

const TEAM_PERKS = [
  'Dedicated SLA & security review',
  'Multi-brand design token governance',
  'Shared Figma & onboarding workshops',
];

export default function CtaDualPath() {
  const [chosen, setChosen] = useState<'dev' | 'team' | null>(null);

  return (
    <section className="w-full bg-background px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <Badge variant="outline" size="sm" pill>
            Choose your path
          </Badge>
          <h2 className="mt-3 text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl">
            Built equally well for solo hackers and global orgs
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {/* Developers Path */}
          <article className="flex flex-col justify-between rounded-2xl border border-border bg-card p-7 shadow-sm sm:p-9">
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-muted/60 text-foreground">
                  <Terminal className="h-5 w-5" aria-hidden="true" />
                </div>
                <Badge variant="outline" size="sm" pill>
                  For developers
                </Badge>
              </div>

              <h3 className="mt-5 text-xl font-bold tracking-tight text-foreground">
                Start shipping in under two minutes
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Install the package, paste clean React blocks, and ship responsive interfaces without wrestling with
                monolithic runtime dependencies.
              </p>

              <div className="mt-5 rounded-lg border border-border/80 bg-muted/50 px-3.5 py-2.5 font-mono text-xs text-foreground">
                npm install kalki-ui lucide-react
              </div>

              <ul className="mt-5 space-y-2.5">
                {DEV_PERKS.map((perk) => (
                  <li key={perk} className="flex items-center gap-2.5 text-xs text-foreground">
                    <Check className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                    <span>{perk}</span>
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
                onClick={() => setChosen('dev')}
              >
                {chosen === 'dev' ? 'Opening quickstart docs' : 'Explore developer docs'}
                {chosen !== 'dev' && <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />}
              </Button>
            </div>
          </article>

          {/* Teams / Enterprise Path */}
          <article className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 p-7 text-zinc-50 shadow-xl sm:p-9">
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full opacity-25 blur-3xl"
              style={{ background: 'radial-gradient(circle, #60a5fa 0%, transparent 70%)' }}
              aria-hidden="true"
            />

            <div className="relative">
              <div className="flex items-center justify-between gap-2">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-700 bg-zinc-900 text-sky-400">
                  <Building2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="rounded-full border border-zinc-700 bg-zinc-900 px-2.5 py-0.5 text-[11px] font-medium text-zinc-200">
                  For product teams
                </span>
              </div>

              <h3 className="mt-5 text-xl font-bold tracking-tight text-white">
                Unify every squad under one system
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Equip engineering, design, and security teams with a shared component catalog, migration advisory, and
                predictable enterprise support.
              </p>

              <div className="mt-5 rounded-lg border border-zinc-800 bg-zinc-900/90 px-3.5 py-2.5 text-xs text-zinc-200">
                SOC 2 Type II · Custom invoicing · 1-hr Slack SLA
              </div>

              <ul className="mt-5 space-y-2.5">
                {TEAM_PERKS.map((perk) => (
                  <li key={perk} className="flex items-center gap-2.5 text-xs text-zinc-200">
                    <Check className="h-3.5 w-3.5 shrink-0 text-sky-400" aria-hidden="true" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative mt-8">
              <button
                type="button"
                onClick={() => setChosen('team')}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-zinc-50 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
              >
                {chosen === 'team' ? 'Team inquiry noted' : 'Talk to solutions team'}
                {chosen !== 'team' && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
              </button>
            </div>
          </article>
        </div>

        {chosen && (
          <p role="status" className="mt-4 text-center text-xs font-medium text-muted-foreground">
            {chosen === 'dev'
              ? 'Developer quickstart selected — grab the install snippet above.'
              : 'Enterprise solutions selected — we will follow up within 2 business hours.'}
          </p>
        )}
      </div>
    </section>
  );
}
