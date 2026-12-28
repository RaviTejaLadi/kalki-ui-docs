import { Compass, Cpu, Diamond, Hexagon, Layers, Triangle } from 'lucide-react';

const BRANDS = [
  { name: 'VertexFlow', icon: Triangle },
  { name: 'Northstar', icon: Compass },
  { name: 'HexaCore', icon: Hexagon },
  { name: 'LumenLabs', icon: Diamond },
  { name: 'Stackline', icon: Layers },
  { name: 'SynthGrid', icon: Cpu },
];

const METRICS = [
  { value: '12,400+', label: 'Active engineering teams' },
  { value: '99.98%', label: 'Rolling 12-month uptime' },
  { value: '4.9 / 5', label: 'Average developer rating' },
  { value: '68 countries', label: 'Production deployments' },
];

export default function ProofLogoCloud() {
  return (
    <section className="w-full bg-background px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          Trusted by modern engineering &amp; design teams worldwide
        </p>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {BRANDS.map(({ name, icon: Icon }) => (
            <div
              key={name}
              className="flex h-16 items-center justify-center gap-2 rounded-xl border border-border/80 bg-card px-4 text-muted-foreground transition-colors hover:border-foreground/25 hover:text-foreground"
            >
              <Icon className="h-4 w-4 shrink-0" strokeWidth={2.2} aria-hidden="true" />
              <span className="text-sm font-bold tracking-[-0.02em]">{name}</span>
            </div>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-2 gap-y-6 rounded-2xl border border-border/80 bg-muted/35 px-6 py-6 sm:grid-cols-4 sm:divide-x sm:divide-border/80">
          {METRICS.map((metric) => (
            <div key={metric.label} className="text-center sm:px-4">
              <p className="text-2xl font-bold tracking-[-0.03em] tabular-nums text-foreground">{metric.value}</p>
              <p className="mt-1 text-[11px] font-medium text-muted-foreground">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
