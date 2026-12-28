import { useState } from 'react';
import { ArrowUpRight, Check, Terminal } from 'lucide-react';
import { Button } from 'kalki-ui';

const PLANS = [
  {
    id: 'personal',
    name: 'Personal',
    subtitle: 'Indie apps, open-source tooling, and solo workflows.',
    price: '$0',
    cadence: 'free forever',
    buttonLabel: 'Download CLI',
    items: [
      'Local-first SQLite & sync engine',
      'Unlimited personal repositories',
      'Keyboard-first macOS & Linux app',
      'MIT-licensed plugin runtime',
    ],
  },
  {
    id: 'supporter',
    name: 'Pro License',
    subtitle: 'Commercial teams, cloud backup, and priority fixes.',
    price: '$12',
    cadence: 'per month · cancel anytime',
    buttonLabel: 'Start Pro License',
    items: [
      'End-to-end encrypted cloud sync',
      'Cross-device workspace history (1 yr)',
      'Custom themes & headless API tokens',
      'Direct email line to the maintainer',
    ],
  },
];

export default function PricingIndieMinimal() {
  const [picked, setPicked] = useState<string | null>(null);

  return (
    <div className="mx-auto w-full max-w-4xl rounded-2xl border border-border bg-card p-6 sm:p-10">
      <div className="flex flex-col gap-3 border-b border-border pb-7 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-widest text-muted-foreground">
            <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
            Pricing
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-3xl">
            Simple, honest software pricing.
          </h2>
        </div>
        <p className="max-w-xs text-xs leading-relaxed text-muted-foreground">
          Built by a small independent team. No dark patterns, no surprise seat multipliers, no sales funnels.
        </p>
      </div>

      <div className="grid divide-y divide-border md:grid-cols-2 md:divide-x md:divide-y-0">
        {PLANS.map((plan, index) => {
          const isPro = plan.id === 'supporter';
          const isPicked = picked === plan.id;

          return (
            <div
              key={plan.id}
              className={`flex flex-col justify-between py-7 md:py-8 ${
                index === 0 ? 'md:pr-9' : 'md:pl-9'
              }`}
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-[1rem] leading-6 font-semibold tracking-tight text-foreground">{plan.name}</h3>
                  {isPro && (
                    <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-primary">
                      Supports OSS
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{plan.subtitle}</p>

                <div className="mt-6 flex items-baseline gap-2">
                  <span className="text-4xl font-semibold tracking-[-0.04em] tabular-nums text-foreground">
                    {plan.price}
                  </span>
                  <span className="text-xs text-muted-foreground">{plan.cadence}</span>
                </div>

                <ul className="mt-7 space-y-2.5 border-t border-border/70 pt-6">
                  {plan.items.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-xs text-foreground">
                      <Check className="h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <Button
                  type="button"
                  variant={isPro ? 'primary' : 'outline'}
                  size="md"
                  block
                  onClick={() => setPicked(plan.id)}
                >
                  {isPicked ? `Selected ${plan.name}` : plan.buttonLabel}
                  {!isPicked && <ArrowUpRight className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />}
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-5 text-[11px] text-muted-foreground">
        <span>Students &amp; non-profits qualify for 50% off Pro.</span>
        <span className="font-mono tabular-nums" role="status">
          {picked ? `Selection: ${picked}` : 'v2.4 · macOS / Linux / Windows'}
        </span>
      </div>
    </div>
  );
}
