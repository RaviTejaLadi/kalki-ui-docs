import { useState } from 'react';
import { ArrowRight, Building2, Calendar, Check, FileCheck2, Globe2, Headphones, Lock, ShieldCheck } from 'lucide-react';
import { Badge, Button, Card } from 'kalki-ui';

const DELIVERABLES = [
  { icon: ShieldCheck, title: '99.99% Uptime SLA', detail: 'Contractual availability with service credits' },
  { icon: Lock, title: 'SSO, SCIM & Audit Logs', detail: 'Okta, Entra ID, and 7-year retention' },
  { icon: Globe2, title: 'Regional Data Residency', detail: 'Pin workloads in US, EU, or APAC clusters' },
  { icon: FileCheck2, title: 'SOC 2 Type II & BAA', detail: 'Dedicated security review & DPA packet' },
  { icon: Headphones, title: 'Named Solutions Engineer', detail: 'Shared Slack channel with 1-hr response' },
  { icon: Building2, title: 'Custom Procurement', detail: 'Annual invoicing, POs, and net-45 terms' },
];

export default function PricingEnterpriseBanner() {
  const [requested, setRequested] = useState<'demo' | 'packet' | null>(null);

  return (
    <div className="mx-auto w-full max-w-5xl">
      <Card className="relative overflow-hidden border-border shadow-sm">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-20 blur-3xl"
          style={{ background: 'var(--primary)' }}
          aria-hidden="true"
        />

        <div className="relative p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="dark" size="sm" pill>
                  Enterprise
                </Badge>
                <Badge variant="outline" size="sm" pill>
                  Custom annual agreements
                </Badge>
              </div>
              <h2 className="mt-3.5 text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl">
                Built for regulated teams shipping at global scale
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                Align procurement, security, and engineering under a single contract with guaranteed response times,
                volume-tiered pricing, and hands-on migration guidance.
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row lg:w-64 lg:flex-col">
              <Button
                type="button"
                variant="primary"
                size="md"
                block
                onClick={() => setRequested('demo')}
              >
                <Calendar className="mr-1.5 h-4 w-4" aria-hidden="true" />
                {requested === 'demo' ? 'Call request noted' : 'Book architecture call'}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="md"
                block
                onClick={() => setRequested('packet')}
              >
                {requested === 'packet' ? (
                  <>
                    <Check className="mr-1.5 h-4 w-4 text-success" aria-hidden="true" />
                    Security pack queued
                  </>
                ) : (
                  <>
                    Request security pack
                    <ArrowRight className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
                  </>
                )}
              </Button>
              <p className="text-center text-[11px] text-muted-foreground">Typical response under 2 business hours</p>
            </div>
          </div>

          <div className="mt-8 grid gap-4 border-t border-border/80 pt-7 sm:grid-cols-2 lg:grid-cols-3">
            {DELIVERABLES.map(({ icon: Icon, title, detail }) => (
              <div
                key={title}
                className="flex items-start gap-3 rounded-xl border border-border/70 bg-muted/35 p-3.5 transition-colors hover:bg-muted/60"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-primary shadow-sm">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-foreground">{title}</p>
                  <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">{detail}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-5 text-xs text-muted-foreground">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
              <span>
                Trusted by <strong className="font-semibold text-foreground">420+</strong> enterprise engineering orgs
              </span>
              <span className="hidden h-3 w-px bg-border sm:inline-block" aria-hidden="true" />
              <span>Starting at $18k / year · Volume discounts available</span>
            </div>
            {requested && (
              <span role="status" className="font-medium text-success">
                {requested === 'demo'
                  ? 'Our solutions team will share calendar slots shortly.'
                  : 'SOC 2, pen-test summary, and DPA packet prepared.'}
              </span>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}
