import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy, RefreshCw, Terminal } from 'lucide-react';

const TRACE_LINES = [
  { num: '01', time: '+0ms', level: 'REQ', text: 'POST /v2/deployments/sync HTTP/2', tone: 'text-zinc-200' },
  { num: '02', time: '+4ms', level: 'EDGE', text: 'router=iad-edge-07 tls=1.3 client_ip=203.0.113.42', tone: 'text-sky-400' },
  { num: '03', time: '+12ms', level: 'AUTH', text: 'jwt verified scope=deployments:write sub=usr_8a21', tone: 'text-emerald-400' },
  { num: '04', time: '+19ms', level: 'HOP', text: 'forwarding → https://origin-us-east.internal:8443', tone: 'text-zinc-400' },
  { num: '05', time: '+30002ms', level: 'ERR', text: 'upstream read deadline exceeded (timeout=30000ms)', tone: 'text-rose-400' },
  { num: '06', time: '+30003ms', level: 'RESP', text: '504 Gateway Timeout · trace_id=tr_994f1c2e7b0d', tone: 'text-amber-400' },
];

const CURL_SNIPPET = `curl -i -X POST https://api.example.dev/v2/deployments/sync \\
  -H "X-Trace-Id: tr_994f1c2e7b0d" \\
  -H "Authorization: Bearer <token>" \\
  --max-time 30`;

const DIAGNOSTIC_EXPORT = TRACE_LINES.map((line) => `${line.num} ${line.time} [${line.level}] ${line.text}`).join('\n');

const GatewayTimeout504: React.FC = () => {
  const [view, setView] = useState<'trace' | 'curl'>('trace');
  const [copied, setCopied] = useState(false);
  const [retrying, setRetrying] = useState(false);
  const [retryNote, setRetryNote] = useState('Upstream timed out after 30.0s deadline.');

  const copyTimerRef = useRef<number | null>(null);
  const retryTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      if (retryTimerRef.current !== null) window.clearTimeout(retryTimerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    const content = view === 'trace' ? DIAGNOSTIC_EXPORT : CURL_SNIPPET;
    try {
      await navigator.clipboard.writeText(content);
    } catch {
      // Clipboard may be restricted in sandboxed preview frames.
    }
    setCopied(true);
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 1600);
  };

  const handleRetry = () => {
    if (retrying) return;
    setRetrying(true);
    setRetryNote('Re-sending request with trace_id=tr_994f1c2e7b0d…');
    if (retryTimerRef.current !== null) window.clearTimeout(retryTimerRef.current);
    retryTimerRef.current = window.setTimeout(() => {
      setRetrying(false);
      setRetryNote('Origin still unresponsive — retry with backoff or inspect upstream logs.');
    }, 1000);
  };

  return (
    <section className="mx-auto w-full max-w-4xl overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 text-zinc-100 shadow-2xl">
      {/* Terminal Window Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 bg-zinc-900/90 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400">
            <Terminal className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
            trace://gw-edge-us-east-1
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label="Diagnostic output mode"
            className="inline-flex rounded-lg border border-zinc-800 bg-zinc-950 p-0.5"
          >
            <button
              type="button"
              aria-pressed={view === 'trace'}
              onClick={() => setView('trace')}
              className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                view === 'trace' ? 'bg-zinc-800 text-zinc-100' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Trace Log
            </button>
            <button
              type="button"
              aria-pressed={view === 'curl'}
              onClick={() => setView('curl')}
              className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                view === 'curl' ? 'bg-zinc-800 text-zinc-100' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              cURL Repro
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              handleCopy().catch(() => undefined);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-xs font-medium text-zinc-200 transition-colors hover:bg-zinc-800"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
            )}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </div>

      {/* Header Summary */}
      <div className="border-b border-zinc-800/90 px-5 py-6 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center rounded-full border border-rose-500/35 bg-rose-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-rose-300">
              HTTP 504 · GATEWAY_TIMEOUT
            </span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl">
              Origin failed to respond in time
            </h2>
            <p className="mt-1.5 text-sm text-zinc-400">
              The edge proxy closed the upstream socket after reaching its 30,000ms read deadline.
            </p>
          </div>

          <div className="flex shrink-0 gap-4 font-mono text-xs">
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-zinc-500">Trace ID</span>
              <span className="text-zinc-200">tr_994f1c2e7b0d</span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-zinc-500">Elapsed</span>
              <span className="tabular-nums text-rose-400">30,003ms</span>
            </div>
          </div>
        </div>
      </div>

      {/* Trace Output or cURL Repro */}
      <div className="overflow-x-auto bg-zinc-950 p-5 font-mono text-xs leading-relaxed sm:p-6">
        {view === 'trace' ? (
          <div className="space-y-1.5">
            {TRACE_LINES.map((line) => (
              <div key={line.num} className="grid grid-cols-[2rem_5rem_3.5rem_minmax(0,1fr)] gap-3 whitespace-nowrap">
                <span className="select-none text-zinc-600">{line.num}</span>
                <span className="tabular-nums text-zinc-500">{line.time}</span>
                <span className="font-semibold text-zinc-400">[{line.level}]</span>
                <span className={line.tone}>{line.text}</span>
              </div>
            ))}
          </div>
        ) : (
          <pre className="whitespace-pre text-sky-300">
            <code>{CURL_SNIPPET}</code>
          </pre>
        )}
      </div>

      {/* Footer Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800 bg-zinc-900/70 px-5 py-4 sm:px-6">
        <p role="status" className="font-mono text-xs text-zinc-400">
          {retryNote}
        </p>

        <button
          type="button"
          onClick={handleRetry}
          disabled={retrying}
          className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-100 px-3.5 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${retrying ? 'animate-spin' : ''}`} aria-hidden="true" />
          {retrying ? 'Retrying…' : 'Replay request'}
        </button>
      </div>
    </section>
  );
};

export default GatewayTimeout504;
