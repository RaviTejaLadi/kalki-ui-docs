import { useState } from 'react';
import { NumberFormatter, NumberInput, RangeSlider } from 'kalki-ui';

export default function PricingCalculatorInputs() {
  const [price, setPrice] = useState(29);
  const [range, setRange] = useState<[number, number]>([10, 40]);
  return (
    <div className="mx-auto w-full max-w-md space-y-4 rounded-2xl border border-border bg-card p-5">
      <h3 className="text-sm font-semibold text-foreground">Budget Estimator</h3>
      <NumberInput label="Unit price" prefix="$" min={5} max={200} value={price} onChange={(v) => setPrice(Number(v) || 0)} />
      <RangeSlider label="Seat band" min={5} max={100} value={range} onChange={setRange} showValue />
      <div className="flex items-center justify-between rounded-xl bg-muted/45 px-4 py-3 text-xs">
        <span className="text-muted-foreground">Estimated monthly total</span>
        <NumberFormatter value={price * range[1]} style="currency" currency="USD" className="font-mono text-base font-bold text-foreground" />
      </div>
    </div>
  );
}
