import { useMemo, useState } from 'react';
import { Check, Lock, Minus, Plus, RotateCcw, ShoppingBag, Tag as TagIcon, Trash2 } from 'lucide-react';
import { Badge, Button, Card, CardContent, CardFooter, CardHeader, CardTitle } from 'kalki-ui';

interface CartItem {
  id: string;
  name: string;
  variant: string;
  price: number;
  qty: number;
  accent: string;
}

const INITIAL_ITEMS: CartItem[] = [
  {
    id: 'desk-lamp',
    name: 'Halo Linear Desk Lamp',
    variant: 'Anodized Slate · USB-C',
    price: 129,
    qty: 1,
    accent: 'from-slate-700 to-slate-900',
  },
  {
    id: 'keycap-set',
    name: 'Mono PBT Keycap Set',
    variant: 'Mac Legends · 118 keys',
    price: 68,
    qty: 1,
    accent: 'from-sky-600 to-blue-800',
  },
];

const PROMO_CODES: Record<string, { pct: number; label: string }> = {
  SAVE15: { pct: 15, label: '15% launch discount' },
  FREESHIP: { pct: 0, label: 'Free express shipping' },
};

export default function CommerceCartSummary() {
  const [items, setItems] = useState<CartItem[]>(INITIAL_ITEMS);
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState('');
  const [checkedOut, setCheckedOut] = useState(false);

  const updateQty = (id: string, delta: number) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item))
    );
    setCheckedOut(false);
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    setCheckedOut(false);
  };

  const applyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (PROMO_CODES[code]) {
      setAppliedPromo(code);
      setPromoError('');
    } else {
      setPromoError('Try SAVE15 or FREESHIP');
    }
  };

  const totals = useMemo(() => {
    const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const pct = appliedPromo ? PROMO_CODES[appliedPromo].pct : 0;
    const discount = Math.round(subtotal * (pct / 100));
    const shipping = items.length === 0 || appliedPromo === 'FREESHIP' || subtotal >= 150 ? 0 : 12;
    const total = Math.max(0, subtotal - discount + shipping);
    return { subtotal, discount, shipping, total };
  }, [items, appliedPromo]);

  const itemCount = items.reduce((sum, item) => sum + item.qty, 0);

  return (
    <Card className="w-full max-w-[30rem] overflow-hidden border-border shadow-md">
      <CardHeader className="flex flex-row items-center justify-between border-b border-border/80 bg-muted/30 px-5 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card text-foreground">
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <CardTitle className="text-sm font-semibold text-foreground">Order Summary</CardTitle>
            <p className="text-[11px] tabular-nums text-muted-foreground">{itemCount} items in bag</p>
          </div>
        </div>
        {items.length > 0 && <Badge variant="outline" size="sm" pill>Free ship $150+</Badge>}
      </CardHeader>

      <CardContent className="space-y-4 p-5">
        {items.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-muted/30 px-4 py-8 text-center">
            <p className="text-xs font-medium text-foreground">Your cart is empty</p>
            <p className="mt-1 text-[11px] text-muted-foreground">Restore sample items to keep testing checkout.</p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="mt-4"
              onClick={() => {
                setItems(INITIAL_ITEMS);
                setAppliedPromo(null);
                setPromoInput('');
                setPromoError('');
              }}
            >
              <RotateCcw className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
              Restore items
            </Button>
          </div>
        ) : (
          <ul className="divide-y divide-border/80">
            {items.map((item) => (
              <li key={item.id} className="flex items-start gap-3.5 py-3.5 first:pt-0 last:pb-0">
                <div
                  className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${item.accent} text-xs font-bold tracking-tight text-white shadow-inner`}
                  aria-hidden="true"
                >
                  {item.name.slice(0, 2).toUpperCase()}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-foreground">{item.name}</p>
                      <p className="text-[11px] text-muted-foreground">{item.variant}</p>
                    </div>
                    <p className="shrink-0 text-xs font-semibold tabular-nums text-foreground">
                      ${(item.price * item.qty).toFixed(2)}
                    </p>
                  </div>

                  <div className="mt-2.5 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-md border border-border bg-card">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${item.name}`}
                        onClick={() => updateQty(item.id, -1)}
                        className="flex h-6 w-6 items-center justify-center text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                      >
                        <Minus className="h-3 w-3" aria-hidden="true" />
                      </button>
                      <span className="min-w-[1.75rem] text-center text-[11px] font-semibold tabular-nums text-foreground">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${item.name}`}
                        onClick={() => updateQty(item.id, 1)}
                        className="flex h-6 w-6 items-center justify-center text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                      >
                        <Plus className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </div>

                    <button
                      type="button"
                      aria-label={`Remove ${item.name}`}
                      onClick={() => removeItem(item.id)}
                      className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px] text-muted-foreground transition-colors hover:bg-muted hover:text-danger"
                    >
                      <Trash2 className="h-3 w-3" aria-hidden="true" />
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}

        {/* Promo code input */}
        <div className="border-t border-border/80 pt-4">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <TagIcon
                className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                type="text"
                value={promoInput}
                onChange={(e) => {
                  setPromoInput(e.target.value);
                  setPromoError('');
                }}
                placeholder="Promo code (e.g. SAVE15)"
                aria-label="Promo code"
                className="h-9 w-full rounded-lg border border-input bg-background pl-8 pr-3 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/20"
              />
            </div>
            <Button type="button" variant="outline" size="sm" onClick={applyPromo}>
              Apply
            </Button>
          </div>
          {promoError && <p className="mt-1.5 text-[11px] text-danger">{promoError}</p>}
          {appliedPromo && (
            <div className="mt-2 flex items-center justify-between rounded-lg bg-emerald-500/10 px-2.5 py-1.5 text-[11px] text-emerald-700 dark:text-emerald-400">
              <span className="inline-flex items-center gap-1 font-medium">
                <Check className="h-3 w-3" aria-hidden="true" />
                {appliedPromo} — {PROMO_CODES[appliedPromo].label}
              </span>
              <button
                type="button"
                onClick={() => setAppliedPromo(null)}
                className="font-semibold underline underline-offset-2"
              >
                Remove
              </button>
            </div>
          )}
        </div>

        {/* Price breakdown */}
        <div className="space-y-2 border-t border-border/80 pt-4 text-xs">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="tabular-nums text-foreground">${totals.subtotal.toFixed(2)}</span>
          </div>
          {totals.discount > 0 && (
            <div className="flex justify-between text-success">
              <span>Discount ({appliedPromo})</span>
              <span className="tabular-nums">-${totals.discount.toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="text-muted-foreground">Shipping</span>
            <span className={`tabular-nums ${totals.shipping === 0 ? 'font-medium text-success' : 'text-foreground'}`}>
              {totals.shipping === 0 ? 'Free' : `$${totals.shipping.toFixed(2)}`}
            </span>
          </div>
          <div className="flex justify-between border-t border-border/80 pt-2.5 text-sm font-bold text-foreground">
            <span>Total due</span>
            <span className="tabular-nums">${totals.total.toFixed(2)}</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex-col items-stretch gap-2 border-t border-border/80 bg-muted/25 p-5">
        <Button
          type="button"
          variant={checkedOut ? 'success' : 'primary'}
          size="md"
          block
          disabled={items.length === 0}
          onClick={() => setCheckedOut(true)}
        >
          {checkedOut ? (
            <>
              <Check className="mr-1.5 h-4 w-4" aria-hidden="true" />
              Order confirmed
            </>
          ) : (
            <>
              <Lock className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
              Pay ${totals.total.toFixed(2)}
            </>
          )}
        </Button>
        <p role="status" className="text-center text-[11px] text-muted-foreground">
          {checkedOut ? 'Receipt dispatched to your billing email.' : '256-bit TLS encrypted · 30-day easy returns'}
        </p>
      </CardFooter>
    </Card>
  );
}
