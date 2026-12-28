import React, { useEffect, useRef, useState } from 'react';
import { Badge, Button, Card, CardContent, CardFooter, CardHeader } from 'kalki-ui';
import {
  AlertOctagon,
  Check,
  ChevronDown,
  ChevronUp,
  ClipboardCopy,
  Copy,
  RefreshCw,
} from 'lucide-react';

const INCIDENT_ID = 'INC-2026-8F4C-91B2';
const DIAGNOSTIC_META = [
  { label: 'Incident ID', value: INCIDENT_ID, mono: true },
  { label: 'Timestamp', value: '2026-12-28 16:14:09 UTC', mono: true },
  { label: 'Region', value: 'us-east-1 (iad)', mono: true },
  { label: 'Service', value: 'billing-api / v3.4', mono: true },
  { label: 'HTTP Status', value: '500 Internal Server Error', mono: false },
  { label: 'Error Class', value: 'UnhandledUpstreamException', mono: true },
];

const RECOVERY_STEPS = [
  'Automatic health probes are re-checking database replica connections.',
  'No customer mutations or payment submissions were lost during this fault.',
  'On-call engineering received trace payload INC-2026-8F4C-91B2 automatically.',
];

const InternalServerError500: React.FC = () => {
  const [copiedId, setCopiedId] = useState(false);
  const [copiedBundle, setCopiedBundle] = useState(false);
  const [retrying, setRetrying] = useState(false);
  const [retryStatus, setRetryStatus] = useState<string | null>(null);
  const [showDetails, setShowDetails] = useState(true);

  const idTimerRef = useRef<number | null>(null);
  const bundleTimerRef = useRef<number | null>(null);
  const retryTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (idTimerRef.current !== null) window.clearTimeout(idTimerRef.current);
      if (bundleTimerRef.current !== null) window.clearTimeout(bundleTimerRef.current);
      if (retryTimerRef.current !== null) window.clearTimeout(retryTimerRef.current);
    };
  }, []);

  const copyText = async (value: string, target: 'id' | 'bundle') => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Clipboard may be restricted in sandboxed preview frames.
    }
    if (target === 'id') {
      setCopiedId(true);
      if (idTimerRef.current !== null) window.clearTimeout(idTimerRef.current);
      idTimerRef.current = window.setTimeout(() => setCopiedId(false), 1600);
    } else {
      setCopiedBundle(true);
      if (bundleTimerRef.current !== null) window.clearTimeout(bundleTimerRef.current);
      bundleTimerRef.current = window.setTimeout(() => setCopiedBundle(false), 1600);
    }
  };

  const handleRetry = () => {
    if (retrying) return;
    setRetrying(true);
    setRetryStatus('Probing billing-api health endpoint…');
    if (retryTimerRef.current !== null) window.clearTimeout(retryTimerRef.current);
    retryTimerRef.current = window.setTimeout(() => {
      setRetrying(false);
      setRetryStatus('Service still recovering — please retry again in a moment.');
    }, 1100);
  };

  const diagnosticBundle = DIAGNOSTIC_META.map((row) => `${row.label}: ${row.value}`).join('\n');

  return (
    <section className="mx-auto w-full max-w-3xl text-foreground">
      <Card className="overflow-hidden border-border border-l-4 border-l-rose-500 bg-card shadow-sm">
        <CardHeader className="border-b border-border/80 bg-muted/30 p-5 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-rose-500/25 bg-rose-500/10 text-danger">
                <AlertOctagon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="danger" size="sm" pill>
                    500 Error
                  </Badge>
                  <span className="text-xs font-medium text-muted-foreground">Incident logged</span>
                </div>
                <h2 className="mt-1.5 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                  Something broke on our end
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  The server encountered an unexpected error while completing your request. Share the incident ID below
                  with support if this persists.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                copyText(INCIDENT_ID, 'id').catch(() => undefined);
              }}
              aria-label="Copy incident ID"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-border bg-background px-3 py-1.5 font-mono text-xs font-semibold text-foreground shadow-sm transition-colors hover:bg-muted"
            >
              <span>{INCIDENT_ID}</span>
              {copiedId ? (
                <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
              )}
            </button>
          </div>
        </CardHeader>

        <CardContent className="space-y-5 p-5 sm:p-6">
          {/* Structured Diagnostic Metadata Grid */}
          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Diagnostic Metadata
            </h3>
            <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
              {DIAGNOSTIC_META.map((item) => (
                <div key={item.label} className="bg-background p-3.5">
                  <dt className="text-[11px] font-medium text-muted-foreground">{item.label}</dt>
                  <dd
                    className={`mt-1 truncate text-xs font-semibold text-foreground ${
                      item.mono ? 'font-mono tabular-nums' : ''
                    }`}
                  >
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Expandable Recovery Summary */}
          <div className="rounded-xl border border-border bg-muted/35">
            <button
              type="button"
              aria-expanded={showDetails}
              onClick={() => setShowDetails((prev) => !prev)}
              className="flex w-full items-center justify-between px-4 py-3 text-left text-xs font-semibold text-foreground"
            >
              <span>What we know right now</span>
              {showDetails ? (
                <ChevronUp className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
              )}
            </button>
            {showDetails && (
              <ul className="space-y-2 border-t border-border/70 px-4 py-3 text-xs leading-relaxed text-muted-foreground">
                {RECOVERY_STEPS.map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" aria-hidden="true" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {retryStatus && (
            <p role="status" className="text-xs font-medium text-muted-foreground">
              {retryStatus}
            </p>
          )}
        </CardContent>

        <CardFooter className="flex flex-wrap items-center justify-between gap-3 border-t border-border/80 bg-muted/25 px-5 py-4 sm:px-6">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              copyText(diagnosticBundle, 'bundle').catch(() => undefined);
            }}
          >
            {copiedBundle ? (
              <Check className="mr-1.5 h-3.5 w-3.5 text-success" aria-hidden="true" />
            ) : (
              <ClipboardCopy className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
            )}
            {copiedBundle ? 'Diagnostics copied' : 'Copy diagnostics'}
          </Button>

          <Button type="button" variant="primary" size="sm" onClick={handleRetry} disabled={retrying}>
            <RefreshCw className={`mr-1.5 h-3.5 w-3.5 ${retrying ? 'animate-spin' : ''}`} aria-hidden="true" />
            {retrying ? 'Checking service…' : 'Retry request'}
          </Button>
        </CardFooter>
      </Card>
    </section>
  );
};

export default InternalServerError500;
