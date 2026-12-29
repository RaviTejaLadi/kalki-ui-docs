import { SimpleGrid, ThemeIcon } from 'kalki-ui';
import { Lock, Rocket, ShieldCheck, Sparkles } from 'lucide-react';

const ITEMS = [
  { title: 'Zero Config', desc: 'Scoped CSS roots out of the box.', icon: <Sparkles size={16} />, color: 'primary' as const, variant: 'soft' as const },
  { title: 'Fast Builds', desc: '149 tree-shakeable entrypoints.', icon: <Rocket size={16} />, color: 'success' as const, variant: 'solid' as const },
  { title: 'Type Safe', desc: 'Strict TypeScript declarations.', icon: <ShieldCheck size={16} />, color: 'warning' as const, variant: 'outline' as const },
  { title: 'Accessible', desc: 'WCAG AA focus & keyboard patterns.', icon: <Lock size={16} />, color: 'danger' as const, variant: 'soft' as const },
];

export default function FeatureIconTileGrid() {
  return (
    <div className="mx-auto w-full max-w-2xl rounded-2xl border border-border bg-card p-5">
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="sm">
        {ITEMS.map((item) => (
          <div key={item.title} className="flex items-start gap-3 rounded-xl border border-border/70 p-3.5">
            <ThemeIcon variant={item.variant} color={item.color} size="md">{item.icon}</ThemeIcon>
            <div>
              <p className="text-xs font-semibold text-foreground">{item.title}</p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">{item.desc}</p>
            </div>
          </div>
        ))}
      </SimpleGrid>
    </div>
  );
}
