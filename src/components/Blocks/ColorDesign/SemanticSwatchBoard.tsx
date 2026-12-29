import { ColorSwatch, CopyButton, SimpleGrid } from 'kalki-ui';

const TOKENS = [
  { name: 'System Blue', hex: '#007aff' },
  { name: 'System Green', hex: '#34c759' },
  { name: 'System Orange', hex: '#ff9500' },
  { name: 'System Pink', hex: '#ff2d55' },
];

export default function SemanticSwatchBoard() {
  return (
    <div className="mx-auto w-full max-w-2xl rounded-2xl border border-border bg-card p-5">
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="sm">
        {TOKENS.map((t) => (
          <div key={t.hex} className="flex items-center justify-between rounded-xl border border-border bg-muted/30 p-3">
            <div className="flex items-center gap-3">
              <ColorSwatch color={t.hex} size="lg" />
              <div>
                <p className="text-xs font-semibold text-foreground">{t.name}</p>
                <p className="font-mono text-[11px] text-muted-foreground">{t.hex}</p>
              </div>
            </div>
            <CopyButton value={t.hex} label="Copy" copiedLabel="✓" />
          </div>
        ))}
      </SimpleGrid>
    </div>
  );
}
