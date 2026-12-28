import { useMemo, useState } from 'react';
import { Activity, ArrowRight, Check, Database, KeyRound, ShieldCheck, Sparkles, Webhook } from 'lucide-react';
import { Badge, Button, Card } from 'kalki-ui';

interface Addon {
  id: string;
  name: string;
  price: number;
  summary: string;
  tag?: string;
  icon: typeof ShieldCheck;
}

const BASE_PLAN_PRICE = 49;

const ADDONS: Addon[] = [
  {
    id: 'sso',
    name: 'SAML SSO & SCIM',
    price: 39,
    summary: 'Centralize login through Okta, Google Workspace, or Entra ID with automated deprovisioning.',
    tag: 'Popular',
    icon: KeyRound,
  },
  {
    id: 'audit',
    name: 'Extended Audit Trail',
    price: 29,
    summary: 'Retain immutable API and admin event logs for 2 years with CSV and SIEM export.',
    icon: ShieldCheck,
  },
  {
    id: 'observability',
    name: 'Real-Time Tracing',
    price: 35,
    summary: 'Distributed latency heatmaps, slow-query alerts, and live OpenTelemetry pipelines.',
    tag: 'New',
    icon: Activity,
  },
  {
    id: 'backups',
    name: 'Point-in-Time Backups',
    price: 24,
    summary: 'Continuous snapshots with 1-click environment recovery across 30 days.',
    icon: Database,
  },
  {
    id: 'webhooks',
    name: 'Dedicated Webhook Queue',
    price: 19,
    summary: 'Guaranteed delivery with exponential backoff, replay console, and static egress IPs.',
    icon: Webhook,
  },
  {
    id: 'ai-assist',
    name: 'Copilot Diagnostics',
    price: 45,
    summary: 'Automated incident summaries, PR diff reviews, and schema migration checks.',
    icon: Sparkles,
  },
];

export default function CommerceAddonSelector() {
  const [selectedIds, setSelectedIds] = useState<string[]>(['sso', 'observability']);
  const [confirmed, setConfirmed] = useState(false);

  const toggle = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
    setConfirmed(false);
  };

  const totals = useMemo(() => {
    const addonTotal = ADDONS.filter((a) => selectedIds.includes(a.id)).reduce((sum, a) => sum + a.price, 0);
    return {
      addonTotal,
      monthlyTotal: BASE_PLAN_PRICE + addonTotal,
    };
  }, [selectedIds]);

  return (
    <div className="mx-auto w-full max-w-5xl">
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Badge variant="primary" size="sm" pill>
            Modular billing
          </Badge>
          <h2 className="mt-2.5 text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl">
            Customize your workspace stack
          </h2>
          <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
            Start with the Pro base plan (${BASE_PLAN_PRICE}/mo) and toggle only the capabilities your team needs.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setSelectedIds(selectedIds.length === ADDONS.length ? [] : ADDONS.map((a) => a.id));
            setConfirmed(false);
          }}
          className="w-fit text-xs font-medium text-primary underline-offset-4 hover:underline"
        >
          {selectedIds.length === ADDONS.length ? 'Clear all add-ons' : 'Select all add-ons'}
        </button>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {ADDONS.map((addon) => {
          const isSelected = selectedIds.includes(addon.id);
          const Icon = addon.icon;

          return (
            <button
              key={addon.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => toggle(addon.id)}
              className={`group flex h-full flex-col justify-between rounded-2xl border p-5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                isSelected
                  ? 'border-primary bg-card shadow-md ring-1 ring-inset ring-primary'
                  : 'border-border bg-card hover:border-muted-foreground/40 hover:bg-muted/20'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${
                      isSelected
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border bg-muted/60 text-muted-foreground group-hover:text-foreground'
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div
                    className={`flex h-5 w-5 items-center justify-center rounded-full border transition-colors ${
                      isSelected ? 'border-primary bg-primary text-primary-foreground' : 'border-input bg-background'
                    }`}
                    aria-hidden="true"
                  >
                    {isSelected && <Check className="h-3 w-3" strokeWidth={3} />}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-1.5">
                  <h3 className="text-sm font-semibold text-foreground">{addon.name}</h3>
                  {addon.tag && (
                    <Badge variant={addon.tag === 'New' ? 'success' : 'outline'} size="sm" pill>
                      {addon.tag}
                    </Badge>
                  )}
                </div>

                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{addon.summary}</p>
              </div>

              <div className="mt-5 flex items-baseline justify-between border-t border-border/70 pt-3">
                <span className="text-[1rem] leading-6 font-bold tabular-nums text-foreground">+${addon.price}</span>
                <span className="text-[11px] text-muted-foreground">
                  {isSelected ? 'Added to plan' : 'per month'}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Live subtotal bar */}
      <Card className="mt-6 border-border bg-card shadow-sm">
        <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Base Pro</p>
              <p className="text-sm font-semibold tabular-nums text-foreground">${BASE_PLAN_PRICE}/mo</p>
            </div>
            <span className="text-muted-foreground" aria-hidden="true">
              +
            </span>
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                {selectedIds.length} add-on{selectedIds.length === 1 ? '' : 's'}
              </p>
              <p className="text-sm font-semibold tabular-nums text-foreground">${totals.addonTotal}/mo</p>
            </div>
            <span className="hidden h-7 w-px bg-border sm:inline-block" aria-hidden="true" />
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Estimated total</p>
              <p className="text-2xl font-bold tracking-tight tabular-nums text-foreground">
                ${totals.monthlyTotal}
                <span className="text-xs font-normal text-muted-foreground">/mo</span>
              </p>
            </div>
          </div>

          <Button
            type="button"
            variant={confirmed ? 'success' : 'primary'}
            size="md"
            onClick={() => setConfirmed(true)}
          >
            {confirmed ? (
              <>
                <Check className="mr-1.5 h-4 w-4" aria-hidden="true" />
                Upgrades saved
              </>
            ) : (
              <>
                Save configuration
                <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
              </>
            )}
          </Button>
        </div>
        {confirmed && (
          <p role="status" className="border-t border-border/70 bg-muted/30 px-6 py-2 text-xs font-medium text-success">
            Workspace updated with {selectedIds.length} active add-on module{selectedIds.length === 1 ? '' : 's'}.
          </p>
        )}
      </Card>
    </div>
  );
}
