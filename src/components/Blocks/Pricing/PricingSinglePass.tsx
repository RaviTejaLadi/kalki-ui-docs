import { useState } from 'react';
import { ArrowRight, Check, Infinity as InfinityIcon, Lock, RefreshCcw, ShieldCheck, Sparkles } from 'lucide-react';
import { Badge, Button, Card } from 'kalki-ui';

const LEFT_PERKS = [
  '100+ responsive React & TypeScript UI blocks',
  'Full Figma variables & auto-layout library',
  'Light & dark semantic token architecture',
  'Accessible keyboard navigation & ARIA patterns',
];

const RIGHT_PERKS = [
  'Unlimited commercial & client projects',
  'Lifetime access to every future release',
  'Private Discord channel & roadmap voting',
  'Zero recurring fees or seat renewals',
];

export default function PricingSinglePass() {
  const [licenseScope, setLicenseScope] = useState<'solo' | 'team'>('solo');
  const [purchased, setPurchased] = useState(false);

  const isTeam = licenseScope === 'team';
  const price = isTeam ? 349 : 149;
  const originalPrice = isTeam ? 599 : 249;

  return (
    <div className="mx-auto w-full max-w-5xl">
      <Card className="overflow-hidden border-border shadow-md">
        <div className="grid lg:grid-cols-12">
          {/* Left editorial details */}
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="primary" pill size="sm">
                  <InfinityIcon className="mr-1 h-3 w-3" aria-hidden="true" />
                  One-time payment
                </Badge>
                <Badge variant="success" pill size="sm">
                  Early release pricing
                </Badge>
              </div>

              <h2 className="mt-4 text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl">
                All-Access Lifetime Pass
              </h2>
              <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-muted-foreground">
                Pay once and own the complete design system forever. Ship unlimited SaaS dashboards, marketing sites,
                and internal tools without watching monthly seat meters creep up.
              </p>

              <div className="mt-6 flex items-center gap-2">
                <span className="text-xs font-medium text-muted-foreground">License scope:</span>
                <div className="inline-flex rounded-lg border border-border bg-muted/60 p-0.5">
                  <button
                    type="button"
                    aria-pressed={!isTeam}
                    onClick={() => {
                      setLicenseScope('solo');
                      setPurchased(false);
                    }}
                    className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                      !isTeam ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    Solo (1 dev)
                  </button>
                  <button
                    type="button"
                    aria-pressed={isTeam}
                    onClick={() => {
                      setLicenseScope('team');
                      setPurchased(false);
                    }}
                    className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                      isTeam ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    Team (up to 10)
                  </button>
                </div>
              </div>

              <div className="mt-7 border-t border-border/80 pt-6">
                <p className="mb-3.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Everything included forever
                </p>
                <div className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
                  <ul className="space-y-3">
                    {LEFT_PERKS.map((perk) => (
                      <li key={perk} className="flex items-start gap-2.5 text-xs text-foreground">
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-400">
                          <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
                        </span>
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                  <ul className="space-y-3">
                    {RIGHT_PERKS.map((perk) => (
                      <li key={perk} className="flex items-start gap-2.5 text-xs text-foreground">
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-400">
                          <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
                        </span>
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-3 rounded-xl border border-border/80 bg-muted/45 p-3.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-700 dark:text-emerald-400">
                <RefreshCcw className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-foreground">30-day no-questions money-back guarantee</p>
                <p className="text-[11px] text-muted-foreground">
                  If the kit does not accelerate your next launch, send a single email for a full refund.
                </p>
              </div>
            </div>
          </div>

          {/* Right pricing panel */}
          <div className="flex flex-col justify-between border-t border-border bg-muted/35 p-6 sm:p-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:p-10">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                <span>{isTeam ? 'Studio Team License' : 'Individual Developer License'}</span>
              </div>

              <div className="mt-4 flex items-baseline gap-2.5">
                <span className="text-4xl font-bold tracking-[-0.04em] tabular-nums text-foreground">
                  ${price}
                </span>
                <span className="text-sm text-muted-foreground line-through tabular-nums">${originalPrice}</span>
                <span className="text-xs font-medium text-muted-foreground">USD</span>
              </div>

              <p className="mt-2 text-xs text-muted-foreground">
                One payment. No subscription, no renewal anxiety, instant repository invite after checkout.
              </p>

              <div className="mt-6 space-y-2.5 rounded-xl border border-border/80 bg-card p-4 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Source access</span>
                  <span className="font-medium text-foreground">React + TSX + CSS</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Updates</span>
                  <span className="font-medium text-foreground">Lifetime included</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Commercial seats</span>
                  <span className="font-medium tabular-nums text-foreground">{isTeam ? 'Up to 10' : '1 developer'}</span>
                </div>
                <div className="flex items-center justify-between border-t border-border/70 pt-2.5">
                  <span className="text-muted-foreground">Invoices &amp; VAT receipt</span>
                  <span className="font-medium text-success">Automatic</span>
                </div>
              </div>
            </div>

            <div className="mt-7 space-y-3">
              <Button
                type="button"
                variant={purchased ? 'success' : 'primary'}
                size="lg"
                block
                onClick={() => setPurchased(true)}
              >
                {purchased ? (
                  <>
                    <Check className="mr-1.5 h-4 w-4" aria-hidden="true" />
                    Added {isTeam ? 'Team' : 'Solo'} Pass (${price})
                  </>
                ) : (
                  <>
                    Get lifetime access
                    <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </Button>

              <div className="flex items-center justify-center gap-4 text-[11px] text-muted-foreground">
                <span className="inline-flex items-center gap-1">
                  <Lock className="h-3 w-3" aria-hidden="true" />
                  Encrypted checkout
                </span>
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                  Instant download
                </span>
              </div>

              {purchased && (
                <p role="status" className="text-center text-[11px] font-medium text-success">
                  Checkout link prepared for your {isTeam ? 'Team' : 'Solo'} lifetime license.
                </p>
              )}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
