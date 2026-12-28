import { useState } from 'react';
import { Activity, Globe2, ShieldAlert, Zap } from 'lucide-react';

type RegionFilter = 'all' | 'americas' | 'europe' | 'apac';

interface EdgeRegion {
  id: string;
  city: string;
  code: string;
  group: Exclude<RegionFilter, 'all'>;
  latency: string;
  uptime: string;
  x: number;
  y: number;
}

const REGIONS: EdgeRegion[] = [
  { id: 'sfo', city: 'San Francisco', code: 'SFO', group: 'americas', latency: '11ms', uptime: '100.0%', x: 64, y: 78 },
  { id: 'iad', city: 'Virginia', code: 'IAD', group: 'americas', latency: '14ms', uptime: '99.99%', x: 112, y: 80 },
  { id: 'gru', city: 'Sao Paulo', code: 'GRU', group: 'americas', latency: '29ms', uptime: '99.98%', x: 140, y: 142 },
  { id: 'lhr', city: 'London', code: 'LHR', group: 'europe', latency: '16ms', uptime: '100.0%', x: 222, y: 66 },
  { id: 'fra', city: 'Frankfurt', code: 'FRA', group: 'europe', latency: '18ms', uptime: '99.99%', x: 248, y: 72 },
  { id: 'sin', city: 'Singapore', code: 'SIN', group: 'apac', latency: '24ms', uptime: '99.99%', x: 342, y: 120 },
  { id: 'tyo', city: 'Tokyo', code: 'TYO', group: 'apac', latency: '21ms', uptime: '100.0%', x: 382, y: 76 },
];

const FILTERS: Array<{ id: RegionFilter; label: string }> = [
  { id: 'all', label: 'All regions' },
  { id: 'americas', label: 'Americas' },
  { id: 'europe', label: 'Europe' },
  { id: 'apac', label: 'APAC' },
];

const FeatureDarkSpotlight = () => {
  const [filter, setFilter] = useState<RegionFilter>('all');
  const visibleRegions = filter === 'all' ? REGIONS : REGIONS.filter((r) => r.group === filter);

  return (
    <section
      aria-labelledby="dark-spotlight-heading"
      className="relative w-full overflow-hidden border-y border-zinc-800 bg-zinc-950 py-14 text-zinc-50 sm:py-16 lg:py-20"
    >
      {/* Subtle radial atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(56,189,248,0.55) 0%, rgba(99,102,241,0.35) 45%, transparent 75%)',
        }}
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              All 28 edge regions operational
            </div>
            <h2
              id="dark-spotlight-heading"
              className="text-balance text-2xl font-bold tracking-[-0.03em] text-zinc-50 sm:text-3xl lg:text-4xl"
            >
              Global infrastructure that heals before users notice
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-md">
              Traffic routes across redundant anycast points of presence with sub-second failover and continuous packet-level telemetry.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter edge regions"
            className="inline-flex flex-wrap gap-1 rounded-xl border border-zinc-800 bg-zinc-900/80 p-1"
          >
            {FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  filter === item.id
                    ? 'bg-zinc-100 text-zinc-950'
                    : 'text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main visual + latency list */}
        <div className="mb-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 sm:p-6 lg:col-span-7">
            <div className="mb-3 flex items-center justify-between text-xs text-zinc-400">
              <span className="inline-flex items-center gap-1.5 font-medium text-zinc-200">
                <Globe2 className="h-4 w-4 text-sky-400" aria-hidden="true" />
                Live failover mesh
              </span>
              <span className="font-mono tabular-nums text-emerald-400">
                {visibleRegions.length} active PoPs
              </span>
            </div>

            <div className="overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-950/80 p-2">
              <svg
                viewBox="0 0 440 190"
                className="h-48 w-full sm:h-56"
                role="img"
                aria-label="Global edge network mesh showing active regional nodes and failover links"
              >
                {/* Subtle latitude/longitude grid */}
                {[40, 80, 120, 160].map((y) => (
                  <line
                    key={`h-${y}`}
                    x1="12"
                    y1={y}
                    x2="428"
                    y2={y}
                    stroke="rgba(63,63,70,0.45)"
                    strokeDasharray="3 4"
                  />
                ))}
                {[80, 160, 240, 320, 400].map((x) => (
                  <line
                    key={`v-${x}`}
                    x1={x}
                    y1="14"
                    x2={x}
                    y2="176"
                    stroke="rgba(63,63,70,0.35)"
                    strokeDasharray="3 4"
                  />
                ))}

                {/* Arc links */}
                <path d="M64 78 Q88 55 112 80" fill="none" stroke="rgba(56,189,248,0.4)" strokeWidth="1.5" />
                <path d="M112 80 Q167 36 222 66" fill="none" stroke="rgba(56,189,248,0.45)" strokeWidth="1.5" />
                <path d="M112 80 Q118 118 140 142" fill="none" stroke="rgba(129,140,248,0.4)" strokeWidth="1.5" />
                <path d="M222 66 Q235 55 248 72" fill="none" stroke="rgba(52,211,153,0.45)" strokeWidth="1.5" />
                <path d="M248 72 Q295 82 342 120" fill="none" stroke="rgba(56,189,248,0.4)" strokeWidth="1.5" />
                <path d="M342 120 Q368 92 382 76" fill="none" stroke="rgba(52,211,153,0.45)" strokeWidth="1.5" />

                {/* Nodes */}
                {REGIONS.map((node) => {
                  const highlighted = filter === 'all' || node.group === filter;
                  return (
                    <g key={node.id} opacity={highlighted ? 1 : 0.25}>
                      {highlighted && (
                        <circle cx={node.x} cy={node.y} r="11" fill="rgba(56,189,248,0.16)" />
                      )}
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r="4"
                        fill={highlighted ? '#38bdf8' : '#52525b'}
                      />
                      <text
                        x={node.x}
                        y={node.y + 18}
                        textAnchor="middle"
                        fill={highlighted ? '#e4e4e7' : '#71717a'}
                        fontSize="10"
                        fontFamily="monospace"
                      >
                        {node.code}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          <div className="min-w-0 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 sm:p-6 lg:col-span-5">
            <div className="mb-3 flex items-center justify-between text-xs">
              <span className="font-semibold text-zinc-100">Regional telemetry</span>
              <span className="font-mono text-zinc-400">p50 RTT</span>
            </div>
            <ul className="space-y-2">
              {visibleRegions.map((region) => (
                <li
                  key={region.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-zinc-800/80 bg-zinc-950/70 px-3.5 py-2.5 text-xs"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
                    <span className="truncate font-medium text-zinc-100">{region.city}</span>
                    <span className="font-mono text-[10px] text-zinc-500">{region.code}</span>
                  </div>
                  <div className="flex shrink-0 items-center gap-3 font-mono tabular-nums">
                    <span className="text-sky-300">{region.latency}</span>
                    <span className="text-zinc-400">{region.uptime}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom 3 capability cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            {
              title: 'Active-active failover',
              desc: 'Unhealthy origins drain in under 400ms while traffic shifts seamlessly to the nearest warm cluster.',
              icon: Zap,
              stat: '<400ms',
            },
            {
              title: 'Real-time telemetry',
              desc: 'Stream edge logs, cold-start percentiles, and cache hit ratios to your observability stack with zero sampling loss.',
              icon: Activity,
              stat: '100% traces',
            },
            {
              title: 'DDoS absorbed at edge',
              desc: 'Automated L3/L7 mitigation drops volumetric spikes at the perimeter before reaching application compute.',
              icon: ShieldAlert,
              stat: '24/7 shield',
            },
          ].map(({ title, desc, icon: Icon, stat }) => (
            <article
              key={title}
              className="flex min-w-0 flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5"
            >
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-700/80 bg-zinc-800/80 text-sky-400">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-[11px] font-semibold text-emerald-400">
                    {stat}
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-zinc-100">{title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureDarkSpotlight;
