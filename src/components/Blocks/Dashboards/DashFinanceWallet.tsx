import { useId, useState, type FormEvent } from 'react';
import { ArrowDownLeft, ArrowUpRight, CreditCard, Eye, EyeOff, Send } from 'lucide-react';
import { Alert, AlertBody, Avatar, AvatarFallback, Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from 'kalki-ui';

interface Recipient {
  id: string;
  name: string;
  handle: string;
  initials: string;
}

interface PayoutItem {
  id: string;
  label: string;
  date: string;
  amount: number;
  status: 'Settled' | 'Pending';
  initials: string;
}

const RECIPIENTS: Recipient[] = [
  { id: 'r1', name: 'Maya R.', handle: 'maya@lattice.io', initials: 'MR' },
  { id: 'r2', name: 'Kenji T.', handle: 'kenji@studio.dev', initials: 'KT' },
  { id: 'r3', name: 'Sofia L.', handle: 'sofia@nordic.co', initials: 'SL' },
];

const INITIAL_PAYOUTS: PayoutItem[] = [
  { id: 'p1', label: 'Stripe Payout · Oct Cycle', date: 'Today, 09:12', amount: 12450, status: 'Settled', initials: 'ST' },
  { id: 'p2', label: 'Maya R. · Design retainer', date: 'Yesterday', amount: -2800, status: 'Settled', initials: 'MR' },
  { id: 'p3', label: 'Cloud Infra · Compute bill', date: 'Nov 14', amount: -940.5, status: 'Pending', initials: 'CI' },
];

const PRESET_AMOUNTS = [250, 500, 1000, 2500];

const DashFinanceWallet = () => {
  const amountId = useId();
  const memoId = useId();

  const [balance, setBalance] = useState(48920.5);
  const [hidden, setHidden] = useState(false);
  const [recipientId, setRecipientId] = useState(RECIPIENTS[0].id);
  const [amountInput, setAmountInput] = useState('500');
  const [memo, setMemo] = useState('Sprint milestone payout');
  const [payouts, setPayouts] = useState<PayoutItem[]>(INITIAL_PAYOUTS);
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState('');

  const selectedRecipient = RECIPIENTS.find((item) => item.id === recipientId) ?? RECIPIENTS[0];

  const handleSend = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const numeric = Number(amountInput);
    if (!Number.isFinite(numeric) || numeric <= 0) {
      setError('Enter a valid transfer amount greater than $0.');
      setConfirmation('');
      return;
    }
    if (numeric > balance) {
      setError('Insufficient available balance for this transfer.');
      setConfirmation('');
      return;
    }

    setBalance((prev) => Number((prev - numeric).toFixed(2)));
    setPayouts((prev) => [
      {
        id: `p-${Date.now()}`,
        label: `${selectedRecipient.name}${memo.trim() ? ` · ${memo.trim()}` : ''}`,
        date: 'Just now',
        amount: -numeric,
        status: 'Pending',
        initials: selectedRecipient.initials,
      },
      ...prev,
    ]);
    setError('');
    setConfirmation(`Sent $${numeric.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} to ${selectedRecipient.name}.`);
    setMemo('');
  };

  return (
    <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-5 lg:grid-cols-12">
      {/* Left balance hero + recent payouts */}
      <div className="space-y-5 lg:col-span-7">
        <div
          className="relative overflow-hidden rounded-2xl border border-border p-6 shadow-sm"
          style={{
            background:
              'radial-gradient(circle at 88% 12%, color-mix(in srgb, var(--primary) 34%, transparent), transparent 56%), #13161f',
            color: '#f5f5f7',
          }}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-xs font-medium text-white/70">Available balance</span>
              <div className="mt-1.5 flex items-center gap-2.5">
                <span className="text-3xl font-bold tabular-nums tracking-tight sm:text-4xl">
                  {hidden
                    ? '$••,•••.••'
                    : `$${balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                </span>
                <button
                  type="button"
                  onClick={() => setHidden((prev) => !prev)}
                  aria-label={hidden ? 'Show balance' : 'Hide balance'}
                  aria-pressed={hidden}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white/80 transition-colors hover:bg-white/20 hover:text-white"
                >
                  {hidden ? <Eye className="h-4 w-4" aria-hidden="true" /> : <EyeOff className="h-4 w-4" aria-hidden="true" />}
                </button>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 font-mono text-[11px] font-medium">
              <CreditCard className="h-3.5 w-3.5" aria-hidden="true" />
              •••• 4829
            </span>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-emerald-300">
                <ArrowDownLeft className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <div className="text-[11px] text-white/70">Monthly inflow</div>
                <div className="font-mono text-sm font-semibold tabular-nums">+$24,800</div>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-amber-300">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <div className="text-[11px] text-white/70">Pending payouts</div>
                <div className="font-mono text-sm font-semibold tabular-nums">-$3,740</div>
              </div>
            </div>
          </div>
        </div>

        <Card className="shadow-sm">
          <CardHeader className="border-b border-border pb-3.5">
            <CardTitle className="text-[1rem] leading-6">Recent payouts &amp; activity</CardTitle>
            <CardDescription>Instant ledger updates whenever you initiate a transfer.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <ul className="divide-y divide-border">
              {payouts.map((item) => {
                const incoming = item.amount > 0;
                return (
                  <li key={item.id} className="flex items-center justify-between gap-3 px-5 py-3.5">
                    <div className="flex min-w-0 items-center gap-3">
                      <Avatar size="sm">
                        <AvatarFallback className="text-[11px] font-semibold">{item.initials}</AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <div className="truncate text-sm font-medium text-foreground">{item.label}</div>
                        <div className="mt-0.5 flex items-center gap-2 text-[11px] text-muted-foreground">
                          <span>{item.date}</span>
                          <Badge variant={item.status === 'Settled' ? 'success' : 'warning'} pill size="sm">
                            {item.status}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <span
                      className={`shrink-0 font-mono text-sm font-semibold tabular-nums ${
                        incoming ? 'text-success' : 'text-foreground'
                      }`}
                    >
                      {incoming ? '+' : '-'}$
                      {Math.abs(item.amount).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </li>
                );
              })}
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Right quick transfer form */}
      <Card className="flex flex-col lg:col-span-5 shadow-sm">
        <CardHeader className="border-b border-border pb-4">
          <CardTitle className="text-[1rem] leading-6">Quick transfer</CardTitle>
          <CardDescription>Send instant payouts with zero ACH settlement fees.</CardDescription>
        </CardHeader>

        <CardContent className="flex-1 pt-5">
          <form onSubmit={handleSend} className="space-y-4" noValidate>
            {error && (
              <Alert variant="danger" role="alert">
                <AlertBody className="mt-0">{error}</AlertBody>
              </Alert>
            )}

            {confirmation && (
              <Alert variant="success" role="status">
                <AlertBody className="mt-0">{confirmation}</AlertBody>
              </Alert>
            )}

            <div className="space-y-2">
              <span className="block text-xs font-medium text-foreground">Recipient</span>
              <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Select transfer recipient">
                {RECIPIENTS.map((person) => {
                  const selected = person.id === recipientId;
                  return (
                    <button
                      key={person.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setRecipientId(person.id)}
                      className={`flex flex-col items-center gap-1.5 rounded-xl border p-2.5 text-center transition-colors ${
                        selected ? 'border-primary bg-muted/50' : 'border-border bg-background hover:bg-muted/30'
                      }`}
                    >
                      <Avatar size="sm">
                        <AvatarFallback className="text-[11px] font-semibold">{person.initials}</AvatarFallback>
                      </Avatar>
                      <span className="w-full truncate text-[11px] font-medium text-foreground">{person.name}</span>
                    </button>
                  );
                })}
              </div>
              <p className="text-[11px] text-muted-foreground">Sending to {selectedRecipient.handle}</p>
            </div>

            <div className="space-y-1.5">
              <label htmlFor={amountId} className="block text-xs font-medium text-foreground">
                Amount (USD)
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 font-mono text-sm text-muted-foreground">
                  $
                </span>
                <input
                  id={amountId}
                  type="number"
                  min="1"
                  step="0.01"
                  value={amountInput}
                  onChange={(e) => {
                    setAmountInput(e.target.value);
                    if (error) setError('');
                  }}
                  className="h-10 w-full rounded-lg border border-input bg-background pl-7 pr-3 font-mono text-sm font-semibold tabular-nums text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"
                />
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {PRESET_AMOUNTS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setAmountInput(String(preset));
                      if (error) setError('');
                    }}
                    className="rounded-md border border-border bg-muted/40 px-2.5 py-1 font-mono text-[11px] font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    ${preset.toLocaleString()}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor={memoId} className="block text-xs font-medium text-foreground">
                Reference memo (optional)
              </label>
              <input
                id={memoId}
                type="text"
                value={memo}
                onChange={(e) => setMemo(e.target.value)}
                placeholder="Invoice or milestone note"
                className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"
              />
            </div>

            <Button type="submit" variant="primary" className="w-full justify-center gap-1.5">
              <Send className="h-4 w-4" aria-hidden="true" />
              Send transfer
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default DashFinanceWallet;
