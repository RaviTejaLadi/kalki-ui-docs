import React, { useEffect, useRef, useState } from 'react';
import { Badge, Button, Card, CardContent } from 'kalki-ui';
import {
  Check,
  Code2,
  Copy,
  CreditCard,
  Globe,
  KeyRound,
  Layers,
  LifeBuoy,
  MessageSquare,
  ShieldCheck,
  Zap,
} from 'lucide-react';

interface StaticFaqItem {
  category: string;
  question: string;
  answer: string;
  icon: React.ComponentType<{ className?: string }>;
  iconClass: string;
}

const STATIC_FAQS: StaticFaqItem[] = [
  {
    category: 'Pricing',
    question: 'Do you offer a free tier for small teams?',
    answer:
      'Yes. Teams up to 5 members can build, preview, and publish unlimited projects on our free plan with no credit card required.',
    icon: CreditCard,
    iconClass: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20',
  },
  {
    category: 'Security',
    question: 'Are workspaces SOC 2 Type II audited?',
    answer:
      'Our infrastructure undergoes independent annual SOC 2 Type II audits. Download our latest report and pen-test summary directly from the Trust Center.',
    icon: ShieldCheck,
    iconClass: 'bg-sky-500/10 text-sky-700 dark:text-sky-400 border-sky-500/20',
  },
  {
    category: 'Performance',
    question: 'Will these blocks bloat our production bundle?',
    answer:
      'Each block is standalone copy-paste TSX built on tree-shakeable Kalki UI primitives and Tailwind utilities, shipping zero runtime CSS overhead.',
    icon: Zap,
    iconClass: 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20',
  },
  {
    category: 'Architecture',
    question: 'Can we mix blocks inside an existing design system?',
    answer:
      'Yes. Neutral tokens map to standard background, card, muted, and border variables, making it straightforward to rebrand colors and radii in minutes.',
    icon: Layers,
    iconClass: 'bg-violet-500/10 text-violet-700 dark:text-violet-400 border-violet-500/20',
  },
  {
    category: 'Localization',
    question: 'Do layouts support RTL languages and long translations?',
    answer:
      'Flex and grid containers avoid fixed pixel widths, wrap gracefully on narrow viewports, and handle variable-length localized strings without clipping.',
    icon: Globe,
    iconClass: 'bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20',
  },
  {
    category: 'Access',
    question: 'How granular are role-based permissions?',
    answer:
      'Assign Viewer, Editor, Billing, or Admin roles at the workspace level and override access per project with full audit logging enabled.',
    icon: KeyRound,
    iconClass: 'bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-500/20',
  },
  {
    category: 'Developer Experience',
    question: 'Is TypeScript strict mode supported across every file?',
    answer:
      'All exported components pass strict TypeScript checks, avoid any casts, clean up timers and listeners on unmount, and export zero required props.',
    icon: Code2,
    iconClass: 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border-cyan-500/20',
  },
  {
    category: 'Support',
    question: 'What response time is included with paid plans?',
    answer:
      'Pro workspaces receive priority email support with a 4-hour SLA. Enterprise customers get a dedicated Slack channel and named solutions engineer.',
    icon: LifeBuoy,
    iconClass: 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 border-indigo-500/20',
  },
];

const SUPPORT_EMAIL = 'support@kalki-ui.dev';

const ContentFaqGrid: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [pingSent, setPingSent] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SUPPORT_EMAIL);
    } catch {
      // Clipboard may be restricted in sandboxed preview frames.
    }
    setCopied(true);
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section className="w-full bg-background px-4 py-12 text-foreground sm:px-6 lg:px-10 lg:py-16">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="max-w-2xl border-b border-border pb-8">
          <Badge variant="outline" pill size="sm">
            Common Questions
          </Badge>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Clear answers before you ship
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-[1rem] leading-6">
            Everything teams ask about licensing, security reviews, runtime footprint, and ongoing support — laid out
            openly so nothing is hidden behind toggles.
          </p>
        </div>

        {/* Two-Column Open Grid */}
        <dl className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2">
          {STATIC_FAQS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.question} className="flex gap-4 border-b border-border/60 pb-8">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${item.iconClass}`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {item.category}
                  </span>
                  <dt className="mt-1 text-[1rem] leading-6 font-semibold leading-snug text-foreground">{item.question}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.answer}</dd>
                </div>
              </div>
            );
          })}
        </dl>

        {/* Direct Support Card */}
        <Card className="mt-10 border-border bg-card">
          <CardContent className="flex max-sm:flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-primary">
                <MessageSquare className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-[1rem] leading-6 font-semibold text-foreground">Still have an unanswered question?</h3>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                    &lt; 2h avg reply
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  Reach our product engineers directly at{' '}
                  <span className="font-mono text-xs font-medium text-foreground">{SUPPORT_EMAIL}</span> or start an
                  async ticket.
                </p>
                {pingSent && (
                  <p role="status" className="mt-2 text-xs font-medium text-success">
                    Support draft opened — an engineer will respond during business hours.
                  </p>
                )}
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2.5">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  handleCopyEmail().catch(() => undefined);
                }}
              >
                {copied ? (
                  <Check className="mr-1.5 h-3.5 w-3.5 text-success" aria-hidden="true" />
                ) : (
                  <Copy className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                )}
                {copied ? 'Email copied' : 'Copy email'}
              </Button>
              <Button type="button" variant="primary" size="sm" onClick={() => setPingSent(true)}>
                {pingSent ? 'Request noted' : 'Contact support'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default ContentFaqGrid;
