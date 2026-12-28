import { useState } from 'react';
import { Button, Heading, Paragraph } from 'kalki-ui';
import { Activity, ArrowRight, Globe2, Server, ShieldCheck } from 'lucide-react';

type RegionId = 'all' | 'us' | 'eu' | 'ap';

const REGION_METRICS: Record<
  RegionId,
  {
    label: string;
    rps: string;
    p99: string;
    pops: string;
    errorRate: string;
  }
> = {
  all: { label: 'All Regions', rps: '4.82M', p99: '18 ms', pops: '112 PoPs', errorRate: '0.004%' },
  us: { label: 'US-East', rps: '2.14M', p99: '12 ms', pops: '38 PoPs', errorRate: '0.002%' },
  eu: { label: 'EU-West', rps: '1.63M', p99: '16 ms', pops: '41 PoPs', errorRate: '0.005%' },
  ap: { label: 'AP-South', rps: '1.05M', p99: '24 ms', pops: '33 PoPs', errorRate: '0.006%' },
};

const HeroSectionTen = () => {
  const [region, setRegion] = useState<RegionId>('all');
  const active = REGION_METRICS[region];

  return (
    <section className="relative overflow-hidden border border-zinc-800 bg-zinc-950 text-zinc-50">
      {/* Subtle Atmospheric Glow & Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_50%_at_50%_-10%,rgba(56,189,248,0.18),transparent_65%),radial-gradient(ellipse_55%_45%_at_85%_65%,rgba(16,185,129,0.12),transparent_60%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/90 px-3.5 py-1.5 text-xs font-medium text-zinc-200">
            <span className="size-2 rounded-full bg-emerald-400" aria-hidden="true" />
            Global Edge Fabric · 99.995% SLA verified
          </div>

          <Heading
            as="h1"
            className="text-[2.25rem] font-bold leading-[1.04] tracking-[-0.04em] text-zinc-50 sm:text-[3.15rem] lg:text-[3.75rem]"
          >
            Infrastructure tuned for planetary speed and zero guesswork
          </Heading>

          <Paragraph className="mt-5 max-w-2xl text-md leading-relaxed text-zinc-400 sm:text-lg">
            Deploy stateless APIs, streaming pipelines, and real-time dashboards across 112 edge nodes with automated
            failover and live per-region observability.
          </Paragraph>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button type="button" variant="primary" size="lg" rounded className="max-sm:w-full px-6">
              Deploy to edge
              <ArrowRight className="ml-2 size-4" aria-hidden="true" />
            </Button>
            <button
              type="button"
              className="inline-flex h-11 w-full items-center justify-center rounded-full border border-zinc-700 bg-zinc-900/80 px-6 text-sm font-medium text-zinc-100 transition-colors hover:border-zinc-600 hover:bg-zinc-800 sm:w-auto"
            >
              Inspect architecture
            </button>
          </div>
        </div>

        {/* Region Filter + Live Stats Band */}
        <div className="mt-14 border-t border-zinc-800 pt-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-zinc-400">
              <Activity className="size-3.5 text-emerald-400" aria-hidden="true" />
              Live telemetry snapshot
            </p>

            <div className="inline-flex flex-wrap gap-1 rounded-full border border-zinc-800 bg-zinc-900/90 p-1" role="tablist" aria-label="Filter telemetry region">
              {(Object.keys(REGION_METRICS) as RegionId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={region === id}
                  onClick={() => setRegion(id)}
                  className={`rounded-full px-3 py-1 text-2xs font-medium transition-colors ${
                    region === id
                      ? 'bg-zinc-100 text-zinc-950'
                      : 'text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100'
                  }`}
                >
                  {REGION_METRICS[id].label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/65 p-5 backdrop-blur-sm">
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span>Requests / sec</span>
                <Activity className="size-4 text-sky-400" aria-hidden="true" />
              </div>
              <p className="mt-3 text-3xl font-bold tabular-nums tracking-[-0.03em] text-zinc-50">{active.rps}</p>
              <p className="mt-1 text-2xs text-emerald-400">Peak capacity 12M req/s</p>
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/65 p-5 backdrop-blur-sm">
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span>P99 Latency</span>
                <Server className="size-4 text-indigo-400" aria-hidden="true" />
              </div>
              <p className="mt-3 text-3xl font-bold tabular-nums tracking-[-0.03em] text-zinc-50">{active.p99}</p>
              <p className="mt-1 text-2xs text-zinc-400">Measured edge-to-client</p>
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/65 p-5 backdrop-blur-sm">
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span>Active Edge Nodes</span>
                <Globe2 className="size-4 text-emerald-400" aria-hidden="true" />
              </div>
              <p className="mt-3 text-3xl font-bold tabular-nums tracking-[-0.03em] text-zinc-50">{active.pops}</p>
              <p className="mt-1 text-2xs text-zinc-400">Anycast routing enabled</p>
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/65 p-5 backdrop-blur-sm">
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span>Error Rate</span>
                <ShieldCheck className="size-4 text-emerald-400" aria-hidden="true" />
              </div>
              <p className="mt-3 text-3xl font-bold tabular-nums tracking-[-0.03em] text-zinc-50">{active.errorRate}</p>
              <p className="mt-1 text-2xs text-emerald-400">Zero incidents in 90d</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSectionTen;
