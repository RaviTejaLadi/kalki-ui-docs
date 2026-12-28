import { useEffect, useRef, useState } from 'react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardFooter,
} from 'kalki-ui';
import { Check, Minus, Plus, ShoppingBag, Star } from 'lucide-react';

interface Finish {
  id: string;
  label: string;
  swatch: string;
  shell: string;
  accent: string;
}

const FINISHES: Finish[] = [
  { id: 'obsidian', label: 'Obsidian', swatch: '#27272a', shell: '#3f3f46', accent: '#18181b' },
  { id: 'mist', label: 'Mist Silver', swatch: '#d4d4d8', shell: '#e4e4e7', accent: '#a1a1aa' },
  { id: 'midnight', label: 'Midnight Blue', swatch: '#1e3a5f', shell: '#2b4f7d', accent: '#14263f' },
  { id: 'sage', label: 'Sage Green', swatch: '#5f7464', shell: '#768f7b', accent: '#425246' },
];

const UNIT_PRICE = 249;

const CardSix = () => {
  const [selectedFinish, setSelectedFinish] = useState<Finish>(FINISHES[0]);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleAdd = () => {
    setAdded(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setAdded(false), 2000);
  };

  return (
    <Card className="w-full max-w-[26rem] overflow-hidden border-border/85 bg-card shadow-sm">
      {/* Custom SVG Product Stage */}
      <div className="relative flex h-48 items-center justify-center border-b border-border/75 bg-gradient-to-b from-muted/60 to-muted/25">
        <div className="absolute left-3.5 top-3.5">
          <Badge variant="primary" pill size="sm">
            New arrival
          </Badge>
        </div>
        <div className="absolute right-3.5 top-3.5">
          <Badge variant="success" pill size="sm">
            In stock
          </Badge>
        </div>

        <svg
          viewBox="0 0 220 150"
          className="h-36 w-52 drop-shadow-md transition-all duration-300"
          role="img"
          aria-label={`Studio One Wireless Headphones in ${selectedFinish.label}`}
        >
          {/* Headband */}
          <path
            d="M52 84 C52 28, 168 28, 168 84"
            fill="none"
            stroke={selectedFinish.shell}
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M64 80 C64 38, 156 38, 156 80"
            fill="none"
            stroke={selectedFinish.accent}
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.55"
          />
          {/* Ear cups */}
          <rect
            x="38"
            y="74"
            width="28"
            height="52"
            rx="14"
            fill={selectedFinish.shell}
            stroke={selectedFinish.accent}
            strokeWidth="2"
          />
          <rect
            x="154"
            y="74"
            width="28"
            height="52"
            rx="14"
            fill={selectedFinish.shell}
            stroke={selectedFinish.accent}
            strokeWidth="2"
          />
          {/* Cushions */}
          <rect x="60" y="79" width="9" height="42" rx="4.5" fill={selectedFinish.accent} />
          <rect x="151" y="79" width="9" height="42" rx="4.5" fill={selectedFinish.accent} />
        </svg>
      </div>

      <CardContent className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-lg font-semibold tracking-[-0.02em] text-foreground">
              Studio One ANC
            </h3>
            <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-0.5 font-medium text-amber-500">
                <Star className="h-3.5 w-3.5 fill-amber-500" aria-hidden="true" />
                4.9
              </span>
              <span aria-hidden="true">·</span>
              <span>128 verified reviews</span>
            </p>
          </div>
          <p className="shrink-0 font-mono text-xl font-bold tabular-nums text-foreground">
            ${UNIT_PRICE * quantity}
          </p>
        </div>

        {/* Finish Swatches */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-foreground">Finish</span>
            <span className="text-muted-foreground">{selectedFinish.label}</span>
          </div>
          <div className="flex items-center gap-2.5" role="group" aria-label="Select finish">
            {FINISHES.map((finish) => {
              const active = selectedFinish.id === finish.id;
              return (
                <button
                  key={finish.id}
                  type="button"
                  aria-label={finish.label}
                  aria-pressed={active}
                  onClick={() => setSelectedFinish(finish)}
                  className={`flex h-7 w-7 items-center justify-center rounded-full border transition-all ${
                    active
                      ? 'ring-2 ring-primary ring-offset-2 ring-offset-card'
                      : 'border-border hover:scale-105'
                  }`}
                  style={{ backgroundColor: finish.swatch }}
                />
              );
            })}
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex items-center gap-2.5 border-t border-border/75 pt-4">
        {/* Quantity stepper pill */}
        <div
          className="inline-flex items-center rounded-full border border-border bg-muted/50 p-0.5"
          role="group"
          aria-label="Quantity selector"
        >
          <button
            type="button"
            aria-label="Decrease quantity"
            disabled={quantity <= 1}
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="inline-flex h-7 w-7 items-center justify-center rounded-full text-foreground transition-colors hover:bg-card disabled:opacity-40"
          >
            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <span className="min-w-[24px] text-center font-mono text-xs font-semibold tabular-nums text-foreground">
            {quantity}
          </span>
          <button
            type="button"
            aria-label="Increase quantity"
            disabled={quantity >= 9}
            onClick={() => setQuantity((q) => Math.min(9, q + 1))}
            className="inline-flex h-7 w-7 items-center justify-center rounded-full text-foreground transition-colors hover:bg-card disabled:opacity-40"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <Button
          variant={added ? 'success' : 'primary'}
          size="md"
          rounded
          block
          className="flex-1"
          onClick={handleAdd}
        >
          {added ? (
            <>
              <Check className="h-4 w-4" aria-hidden="true" />
              Added {quantity} to bag
            </>
          ) : (
            <>
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              Add to cart
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default CardSix;
