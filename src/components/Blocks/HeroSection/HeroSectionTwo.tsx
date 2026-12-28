import { useState } from 'react';
import { Badge, Button, Heading, Paragraph } from 'kalki-ui';
import {
  ArrowDownLeft,
  ArrowRight,
  ArrowUpRight,
  CreditCard,
  Globe,
  Lock,
  Send,
  ShieldCheck,
  Wifi,
} from 'lucide-react';

type CurrencyCode = 'USD' | 'EUR' | 'GBP';

const CURRENCY_DATA: Record<
  CurrencyCode,
  { symbol: string; balance: string; fxNote: string; monthlyDelta: string; cardLast4: string }
> = {
  USD: {
    symbol: '$',
    balance: '148,920.40',
    fxNote: 'Primary operating account',
    monthlyDelta: '+12.4% vs last mo',
    cardLast4: '4829',
  },
  EUR: {
    symbol: '€',
    balance: '136,410.18',
    fxNote: '1 USD = 0.916 EUR mid-market',
    monthlyDelta: '+9.8% vs last mo',
    cardLast4: '7104',
  },
  GBP: {
    symbol: '£',
    balance: '117,245.90',
    fxNote: '1 USD = 0.787 GBP mid-market',
    monthlyDelta: '+11.1% vs last mo',
    cardLast4: '9352',
  },
};

const TRANSACTIONS = [
  { id: 't1', name: 'Cloudflare Enterprise', category: 'Infrastructure', amount: '-$2,450.00', incoming: false, tag: 'CF' },
  { id: 't2', name: 'Stripe Payout #409', category: 'Settlement', amount: '+$18,320.00', incoming: true, tag: 'ST' },
  { id: 't3', name: 'Figma Organization', category: 'Design Tools', amount: '-$640.00', incoming: false, tag: 'FG' },
];

const HeroSectionTwo = () => {
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [cardFrozen, setCardFrozen] = useState(false);
  const [lastAction, setLastAction] = useState<string>('Ready for instant global wires');

  const active = CURRENCY_DATA[currency];

  return (
    <section className="relative overflow-hidden bg-background text-foreground">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-20">
        {/* Left Copy */}
        <div className="min-w-0 lg:col-span-7">
          <Badge variant="outline" pill size="sm" className="mb-5 inline-flex items-center gap-1.5">
            <Globe className="size-3.5 text-primary" aria-hidden="true" />
            Multi-currency treasury platform
          </Badge>

          <Heading
            as="h1"
            className="text-[2.2rem] font-bold leading-[1.06] tracking-[-0.04em] text-foreground sm:text-[3rem] lg:text-[3.35rem]"
          >
            Modern banking built for global product teams
          </Heading>

          <Paragraph className="mt-5 max-w-xl text-md leading-relaxed text-muted-foreground sm:text-lg">
            Hold balances in 42 currencies, issue virtual cards with real-time spend caps, and reconcile every invoice
            automatically without spreadsheet drift.
          </Paragraph>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              type="button"
              variant="primary"
              size="lg"
              rounded
              className="max-sm:w-full px-6"
              onClick={() => setLastAction('Opening corporate account application preview')}
            >
              Open an account
              <ArrowRight className="ml-2 size-4" aria-hidden="true" />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="lg"
              rounded
              className="max-sm:w-full px-6"
              onClick={() => setLastAction('Live FX sandbox rates synced')}
            >
              Explore treasury API
            </Button>
          </div>

          <div className="mt-8 grid max-w-lg grid-cols-1 gap-3 border-t border-border/80 pt-6 sm:grid-cols-3">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <ShieldCheck className="size-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-foreground">FDIC Insured</p>
                <p className="truncate text-2xs text-muted-foreground">Up to $3M sweep</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
                <Send className="size-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-foreground">Instant Wires</p>
                <p className="truncate text-2xs text-muted-foreground">120+ countries</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-violet-500/10 text-violet-600 dark:text-violet-400">
                <Lock className="size-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-foreground">Role Controls</p>
                <p className="truncate text-2xs text-muted-foreground">Dual approvals</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Interactive Mobile Device Mockup */}
        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <div className="relative w-full max-w-[330px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-[3rem] bg-[radial-gradient(circle_at_50%_40%,rgba(0,113,227,0.18),transparent_70%)] dark:bg-[radial-gradient(circle_at_50%_40%,rgba(10,132,255,0.24),transparent_70%)]"
            />
            <div className="relative rounded-[2.6rem] border-[6px] border-zinc-900 bg-card p-3.5 shadow-2xl dark:border-zinc-700">
              {/* Top Phone Speaker / Island */}
              <div className="mb-3 flex items-center justify-between px-2 text-3xs font-semibold text-muted-foreground">
                <span className="tabular-nums">9:41</span>
                <div className="h-5 w-24 rounded-full bg-zinc-900 dark:bg-zinc-950" aria-hidden="true" />
                <div className="flex items-center gap-1">
                  <Wifi className="size-3" aria-hidden="true" />
                  <span className="inline-block h-2 w-3.5 rounded-[2px] border border-current bg-current/70" />
                </div>
              </div>

              {/* Currency Switcher */}
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="text-xs font-semibold tracking-[-0.01em] text-foreground">Treasury</span>
                <div className="inline-flex rounded-full border border-border bg-muted/70 p-0.5" role="group" aria-label="Select currency">
                  {(['USD', 'EUR', 'GBP'] as CurrencyCode[]).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => {
                        setCurrency(code);
                        setLastAction(`Switched wallet view to ${code}`);
                      }}
                      className={`rounded-full px-2.5 py-0.5 text-3xs font-semibold transition-colors ${
                        currency === code
                          ? 'bg-card text-foreground shadow-sm'
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {code}
                    </button>
                  ))}
                </div>
              </div>

              {/* Balance Card */}
              <div className="relative overflow-hidden rounded-2xl bg-zinc-900 p-4 text-zinc-50 shadow-md dark:bg-zinc-800">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-6 -top-6 size-24 rounded-full bg-blue-500/30 blur-xl"
                />
                <div className="relative flex items-start justify-between">
                  <div>
                    <p className="text-3xs font-medium uppercase tracking-wider text-zinc-400">Available balance</p>
                    <p className="mt-1 text-2xl font-bold tabular-nums tracking-[-0.03em]">
                      {active.symbol}
                      {active.balance}
                    </p>
                  </div>
                  <CreditCard className="size-4 text-zinc-400" aria-hidden="true" />
                </div>
                <div className="relative mt-4 flex items-center justify-between gap-2 text-3xs">
                  <span className="truncate text-zinc-400">{active.fxNote}</span>
                  <span className="shrink-0 rounded-full bg-emerald-500/20 px-2 py-0.5 font-semibold text-emerald-300">
                    {active.monthlyDelta}
                  </span>
                </div>
                <div className="relative mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 text-3xs text-zinc-300">
                  <span className="font-mono tracking-wider">•••• {active.cardLast4}</span>
                  <span className={cardFrozen ? 'font-semibold text-amber-300' : 'font-semibold text-emerald-300'}>
                    {cardFrozen ? 'Card frozen' : 'Active'}
                  </span>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="mt-3 grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setLastAction(`Drafted ${currency} payout transfer`)}
                  className="flex flex-col items-center gap-1 rounded-xl border border-border/80 bg-muted/40 py-2 text-3xs font-medium text-foreground transition-colors hover:bg-muted"
                >
                  <ArrowUpRight className="size-3.5 text-primary" aria-hidden="true" />
                  Send
                </button>
                <button
                  type="button"
                  onClick={() => setLastAction(`Copied ${currency} wire details`)}
                  className="flex flex-col items-center gap-1 rounded-xl border border-border/80 bg-muted/40 py-2 text-3xs font-medium text-foreground transition-colors hover:bg-muted"
                >
                  <ArrowDownLeft className="size-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  Request
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const next = !cardFrozen;
                    setCardFrozen(next);
                    setLastAction(next ? `Card •••• ${active.cardLast4} paused` : `Card •••• ${active.cardLast4} unfrozen`);
                  }}
                  className={`flex flex-col items-center gap-1 rounded-xl border py-2 text-3xs font-medium transition-colors ${
                    cardFrozen
                      ? 'border-amber-500/40 bg-amber-500/15 text-amber-700 dark:text-amber-300'
                      : 'border-border/80 bg-muted/40 text-foreground hover:bg-muted'
                  }`}
                >
                  <Lock className="size-3.5" aria-hidden="true" />
                  {cardFrozen ? 'Unfreeze' : 'Freeze'}
                </button>
              </div>

              {/* Transactions */}
              <div className="mt-3 space-y-2">
                <div className="flex items-center justify-between px-0.5">
                  <span className="text-3xs font-semibold uppercase tracking-wider text-muted-foreground">Recent</span>
                  <span className="text-3xs text-muted-foreground">Live feed</span>
                </div>
                {TRANSACTIONS.map((tx) => (
                  <div
                    key={tx.id}
                    className="flex items-center justify-between gap-2 rounded-xl border border-border/70 bg-background/70 px-2.5 py-2"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-muted text-3xs font-bold text-foreground">
                        {tx.tag}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-medium text-foreground">{tx.name}</p>
                        <p className="truncate text-3xs text-muted-foreground">{tx.category}</p>
                      </div>
                    </div>
                    <span
                      className={`shrink-0 text-xs font-semibold tabular-nums ${
                        tx.incoming ? 'text-emerald-600 dark:text-emerald-400' : 'text-foreground'
                      }`}
                    >
                      {tx.amount}
                    </span>
                  </div>
                ))}
              </div>

              {/* Status Footer */}
              <p role="status" className="mt-3 truncate rounded-lg bg-muted/60 px-2.5 py-1.5 text-center text-3xs text-muted-foreground">
                {lastAction}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSectionTwo;
