import React, { useEffect, useRef, useState } from 'react';
import { Badge, Button } from 'kalki-ui';
import { ArrowUpRight, Check, Clock, Copy, Gauge, Zap } from 'lucide-react';

const ENDPOINTS = [
  { route: 'POST /v1/events/ingest', count: 6820, share: 68 },
  { route: 'GET /v1/metrics/query', count: 2340, share: 23 },
  { route: 'POST /v1/webhooks/test', count: 840, share: 9 },
];

const TooManyRequests429: React.FC = () => {
  const [resetSeconds, setResetSeconds] = useState(42);
  const [copiedHeader, setCopiedHeader] = useState(false);
  const [upgradeRequested, setUpgradeRequested] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setResetSeconds((prev) => (prev <= 1 ? 60 : prev - 1));
    }, 1000);
    return () => {
      window.clearInterval(interval);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyHeader = async () => {
    try {
      await navigator.clipboard.writeText(`Retry-After: ${resetSeconds}`);
    } catch {
      // Clipboard may be restricted in sandboxed frames.
    }
    setCopiedHeader(true);
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopiedHeader(false), 1500);
  };

  return (
    <section className="mx-auto w-full max-w-4xl overflow-hidden rounded-2xl border border-border bg-card text-foreground shadow-sm">
      {/* Top Throttle Header */}
      <div className="flex flex-col gap-4 border-b border-border bg-muted/35 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-500/25 bg-amber-500/10 text-warning">
            <Gauge className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="danger" size="sm" pill>
                429 Rate Limited
              </Badge>
              <span className="font-mono text-xs text-muted-foreground">Workspace: Pro Plan</span>
            </div>
            <h2 className="mt-1.5 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
              API quota exhausted for this window
            </h2>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            handleCopyHeader().catch(() => undefined);
          }}
          className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-border bg-background px-3 py-1.5 font-mono text-xs font-medium text-foreground hover:bg-muted sm:self-center"
        >
          <span>Retry-After: {resetSeconds}s</span>
          {copiedHeader ? (
            <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
          ) : (
            <Copy className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Quota KPIs & Progress Bar */}
      <div className="space-y-6 p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-border bg-background p-4">
            <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Requests Used</p>
            <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-danger">10,000</p>
            <p className="mt-0.5 text-xs text-muted-foreground">of 10,000 / min allowance</p>
          </div>
          <div className="rounded-xl border border-border bg-background p-4">
            <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Remaining</p>
            <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-foreground">0</p>
            <p className="mt-0.5 text-xs text-muted-foreground">Requests temporarily paused</p>
          </div>
          <div className="rounded-xl border border-border bg-background p-4">
            <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Window Resets In</p>
            <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-2xl font-bold tabular-nums text-foreground">
              <Clock className="h-5 w-5 text-warning" aria-hidden="true" />
              00:{String(resetSeconds).padStart(2, '0')}
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">Rolling 60-second bucket</p>
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="font-semibold text-foreground">Minute quota utilization</span>
            <span className="font-mono font-semibold tabular-nums text-danger">100%</span>
          </div>
          <div
            className="h-3 w-full overflow-hidden rounded-full bg-muted"
            role="progressbar"
            aria-valuenow={100}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="API rate limit utilization"
          >
            <div className="h-full w-full rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500" />
          </div>
        </div>

        {/* Endpoint Breakdown */}
        <div className="rounded-xl border border-border bg-background p-4">
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Top consumers in this window
          </h3>
          <ul className="space-y-3">
            {ENDPOINTS.map((ep) => (
              <li key={ep.route} className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <code className="truncate font-mono text-foreground">{ep.route}</code>
                  <span className="shrink-0 font-mono tabular-nums text-muted-foreground">
                    {ep.count.toLocaleString()} req ({ep.share}%)
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${ep.share}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Plan Upgrade Strip */}
        <div className="flex flex-col gap-4 rounded-xl border border-blue-500/25 bg-blue-500/5 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-500/25 bg-blue-500/10 text-primary">
              <Zap className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">
                Scale Plan unlocks 100,000 requests / min
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Includes burst protection, dedicated rate buckets per token, and webhook replay queues.
              </p>
              {upgradeRequested && (
                <p role="status" className="mt-1.5 text-xs font-medium text-success">
                  Upgrade preview ready — billing team notified to adjust your quota limit.
                </p>
              )}
            </div>
          </div>

          <Button
            type="button"
            variant={upgradeRequested ? 'success' : 'primary'}
            size="sm"
            onClick={() => setUpgradeRequested(true)}
            className="shrink-0"
          >
            {upgradeRequested ? 'Upgrade queued' : 'Upgrade to Scale'}
            <ArrowUpRight className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default TooManyRequests429;
