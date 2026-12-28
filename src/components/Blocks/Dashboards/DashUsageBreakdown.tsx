import { useState } from 'react';
import { ArrowUpRight, Cpu, Database, Gauge, HardDrive, Sparkles } from 'lucide-react';
import { Alert, AlertBody, Badge, Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from 'kalki-ui';

interface QuotaMetric {
  id: string;
  label: string;
  used: number;
  limit: number;
  unit: string;
  note: string;
  icon: typeof Cpu;
}

const METRICS: QuotaMetric[] = [
  { id: 'compute', label: 'Compute hours', used: 142, limit: 200, unit: 'hrs', note: '58 hrs remaining in cycle', icon: Cpu },
  { id: 'bandwidth', label: 'Edge bandwidth', used: 820, limit: 1000, unit: 'GB', note: 'Approaching soft alert at 85%', icon: Gauge },
  { id: 'storage', label: 'Blob storage', used: 46, limit: 100, unit: 'GB', note: 'Snapshots occupy 12 GB', icon: HardDrive },
  { id: 'builds', label: 'CI build minutes', used: 1880, limit: 2000, unit: 'min', note: 'Projected overage in 3 days', icon: Database },
];

const getBarTone = (percent: number) => {
  if (percent >= 90) return { color: 'var(--danger)', variant: 'danger' as const, label: 'Critical' };
  if (percent >= 75) return { color: 'var(--warning)', variant: 'warning' as const, label: 'High' };
  return { color: 'var(--primary)', variant: 'success' as const, label: 'Healthy' };
};

const DashUsageBreakdown = () => {
  const [previewUpgrade, setPreviewUpgrade] = useState(false);

  return (
    <Card className="mx-auto w-full max-w-4xl shadow-sm">
      <CardHeader className="border-b border-border pb-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <CardTitle className="text-lg">Resource quota usage</CardTitle>
              <Badge variant="primary" pill size="sm">
                Pro Plan
              </Badge>
            </div>
            <CardDescription className="mt-1">
              Current billing cycle resets in 12 days · Automatic soft alerts enabled at 80%
            </CardDescription>
          </div>
          <span className="font-mono text-xs tabular-nums text-muted-foreground">Nov 01 – Nov 30</span>
        </div>
      </CardHeader>

      <CardContent className="space-y-4 pt-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {METRICS.map((metric) => {
            const Icon = metric.icon;
            const percent = Math.min(100, Math.round((metric.used / metric.limit) * 100));
            const tone = getBarTone(percent);

            return (
              <div key={metric.id} className="rounded-xl border border-border bg-background p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                      style={{
                        backgroundColor: `color-mix(in srgb, ${tone.color} 14%, transparent)`,
                        color: tone.color,
                      }}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-foreground">{metric.label}</div>
                      <div className="font-mono text-xs tabular-nums text-muted-foreground">
                        {metric.used.toLocaleString()} / {metric.limit.toLocaleString()} {metric.unit}
                      </div>
                    </div>
                  </div>
                  <Badge variant={tone.variant} pill size="sm" className="font-mono tabular-nums">
                    {percent}%
                  </Badge>
                </div>

                <div
                  role="progressbar"
                  aria-label={metric.label}
                  aria-valuenow={percent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="h-2 w-full overflow-hidden rounded-full bg-muted"
                >
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${percent}%`, backgroundColor: tone.color }}
                  />
                </div>

                <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                  <span>{metric.note}</span>
                  <span className="font-medium text-foreground">{tone.label}</span>
                </div>
              </div>
            );
          })}
        </div>

        {previewUpgrade && (
          <Alert variant="info" role="status">
            <AlertBody className="mt-0">
              Scale Plan preview: 1,000 compute hrs, 5 TB edge bandwidth, 1 TB storage, and 10,000 CI build minutes
              for $99/month. Contact billing to apply immediately without downtime.
            </AlertBody>
          </Alert>
        )}
      </CardContent>

      <CardFooter className="flex max-sm:flex-col gap-3 border-t border-border bg-muted/25 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-2.5 text-xs text-muted-foreground">
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <span>
            Build minutes are projected to hit 100% before cycle end. Upgrade to Scale to avoid queued deploys.
          </span>
        </div>
        <Button
          type="button"
          variant="primary"
          size="sm"
          onClick={() => setPreviewUpgrade((prev) => !prev)}
          className="shrink-0 gap-1.5"
        >
          {previewUpgrade ? 'Hide Scale preview' : 'Upgrade to Scale'}
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Button>
      </CardFooter>
    </Card>
  );
};

export default DashUsageBreakdown;
