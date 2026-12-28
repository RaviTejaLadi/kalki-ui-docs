import { useState } from 'react';
import { CheckCircle2, Layers } from 'lucide-react';

const STATUS_SERVICES = [
  { name: 'Core API', latency: '21 ms', uptime: '100%' },
  { name: 'Edge CDN', latency: '14 ms', uptime: '99.99%' },
  { name: 'Webhooks', latency: '38 ms', uptime: '99.98%' },
];

const LEGAL_LINKS = ['Privacy', 'Terms', 'Security', 'Cookies'];

const CompactStatusFooter = () => {
  const [statusOpen, setStatusOpen] = useState(false);

  return (
    <footer className="relative border-t border-border bg-card text-foreground">
      <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 lg:px-8">
        {/* Optional Expandable Status Popover Panel */}
        {statusOpen && (
          <div className="mb-4 rounded-xl border border-border bg-background/85 p-3.5 shadow-sm">
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground">
                <CheckCircle2 className="size-3.5 text-emerald-500" aria-hidden="true" />
                Regional Service Health
              </span>
              <span className="text-3xs text-muted-foreground">Updated just now</span>
            </div>
            <div className="grid gap-2 sm:grid-cols-3">
              {STATUS_SERVICES.map((svc) => (
                <div
                  key={svc.name}
                  className="flex items-center justify-between rounded-lg border border-border/75 bg-card px-3 py-2 text-2xs"
                >
                  <span className="inline-flex items-center gap-2 font-medium text-foreground">
                    <span className="size-2 rounded-full bg-emerald-500" aria-hidden="true" />
                    {svc.name}
                  </span>
                  <span className="font-mono tabular-nums text-muted-foreground">
                    {svc.latency} · {svc.uptime}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Single-Row Minimalist Footer Bar */}
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          {/* Brand + Copyright */}
          <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
              <span className="flex size-5 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <Layers className="size-3" aria-hidden="true" />
              </span>
              Kalki UI
            </span>
            <span className="hidden h-3.5 w-px bg-border sm:inline-block" aria-hidden="true" />
            <span>© 2026 Kalki Systems</span>
          </div>

          {/* Live Uptime Status Trigger */}
          <button
            type="button"
            aria-expanded={statusOpen}
            onClick={() => setStatusOpen((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-background px-3 py-1 text-2xs font-medium text-foreground transition-colors hover:bg-muted"
          >
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            <span>All systems operational</span>
            <span className="h-3 w-px bg-border" aria-hidden="true" />
            <span className="font-mono tabular-nums text-emerald-600 dark:text-emerald-400">99.99%</span>
          </button>

          {/* Compact Legal Links */}
          <nav aria-label="Legal navigation" className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            {LEGAL_LINKS.map((item) => (
              <button
                key={item}
                type="button"
                className="text-2xs text-muted-foreground transition-colors hover:text-foreground"
              >
                {item}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default CompactStatusFooter;
