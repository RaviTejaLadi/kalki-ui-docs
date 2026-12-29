import { Badge, OverflowList } from 'kalki-ui';

export default function CompactTagOverflowRow() {
  return (
    <div className="mx-auto w-full max-w-sm space-y-2 rounded-2xl border border-border bg-card p-5">
      <p className="text-xs font-semibold text-foreground">Assigned Capabilities</p>
      <OverflowList
        visibleCount={3}
        items={['React 19', 'TypeScript', 'WCAG AA', 'Dark Mode', 'Tree-Shaken', 'Compound']}
        renderItem={(tag) => <Badge variant="outline" pill size="sm">{tag}</Badge>}
      />
    </div>
  );
}
