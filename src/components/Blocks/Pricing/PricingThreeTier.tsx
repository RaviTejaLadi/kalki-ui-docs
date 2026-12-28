import { useState } from 'react';
import { ArrowRight, Check, Minus, ShieldCheck, Sparkles } from 'lucide-react';
import { Badge, Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from 'kalki-ui';

interface Plan {
  id: 'starter' | 'pro' | 'scale';
  name: string;
  tagline: string;
  monthlyPrice: number;
  annualPrice: number;
  badge?: string;
  featured?: boolean;
  cta: string;
  quota: string;
  features: { label: string; included: boolean }[];
}

const PLANS: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'For side projects and early prototypes shipping fast.',
    monthlyPrice: 19,
    annualPrice: 15,
    cta: 'Start with Starter',
    quota: 'Up to 3 seats · 100k events/mo',
    features: [
      { label: 'Core component & block library', included: true },
      { label: 'Preview environments on every branch', included: true },
      { label: 'Email support within 48 hours', included: true },
      { label: 'Team roles & audit trail', included: false },
      { label: 'Dedicated SSO / SAML', included: false },
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    tagline: 'For product teams collaborating across multiple apps.',
    monthlyPrice: 49,
    annualPrice: 39,
    badge: 'Most popular',
    featured: true,
    cta: 'Upgrade to Pro',
    quota: 'Up to 15 seats · 1M events/mo',
    features: [
      { label: 'Everything in Starter', included: true },
      { label: 'Shared design token sync & Figma kit', included: true },
      { label: 'Role-based approvals & version history', included: true },
      { label: 'Priority chat & Slack connect', included: true },
      { label: 'Dedicated SSO / SAML', included: false },
    ],
  },
  {
    id: 'scale',
    name: 'Scale',
    tagline: 'For growing orgs requiring compliance and predictable SLAs.',
    monthlyPrice: 129,
    annualPrice: 99,
    cta: 'Choose Scale',
    quota: 'Unlimited seats · 10M events/mo',
    features: [
      { label: 'Everything in Pro', included: true },
      { label: 'SAML SSO, SCIM & 2-year audit logs', included: true },
      { label: 'Custom data residency (US / EU)', included: true },
      { label: '99.99% uptime SLA with credit guarantee', included: true },
      { label: 'Named solutions engineer', included: true },
    ],
  },
];

export default function PricingThreeTier() {
  const [annual, setAnnual] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  return (
    <section className="w-full bg-background px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="primary" pill size="sm">
            Transparent pricing
          </Badge>
          <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-4xl">
            Predictable plans for every stage of growth
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-md">
            Start free in development, scale smoothly in production, and switch billing cadence whenever your budget
            cycle shifts.
          </p>

          <div className="mt-7 inline-flex items-center gap-1 rounded-full border border-border bg-card p-1 shadow-sm">
            <button
              type="button"
              aria-pressed={!annual}
              onClick={() => setAnnual(false)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                !annual ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              aria-pressed={annual}
              onClick={() => setAnnual(true)}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                annual ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <span>Annual</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
                  annual ? 'bg-white/20 text-white' : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400'
                }`}
              >
                Save 20%
              </span>
            </button>
          </div>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3 lg:items-stretch">
          {PLANS.map((plan) => {
            const price = annual ? plan.annualPrice : plan.monthlyPrice;
            const annualSavings = (plan.monthlyPrice - plan.annualPrice) * 12;
            const isSelected = selectedPlan === plan.id;

            return (
              <Card
                key={plan.id}
                className={`relative flex flex-col justify-between overflow-hidden transition-shadow ${
                  plan.featured ? 'border-primary shadow-lg ring-1 ring-inset ring-primary lg:-mt-2 lg:mb-2' : ''
                }`}
              >
                {plan.featured && (
                  <div
                    className="h-1 w-full bg-primary"
                    aria-hidden="true"
                  />
                )}

                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <CardTitle className="text-lg font-semibold tracking-tight text-foreground">{plan.name}</CardTitle>
                      <CardDescription className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {plan.tagline}
                      </CardDescription>
                    </div>
                    {plan.badge && (
                      <Badge variant="primary" size="sm" pill className="shrink-0">
                        <Sparkles className="mr-1 h-3 w-3" aria-hidden="true" />
                        {plan.badge}
                      </Badge>
                    )}
                  </div>

                  <div className="mt-5 flex items-baseline gap-1.5">
                    <span className="text-4xl font-bold tracking-[-0.03em] tabular-nums text-foreground">
                      ${price}
                    </span>
                    <span className="text-xs font-medium text-muted-foreground">/ member / mo</span>
                  </div>

                  <div className="mt-2 min-h-[1.25rem]">
                    {annual ? (
                      <p className="text-[11px] font-medium text-success">
                        Billed annually · saves ${annualSavings}/yr per seat
                      </p>
                    ) : (
                      <p className="text-[11px] text-muted-foreground">Billed monthly · cancel any time</p>
                    )}
                  </div>

                  <div className="mt-4 rounded-lg border border-border/80 bg-muted/50 px-3 py-2 text-[11px] font-medium text-foreground">
                    {plan.quota}
                  </div>
                </CardHeader>

                <CardContent className="flex-1 pt-2">
                  <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Included
                  </p>
                  <ul className="space-y-2.5">
                    {plan.features.map((feature) => (
                      <li key={feature.label} className="flex items-start gap-2.5 text-xs">
                        {feature.included ? (
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-400">
                            <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
                          </span>
                        ) : (
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
                            <Minus className="h-2.5 w-2.5" aria-hidden="true" />
                          </span>
                        )}
                        <span className={feature.included ? 'text-foreground' : 'text-muted-foreground line-through'}>
                          {feature.label}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter className="flex-col items-stretch gap-2 border-t border-border/70 bg-muted/25 pt-4">
                  <Button
                    type="button"
                    variant={plan.featured ? 'primary' : 'outline'}
                    size="md"
                    block
                    onClick={() => setSelectedPlan(plan.id)}
                  >
                    {isSelected ? `Selected ${plan.name}` : plan.cta}
                    {!isSelected && <ArrowRight className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />}
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-success" aria-hidden="true" />
            14-day free trial, no credit card required
          </span>
          <span className="hidden h-3 w-px bg-border sm:inline-block" aria-hidden="true" />
          <span>All prices in USD excluding local VAT</span>
          {selectedPlan && (
            <span role="status" className="font-medium text-primary">
              Ready to continue with {PLANS.find((p) => p.id === selectedPlan)?.name} ({annual ? 'Annual' : 'Monthly'}).
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
