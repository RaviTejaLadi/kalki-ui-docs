import { useId } from 'react';
import { Activity, ArrowDownRight, ArrowUpRight, DollarSign, Users, Zap } from 'lucide-react';
import { Badge, Card, CardContent } from 'kalki-ui';

interface KpiItem {
  id: string;
  label: string;
  value: string;
  delta: string;
  trend: 'up' | 'down';
  badgeVariant: 'success' | 'warning' | 'danger' | 'info';
  note: string;
  stroke: string;
  icon: typeof DollarSign;
  points: number[];
}

const KPI_ITEMS: KpiItem[] = [
  {
    id: 'mrr',
    label: 'Monthly Recurring Revenue',
    value: '$84,260',
    delta: '+12.4%',
    trend: 'up',
    badgeVariant: 'success',
    note: 'vs. $74,960 last month',
    stroke: 'var(--success)',
    icon: DollarSign,
    points: [38, 42, 40, 48, 52, 49, 57, 63, 68, 74, 79, 86],
  },
  {
    id: 'workspaces',
    label: 'Active Workspaces',
    value: '3,842',
    delta: '+8.1%',
    trend: 'up',
    badgeVariant: 'success',
    note: '289 added this cycle',
    stroke: 'var(--primary)',
    icon: Users,
    points: [44, 46, 51, 50, 56, 61, 60, 64, 71, 73, 76, 82],
  },
  {
    id: 'latency',
    label: 'Avg. API Latency',
    value: '42 ms',
    delta: '-14.2%',
    trend: 'down',
    badgeVariant: 'success',
    note: 'p95 steady at 96 ms',
    stroke: 'var(--info)',
    icon: Zap,
    points: [72, 68, 65, 69, 62, 58, 56, 51, 53, 47, 45, 42],
  },
  {
    id: 'churn',
    label: 'Net Logo Churn',
    value: '1.84%',
    delta: '+0.2%',
    trend: 'up',
    badgeVariant: 'warning',
    note: 'Target ceiling: 2.00%',
    stroke: 'var(--warning)',
    icon: Activity,
    points: [34, 38, 36, 40, 42, 39, 44, 48, 46, 51, 53, 55],
  },
];

const buildSparklinePaths = (points: number[], width = 120, height = 36) => {
  const min = Math.min(...points);
  const max = Math.max(...points);
  const span = Math.max(1, max - min);
  const padY = 4;
  const stepX = width / (points.length - 1);

  const coords = points.map((value, idx) => {
    const x = idx * stepX;
    const y = height - padY - ((value - min) / span) * (height - padY * 2);
    return { x, y };
  });

  const line = coords.map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`).join(' ');
  const area = `${line} L ${width} ${height} L 0 ${height} Z`;
  const last = coords[coords.length - 1];
  return { line, area, last };
};

const DashKpiStrip = () => {
  const baseId = useId();

  return (
    <section className="w-full px-4 py-6 sm:px-6 lg:px-8" aria-label="Key performance indicators">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-[1rem] leading-6 font-bold tracking-tight text-foreground">Workspace overview</h2>
          <p className="text-xs text-muted-foreground">Live rolling snapshot over the last 30 days</p>
        </div>
        <Badge variant="outline" pill size="sm" className="inline-flex items-center gap-1.5 font-mono text-[11px]">
          <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
          Updated 2m ago
        </Badge>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {KPI_ITEMS.map((item) => {
          const Icon = item.icon;
          const gradientId = `${baseId}-${item.id}`;
          const { line, area, last } = buildSparklinePaths(item.points);

          return (
            <Card key={item.id} className="shadow-sm transition-colors hover:border-primary">
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs font-medium text-muted-foreground">{item.label}</span>
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                    style={{
                      backgroundColor: `color-mix(in srgb, ${item.stroke} 14%, transparent)`,
                      color: item.stroke,
                    }}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <div className="mt-3 flex items-baseline justify-between gap-2">
                  <span className="text-2xl font-bold tabular-nums tracking-tight text-foreground">{item.value}</span>
                  <Badge variant={item.badgeVariant} pill size="sm" className="inline-flex items-center gap-0.5 tabular-nums">
                    {item.trend === 'up' ? (
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    ) : (
                      <ArrowDownRight className="h-3 w-3" aria-hidden="true" />
                    )}
                    {item.delta}
                  </Badge>
                </div>

                <div className="mt-3">
                  <svg
                    viewBox="0 0 120 36"
                    className="h-9 w-full overflow-visible"
                    role="img"
                    aria-label={`${item.label} trend sparkline`}
                  >
                    <defs>
                      <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={item.stroke} stopOpacity="0.24" />
                        <stop offset="100%" stopColor={item.stroke} stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path d={area} fill={`url(#${gradientId})`} />
                    <path
                      d={line}
                      fill="none"
                      stroke={item.stroke}
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx={last.x} cy={last.y} r="3" fill={item.stroke} />
                  </svg>
                </div>

                <p className="mt-2 text-[11px] text-muted-foreground">{item.note}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
};

export default DashKpiStrip;
