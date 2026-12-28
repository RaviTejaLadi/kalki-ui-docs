import React, { useEffect, useState } from 'react';
import { Badge, Button } from 'kalki-ui';
import { Bell, CalendarClock, Check, CheckCircle2, Circle, Loader2, Wrench } from 'lucide-react';

interface MaintenanceStep {
  title: string;
  detail: string;
  state: 'done' | 'active' | 'pending';
}

const CHECKLIST: MaintenanceStep[] = [
  { title: 'Database snapshot verified', detail: 'Encrypted point-in-time backup stored.', state: 'done' },
  { title: 'Primary schema migration', detail: 'Applying zero-lock index updates across shards.', state: 'active' },
  { title: 'Edge cache warmup', detail: 'Pre-hydrating high-traffic API responses.', state: 'pending' },
  { title: 'Post-release smoke checks', detail: 'End-to-end synthetic traffic validation.', state: 'pending' },
];

const SERVICES = [
  { name: 'Web Console', status: 'Maintenance' },
  { name: 'Public REST API', status: 'Read-only' },
  { name: 'Webhook Delivery', status: 'Queued' },
  { name: 'Docs & CDN', status: 'Operational' },
];

const UnderMaintenance503: React.FC = () => {
  const [remainingSeconds, setRemainingSeconds] = useState(4965);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemainingSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const hours = String(Math.floor(remainingSeconds / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((remainingSeconds % 3600) / 60)).padStart(2, '0');
  const seconds = String(remainingSeconds % 60).padStart(2, '0');

  const handleSubscribe = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError(null);
    setSubscribed(true);
  };

  return (
    <section className="w-full bg-background px-4 py-12 text-foreground sm:px-6 lg:px-10 lg:py-16">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Panel: ETA Window & Live Checklist */}
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-7 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="warning" size="sm" pill>
                <Wrench className="mr-1 h-3 w-3" aria-hidden="true" />
                503 Scheduled Maintenance
              </Badge>
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
                UTC 16:00 – 17:30
              </span>
            </div>

            <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              We&apos;re upgrading core storage nodes
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              This planned window adds faster read replicas and lowers p95 query latency. No action is needed on your
              part — queued events will flush automatically when we return.
            </p>

            {/* Countdown Boxes */}
            <div className="mt-6 grid grid-cols-3 gap-3 sm:max-w-sm">
              {[
                { label: 'Hours', value: hours },
                { label: 'Minutes', value: minutes },
                { label: 'Seconds', value: seconds },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className="rounded-xl border border-border bg-background px-3 py-3 text-center"
                >
                  <span className="font-mono text-2xl font-bold tabular-nums text-foreground sm:text-3xl">
                    {unit.value}
                  </span>
                  <span className="mt-0.5 block text-[10.5px] font-medium uppercase tracking-wider text-muted-foreground">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Maintenance Checklist */}
            <ol className="mt-6 space-y-3 border-t border-border pt-5">
              {CHECKLIST.map((step) => (
                <li key={step.title} className="flex items-start gap-3">
                  <span className="mt-0.5 shrink-0">
                    {step.state === 'done' && <CheckCircle2 className="h-4 w-4 text-success" aria-hidden="true" />}
                    {step.state === 'active' && (
                      <Loader2 className="h-4 w-4 animate-spin text-warning" aria-hidden="true" />
                    )}
                    {step.state === 'pending' && <Circle className="h-4 w-4 text-muted-foreground" aria-hidden="true" />}
                  </span>
                  <div className="min-w-0">
                    <p
                      className={`text-sm font-medium ${
                        step.state === 'pending' ? 'text-muted-foreground' : 'text-foreground'
                      }`}
                    >
                      {step.title}
                    </p>
                    <p className="text-xs text-muted-foreground">{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Right Panel: Email Notification Form */}
          <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-7 lg:col-span-5">
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/25 bg-blue-500/10 text-primary">
                <Bell className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-bold tracking-tight text-foreground">Get notified the moment we&apos;re back</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                We&apos;ll send a single email when all services pass post-maintenance verification and resume normal
                traffic.
              </p>

              {subscribed ? (
                <div
                  role="status"
                  className="mt-6 space-y-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4"
                >
                  <div className="flex items-start gap-2.5 text-xs text-emerald-800 dark:text-emerald-300">
                    <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-semibold">You&apos;re on the alert list</p>
                      <p className="mt-0.5 opacity-90">Updates will be sent to {email.trim()}.</p>
                    </div>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="xs"
                    onClick={() => {
                      setSubscribed(false);
                      setEmail('');
                    }}
                  >
                    Use a different email
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="mt-6 space-y-3" noValidate>
                  <div>
                    <label htmlFor="maint-email" className="mb-1 block text-xs font-medium text-foreground">
                      Work email
                    </label>
                    <input
                      id="maint-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder="you@company.com"
                      className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>
                  {error && (
                    <p role="alert" className="text-xs font-medium text-danger">
                      {error}
                    </p>
                  )}
                  <Button type="submit" variant="primary" size="md" block>
                    Subscribe to status alerts
                  </Button>
                </form>
              )}
            </div>

            <p className="mt-6 border-t border-border/70 pt-4 text-[11px] text-muted-foreground">
              Estimated completion window is updated automatically every 60 seconds.
            </p>
          </div>
        </div>

        {/* Affected Services Strip */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => (
            <div
              key={service.name}
              className="flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3 text-xs shadow-sm"
            >
              <span className="font-medium text-foreground">{service.name}</span>
              <Badge
                variant={
                  service.status === 'Operational'
                    ? 'success'
                    : service.status === 'Maintenance'
                    ? 'warning'
                    : 'info'
                }
                size="sm"
                pill
              >
                {service.status}
              </Badge>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UnderMaintenance503;
