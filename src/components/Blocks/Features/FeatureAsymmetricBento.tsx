import { useEffect, useRef, useState } from 'react';
import { Badge, Button } from 'kalki-ui';
import {
  Check,
  Command,
  Copy,
  Globe,
  Lock,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';

type RangeKey = '7d' | '30d';

const SERIES_BY_RANGE: Record<RangeKey, { label: string; delta: string; total: string; bars: number[]; axis: string[] }> = {
  '7d': {
    label: 'Last 7 days',
    delta: '+24.8%',
    total: '184,920',
    bars: [42, 58, 51, 76, 68, 92, 84],
    axis: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  },
  '30d': {
    label: 'Last 30 days',
    delta: '+38.4%',
    total: '742,180',
    bars: [34, 48, 45, 62, 56, 71, 69, 88, 94],
    axis: ['W1', 'W1', 'W2', 'W2', 'W3', 'W3', 'W4', 'W4', 'Now'],
  },
};

const SHORTCUTS = [
  { label: 'Quick jump to route', keys: ['⌘', 'K'] },
  { label: 'Toggle command palette', keys: ['⌘', '⇧', 'P'] },
  { label: 'Open workspace metrics', keys: ['G', 'D'] },
  { label: 'Inspect active tokens', keys: ['⌘', '.'] },
];

const COMPLIANCE_SEALS = ['SOC 2 Type II', 'ISO 27001', 'GDPR', 'HIPAA'];

const TOKEN_SWATCHES = [
  { name: '--primary', color: '#0071e3' },
  { name: '--success', color: '#248a3d' },
  { name: '--warning', color: '#b25000' },
  { name: '--info', color: '#0071a4' },
  { name: '--help', color: '#8944ab' },
];

const FeatureAsymmetricBento = () => {
  const [range, setRange] = useState<RangeKey>('7d');
  const [copiedToken, setCopiedToken] = useState(false);
  const timerRef = useRef<number | null>(null);
  const currentSeries = SERIES_BY_RANGE[range];

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyTokens = async () => {
    const snippet = ':root { --primary: #0071e3; --success: #248a3d; }';
    try {
      await navigator.clipboard.writeText(snippet);
    } catch {
      // Clipboard may be unavailable inside restricted iframes.
    }
    setCopiedToken(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopiedToken(false), 1800);
  };

  return (
    <section
      aria-labelledby="bento-showcase-heading"
      className="w-full bg-background py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <Badge variant="outline" pill size="sm" className="mb-3">
              <Sparkles className="mr-1 h-3 w-3 text-primary" aria-hidden="true" />
              Workspace Bento
            </Badge>
            <h2
              id="bento-showcase-heading"
              className="text-balance text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl lg:text-4xl"
            >
              Built like a precision instrument
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground">
            Live telemetry, instant navigation, verified compliance, and semantic design tokens arranged in one cohesive surface.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12">
          {/* Tile 1: Analytics Canvas */}
          <article className="flex min-w-0 flex-col justify-between rounded-2xl border border-border/80 bg-card p-5 sm:p-6 md:col-span-6 lg:col-span-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                  <TrendingUp className="h-3.5 w-3.5 text-success" aria-hidden="true" />
                  <span>Throughput events · {currentSeries.label}</span>
                </div>
                <div className="mt-1.5 flex flex-wrap items-baseline gap-2.5">
                  <p className="font-mono text-2xl font-bold tracking-tight tabular-nums text-foreground sm:text-3xl">
                    {currentSeries.total}
                  </p>
                  <Badge variant="success" pill size="sm">
                    {currentSeries.delta}
                  </Badge>
                </div>
              </div>

              <div
                role="group"
                aria-label="Analytics timeframe"
                className="inline-flex rounded-lg border border-border/80 bg-muted/70 p-0.5"
              >
                {(['7d', '30d'] as RangeKey[]).map((item) => (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={range === item}
                    onClick={() => setRange(item)}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                      range === item
                        ? 'bg-card text-foreground shadow-sm'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {item.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-border/70 bg-muted/35 p-4">
              <div
                className="flex h-36 items-end justify-between gap-2 sm:gap-3"
                role="img"
                aria-label={`Bar chart showing event growth of ${currentSeries.delta} over ${currentSeries.label}`}
              >
                {currentSeries.bars.map((val, idx) => (
                  <div key={`${range}-${idx}`} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                    <div
                      className="w-full rounded-t-md bg-gradient-to-t from-blue-600/80 to-sky-400/90 transition-all duration-300 dark:from-blue-500/80 dark:to-cyan-300/90"
                      style={{ height: `${val}%` }}
                    />
                    <span className="font-mono text-[10px] text-muted-foreground">
                      {currentSeries.axis[idx]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </article>

          {/* Tile 2: Keyboard Command Hub */}
          <article className="flex min-w-0 flex-col justify-between rounded-2xl border border-border/80 bg-card p-5 sm:p-6 md:col-span-6 lg:col-span-5">
            <div>
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400">
                <Command className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-semibold tracking-[-0.02em] text-foreground">
                Keyboard-first speed
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Navigate routes, trigger previews, and inspect design tokens without reaching for the pointer.
              </p>
            </div>

            <ul className="mt-5 space-y-2">
              {SHORTCUTS.map((shortcut) => (
                <li
                  key={shortcut.label}
                  className="flex items-center justify-between gap-3 rounded-xl border border-border/70 bg-muted/40 px-3.5 py-2.5 text-xs transition-colors hover:bg-muted/75"
                >
                  <span className="truncate font-medium text-foreground">{shortcut.label}</span>
                  <span className="flex shrink-0 items-center gap-1">
                    {shortcut.keys.map((key) => (
                      <kbd
                        key={key}
                        className="inline-flex min-w-[22px] items-center justify-center rounded-md border border-border bg-card px-1.5 py-0.5 font-mono text-[11px] font-semibold text-foreground shadow-sm"
                      >
                        {key}
                      </kbd>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </article>

          {/* Tile 3: Zero-Trust Security */}
          <article className="flex min-w-0 flex-col justify-between rounded-2xl border border-border/80 bg-card p-5 sm:p-6 md:col-span-3 lg:col-span-4">
            <div>
              <div className="mb-4 flex items-center justify-between">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                  <Lock className="h-3 w-3" aria-hidden="true" />
                  AES-256-GCM
                </span>
              </div>
              <h3 className="text-md font-semibold text-foreground">Zero-trust posture</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Continuous audits, strict session isolation, and encrypted data-at-rest across every workspace.
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {COMPLIANCE_SEALS.map((seal) => (
                <Badge key={seal} variant="outline" size="sm" pill>
                  {seal}
                </Badge>
              ))}
            </div>
          </article>

          {/* Tile 4: Edge Sync Regions */}
          <article className="flex min-w-0 flex-col justify-between rounded-2xl border border-border/80 bg-card p-5 sm:p-6 md:col-span-3 lg:col-span-4">
            <div>
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:bg-sky-500/15 dark:text-sky-400">
                <Globe className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="text-md font-semibold text-foreground">Instant edge sync</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Multi-region state replication keeps collaborators aligned with single-digit millisecond handoffs.
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between gap-2 rounded-xl border border-border/70 bg-muted/40 p-3">
              {[
                { code: 'SFO', rtt: '14ms' },
                { code: 'LHR', rtt: '22ms' },
                { code: 'TYO', rtt: '31ms' },
              ].map((node) => (
                <div key={node.code} className="flex flex-1 flex-col items-center gap-0.5 text-center">
                  <div className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
                    <span className="font-mono text-xs font-semibold text-foreground">{node.code}</span>
                  </div>
                  <span className="font-mono text-[11px] tabular-nums text-muted-foreground">{node.rtt}</span>
                </div>
              ))}
            </div>
          </article>

          {/* Tile 5: Design Token Pipeline */}
          <article className="flex min-w-0 flex-col justify-between rounded-2xl border border-border/80 bg-card p-5 sm:p-6 md:col-span-6 lg:col-span-4">
            <div>
              <h3 className="text-md font-semibold text-foreground">Design token pipeline</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                CSS custom properties propagate theme updates across cards, badges, and interactive states instantly.
              </p>
            </div>

            <div className="mt-5 space-y-3">
              <div className="flex items-center gap-2">
                {TOKEN_SWATCHES.map((swatch) => (
                  <div
                    key={swatch.name}
                    title={swatch.name}
                    className="h-8 flex-1 rounded-lg border border-black/10 shadow-inner dark:border-white/15"
                    style={{ backgroundColor: swatch.color }}
                  />
                ))}
              </div>
              <div className="flex items-center justify-between gap-2 rounded-xl border border-border/70 bg-muted/40 px-3 py-2">
                <code className="truncate font-mono text-[11px] text-muted-foreground">
                  --primary: #0071e3;
                </code>
                <Button
                  size="xs"
                  variant="outline"
                  onClick={() => {
                    handleCopyTokens().catch(() => undefined);
                  }}
                >
                  {copiedToken ? (
                    <>
                      <Check className="h-3 w-3 text-success" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </Button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default FeatureAsymmetricBento;
