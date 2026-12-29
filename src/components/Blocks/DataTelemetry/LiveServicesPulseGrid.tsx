import { Indicator, SimpleGrid } from 'kalki-ui';

const SERVICES = [
  { name: 'Edge Router', ms: '14ms', color: 'success' as const },
  { name: 'Build Queue', ms: '88ms', color: 'warning' as const },
  { name: 'CDN Assets', ms: '9ms', color: 'success' as const },
];

export default function LiveServicesPulseGrid() {
  return (
    <div className="mx-auto w-full max-w-2xl rounded-2xl border border-border bg-card p-5">
      <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="md">
        {SERVICES.map((s) => (
          <Indicator key={s.name} color={s.color} processing>
            <div className="rounded-xl border border-border bg-muted/35 p-4 text-center">
              <p className="text-xs font-semibold text-foreground">{s.name}</p>
              <p className="mt-1 font-mono text-lg font-bold text-foreground">{s.ms}</p>
            </div>
          </Indicator>
        ))}
      </SimpleGrid>
    </div>
  );
}
