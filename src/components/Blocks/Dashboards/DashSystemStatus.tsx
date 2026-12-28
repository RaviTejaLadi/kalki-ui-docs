import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, RefreshCw, Server } from 'lucide-react';
import { Badge, Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from 'kalki-ui';

type DayState = 'ok' | 'degraded' | 'outage';

interface ServiceItem {
  id: string;
  name: string;
  region: string;
  uptime: string;
  latencyMs: number;
  status: 'Operational' | 'Degraded';
  history: DayState[];
}

const makeHistory = (degradedDays: number[], outageDays: number[] = []): DayState[] =>
  Array.from({ length: 30 }, (_, idx) => {
    const day = idx + 1;
    if (outageDays.includes(day)) return 'outage';
    if (degradedDays.includes(day)) return 'degraded';
    return 'ok';
  });

const SERVICES: ServiceItem[] = [
  { id: 'api', name: 'API Gateway', region: 'Global Edge', uptime: '99.99%', latencyMs: 38, status: 'Operational', history: makeHistory([14]) },
  { id: 'cdn', name: 'Asset & Edge CDN', region: '34 PoPs', uptime: '100.0%', latencyMs: 19, status: 'Operational', history: makeHistory([]) },
  { id: 'auth', name: 'Auth & SAML SSO', region: 'us-west / eu-central', uptime: '99.95%', latencyMs: 54, status: 'Operational', history: makeHistory([8, 22]) },
  { id: 'db', name: 'Postgres Primary', region: 'us-west-2', uptime: '99.98%', latencyMs: 12, status: 'Operational', history: makeHistory([19]) },
  { id: 'hooks', name: 'Webhook Delivery Queue', region: 'Multi-AZ', uptime: '99.81%', latencyMs: 148, status: 'Degraded', history: makeHistory([26, 29], [28]) },
];

const BAR_COLOR: Record<DayState, string> = {
  ok: 'var(--success)',
  degraded: 'var(--warning)',
  outage: 'var(--danger)',
};

const STATE_LABEL: Record<DayState, string> = {
  ok: '100% operational',
  degraded: 'Elevated latency',
  outage: 'Brief incident (7m)',
};

const DashSystemStatus = () => {
  const [selectedInfo, setSelectedInfo] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);
  const [lastChecked, setLastChecked] = useState('Just now');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleRefresh = () => {
    if (checking) return;
    setChecking(true);
    timerRef.current = window.setTimeout(() => {
      setChecking(false);
      setLastChecked('Checked moments ago');
    }, 600);
  };

  return (
    <Card className="mx-auto w-full max-w-4xl shadow-sm">
      <CardHeader className="border-b border-border pb-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-success"
              style={{ backgroundColor: 'color-mix(in srgb, var(--success) 14%, transparent)' }}
            >
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <CardTitle className="text-lg">System status monitor</CardTitle>
                <Badge variant="success" pill size="sm">
                  99.95% avg uptime
                </Badge>
              </div>
              <CardDescription>
                4 of 5 core services operating normally · {lastChecked}
              </CardDescription>
            </div>
          </div>

          <Button type="button" variant="outline" size="sm" onClick={handleRefresh} disabled={checking} className="gap-1.5 self-start sm:self-auto">
            <RefreshCw className={`h-3.5 w-3.5 ${checking ? 'animate-spin' : ''}`} aria-hidden="true" />
            {checking ? 'Checking…' : 'Refresh'}
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-4 pt-5">
        {selectedInfo && (
          <div className="rounded-lg border border-border bg-muted/40 px-3 py-2 text-xs text-foreground" role="status">
            {selectedInfo}
          </div>
        )}

        <div className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-background">
          {SERVICES.map((service) => (
            <div key={service.id} className="space-y-2.5 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <Server className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                  <span className="text-sm font-semibold text-foreground">{service.name}</span>
                  <span className="hidden text-xs text-muted-foreground sm:inline">{service.region}</span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">
                    {service.latencyMs} ms
                  </span>
                  <span className="font-mono text-xs font-semibold tabular-nums text-foreground">
                    {service.uptime}
                  </span>
                  <Badge variant={service.status === 'Operational' ? 'success' : 'warning'} pill size="sm">
                    {service.status}
                  </Badge>
                </div>
              </div>

              {/* 30-day bar history */}
              <div
                className="flex h-6 items-end gap-[3px]"
                role="group"
                aria-label={`${service.name} 30-day uptime bars`}
              >
                {service.history.map((state, idx) => {
                  const day = idx + 1;
                  return (
                    <button
                      key={day}
                      type="button"
                      aria-label={`${service.name}, Day ${day}: ${STATE_LABEL[state]}`}
                      onMouseEnter={() => setSelectedInfo(`${service.name} · Day ${day} of 30 — ${STATE_LABEL[state]}`)}
                      onFocus={() => setSelectedInfo(`${service.name} · Day ${day} of 30 — ${STATE_LABEL[state]}`)}
                      onClick={() => setSelectedInfo(`${service.name} · Day ${day} of 30 — ${STATE_LABEL[state]}`)}
                      className="h-full flex-1 rounded-[2px] transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                      style={{ backgroundColor: BAR_COLOR[state] }}
                    />
                  );
                })}
              </div>

              <div className="flex items-center justify-between text-[10px] text-muted-foreground">
                <span>30 days ago</span>
                <span>Today</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>

      <CardFooter className="flex-wrap justify-between gap-2 border-t border-border bg-muted/25 py-3 text-[11px] text-muted-foreground">
        <div className="flex flex-wrap items-center gap-4">
          {([
            { label: 'Operational', color: 'var(--success)' },
            { label: 'Degraded', color: 'var(--warning)' },
            { label: 'Incident', color: 'var(--danger)' },
          ] as const).map((item) => (
            <span key={item.label} className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-[2px]" style={{ backgroundColor: item.color }} aria-hidden="true" />
              {item.label}
            </span>
          ))}
        </div>
        <span>Hover or click any bar for daily notes</span>
      </CardFooter>
    </Card>
  );
};

export default DashSystemStatus;
