import { useState } from 'react';
import { NumberFormatter, RollingNumber, SegmentedControl } from 'kalki-ui';

const MAP: Record<string, number> = { Week: 19400, Month: 84290, Year: 1011480 };

export default function LiveMetricsTickerCard() {
  const [period, setPeriod] = useState('Month');
  return (
    <div className="mx-auto w-full max-w-md space-y-4 rounded-2xl border border-border bg-card p-5 text-center">
      <SegmentedControl size="xs" fullWidth data={['Week', 'Month', 'Year']} value={period} onChange={setPeriod} />
      <RollingNumber value={MAP[period]} format={(v) => `$${Math.round(v).toLocaleString()}`} className="text-3xl font-bold text-foreground" />
      <p className="text-xs text-muted-foreground">Avg order: <NumberFormatter value={142.5} style="currency" currency="USD" className="font-mono font-semibold text-foreground" /></p>
    </div>
  );
}
