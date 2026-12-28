import { useMemo, useState } from 'react';
import { ArrowUpRight, TrendingUp } from 'lucide-react';
import { Badge, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from 'kalki-ui';

type PeriodKey = '7D' | '30D' | '12M';

interface DataPoint {
  label: string;
  revenue: number;
  orders: number;
  delta: string;
}

const PERIOD_DATA: Record<PeriodKey, { total: string; delta: string; target: number; points: DataPoint[] }> = {
  '7D': {
    total: '$19,420',
    delta: '+9.6%',
    target: 86,
    points: [
      { label: 'Mon', revenue: 2180, orders: 42, delta: '+4.2%' },
      { label: 'Tue', revenue: 2640, orders: 51, delta: '+7.8%' },
      { label: 'Wed', revenue: 2490, orders: 48, delta: '+5.1%' },
      { label: 'Thu', revenue: 3120, orders: 64, delta: '+13.4%' },
      { label: 'Fri', revenue: 3680, orders: 72, delta: '+18.2%' },
      { label: 'Sat', revenue: 2890, orders: 55, delta: '+6.9%' },
      { label: 'Sun', revenue: 2420, orders: 44, delta: '+3.4%' },
    ],
  },
  '30D': {
    total: '$84,260',
    delta: '+12.4%',
    target: 92,
    points: [
      { label: 'W1', revenue: 16200, orders: 312, delta: '+8.1%' },
      { label: 'W2', revenue: 19400, orders: 368, delta: '+11.5%' },
      { label: 'W3', revenue: 22950, orders: 421, delta: '+15.8%' },
      { label: 'W4', revenue: 25710, orders: 482, delta: '+14.2%' },
    ],
  },
  '12M': {
    total: '$892,400',
    delta: '+28.7%',
    target: 98,
    points: [
      { label: 'Jan', revenue: 54000, orders: 910, delta: '+12%' },
      { label: 'Feb', revenue: 58200, orders: 980, delta: '+14%' },
      { label: 'Mar', revenue: 63400, orders: 1090, delta: '+16%' },
      { label: 'Apr', revenue: 61800, orders: 1040, delta: '+15%' },
      { label: 'May', revenue: 69500, orders: 1180, delta: '+21%' },
      { label: 'Jun', revenue: 73100, orders: 1245, delta: '+24%' },
      { label: 'Jul', revenue: 76400, orders: 1310, delta: '+27%' },
      { label: 'Aug', revenue: 79800, orders: 1390, delta: '+29%' },
      { label: 'Sep', revenue: 84200, orders: 1465, delta: '+31%' },
      { label: 'Oct', revenue: 86900, orders: 1510, delta: '+33%' },
      { label: 'Nov', revenue: 91500, orders: 1620, delta: '+36%' },
      { label: 'Dec', revenue: 93600, orders: 1690, delta: '+38%' },
    ],
  },
};

const formatCurrency = (value: number) =>
  value >= 1000 ? `$${(value / 1000).toFixed(value % 1000 === 0 ? 0 : 1)}k` : `$${value}`;

const DashRevenueChart = () => {
  const [period, setPeriod] = useState<PeriodKey>('12M');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const current = PERIOD_DATA[period];

  const stats = useMemo(() => {
    const maxVal = Math.max(...current.points.map((pt) => pt.revenue));
    const avgVal = current.points.reduce((sum, pt) => sum + pt.revenue, 0) / current.points.length;
    const peakPoint = current.points.find((pt) => pt.revenue === maxVal) ?? current.points[0];
    return { maxVal, avgVal, peakPoint };
  }, [current]);

  const activePoint = activeIndex !== null ? current.points[activeIndex] : null;

  return (
    <Card className="mx-auto w-full max-w-4xl shadow-sm">
      <CardHeader className="flex max-sm:flex-col gap-4 border-b border-border pb-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <CardTitle className="text-lg">Recurring revenue</CardTitle>
            <Badge variant="success" pill size="sm" className="inline-flex items-center gap-0.5 tabular-nums">
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              {current.delta}
            </Badge>
          </div>
          <CardDescription className="mt-1">
            Recognized subscription billing across all active plans
          </CardDescription>
          <div className="mt-2.5 flex items-baseline gap-2.5">
            <span className="text-3xl font-bold tabular-nums tracking-tight text-foreground">{current.total}</span>
            <span className="text-xs text-muted-foreground">
              {period === '7D' ? 'Past 7 days' : period === '30D' ? 'Past 30 days' : 'Full trailing year'}
            </span>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Chart timeframe"
          className="inline-flex shrink-0 items-center rounded-lg border border-border bg-muted/60 p-1"
        >
          {(['7D', '30D', '12M'] as PeriodKey[]).map((key) => {
            const selected = period === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  setPeriod(key);
                  setActiveIndex(null);
                }}
                className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                  selected ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {key}
              </button>
            );
          })}
        </div>
      </CardHeader>

      <CardContent className="pt-5">
        {/* Live hover/focus readout strip */}
        <div className="mb-4 flex min-h-[2rem] flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-muted/40 px-3 py-1.5 text-xs">
          {activePoint ? (
            <div className="flex flex-wrap items-center gap-3 tabular-nums" role="status">
              <span className="font-semibold text-foreground">{activePoint.label}</span>
              <span className="font-mono font-semibold text-primary">
                ${activePoint.revenue.toLocaleString()}
              </span>
              <span className="text-muted-foreground">{activePoint.orders.toLocaleString()} orders</span>
              <span className="font-medium text-success">{activePoint.delta}</span>
            </div>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-muted-foreground">
              <TrendingUp className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              Hover or focus any bar to inspect period revenue and order volume.
            </span>
          )}
        </div>

        {/* Responsive bar chart */}
        <div className="relative pt-2">
          <div className="grid grid-cols-12 gap-2">
            {/* Y-axis scale labels */}
            <div className="col-span-2 flex h-56 flex-col justify-between pr-2 text-right font-mono text-[10px] tabular-nums text-muted-foreground sm:col-span-1">
              <span>{formatCurrency(stats.maxVal)}</span>
              <span>{formatCurrency(Math.round(stats.maxVal * 0.5))}</span>
              <span>$0</span>
            </div>

            {/* Bars stage */}
            <div className="relative col-span-10 h-56 sm:col-span-11">
              <div className="pointer-events-none absolute inset-0 flex flex-col justify-between" aria-hidden="true">
                <div className="border-t border-dashed border-border" />
                <div className="border-t border-dashed border-border" />
                <div className="border-t border-border" />
              </div>

              <div className="relative flex h-full items-end gap-1.5 px-1 sm:gap-2.5">
                {current.points.map((point, index) => {
                  const pct = Math.max(8, Math.round((point.revenue / stats.maxVal) * 100));
                  const isActive = activeIndex === index;
                  const isPeak = point.label === stats.peakPoint.label;

                  return (
                    <div key={point.label} className="group relative flex h-full flex-1 flex-col items-center justify-end">
                      {isActive && (
                        <div
                          className="pointer-events-none absolute -top-2 z-10 -translate-y-full whitespace-nowrap rounded-lg border border-border bg-popover px-2.5 py-1.5 text-[11px] shadow-md"
                          aria-hidden="true"
                        >
                          <div className="font-semibold text-popover-foreground">
                            ${point.revenue.toLocaleString()}
                          </div>
                          <div className="text-[10px] text-muted-foreground">{point.orders} orders</div>
                        </div>
                      )}
                      <button
                        type="button"
                        aria-label={`${point.label}: $${point.revenue.toLocaleString()}, ${point.orders} orders, ${point.delta}`}
                        onMouseEnter={() => setActiveIndex(index)}
                        onMouseLeave={() => setActiveIndex(null)}
                        onFocus={() => setActiveIndex(index)}
                        onBlur={() => setActiveIndex(null)}
                        className="w-full rounded-t-md transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                        style={{
                          height: `${pct}%`,
                          backgroundColor: isActive || isPeak ? 'var(--primary)' : 'color-mix(in srgb, var(--primary) 34%, transparent)',
                        }}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* X-axis labels */}
          <div className="mt-2 grid grid-cols-12 gap-2">
            <div className="col-span-2 sm:col-span-1" />
            <div className="col-span-10 flex gap-1.5 px-1 sm:col-span-11 sm:gap-2.5">
              {current.points.map((point) => (
                <span key={point.label} className="flex-1 truncate text-center text-[10px] font-medium text-muted-foreground">
                  {point.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </CardContent>

      <CardFooter className="grid grid-cols-3 gap-4 border-t border-border bg-muted/25 py-3.5 text-left">
        <div>
          <div className="text-[11px] text-muted-foreground">Period average</div>
          <div className="font-mono text-sm font-semibold tabular-nums text-foreground">
            ${Math.round(stats.avgVal).toLocaleString()}
          </div>
        </div>
        <div>
          <div className="text-[11px] text-muted-foreground">Peak bucket</div>
          <div className="font-mono text-sm font-semibold tabular-nums text-foreground">
            {stats.peakPoint.label} · {formatCurrency(stats.peakPoint.revenue)}
          </div>
        </div>
        <div>
          <div className="text-[11px] text-muted-foreground">Target progress</div>
          <div className="font-mono text-sm font-semibold tabular-nums text-success">{current.target}%</div>
        </div>
      </CardFooter>
    </Card>
  );
};

export default DashRevenueChart;
