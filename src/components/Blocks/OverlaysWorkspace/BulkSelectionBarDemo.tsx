import { useState } from 'react';
import { ActionBar, Badge, Checkbox } from 'kalki-ui';

const ROWS = ['Invoice #1041', 'Invoice #1042', 'Invoice #1043'];

export default function BulkSelectionBarDemo() {
  const [selected, setSelected] = useState<string[]>([]);
  const toggle = (row: string) => setSelected((s) => (s.includes(row) ? s.filter((x) => x !== row) : [...s, row]));
  return (
    <div className="mx-auto w-full max-w-md space-y-2.5 rounded-2xl border border-border bg-card p-5">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground">Select Rows</h3>
        <Badge variant="outline" pill size="sm">{selected.length} chosen</Badge>
      </div>
      {ROWS.map((row) => (
        <div key={row} className="rounded-lg border border-border/70 px-3 py-2">
          <Checkbox checked={selected.includes(row)} onCheckedChange={() => toggle(row)} label={row} />
        </div>
      ))}
      <ActionBar
        opened={selected.length > 0}
        selectedCount={selected.length}
        onClose={() => setSelected([])}
        actions={<button type="button" onClick={() => setSelected([])} className="cursor-pointer rounded-md bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground">Archive</button>}
      />
    </div>
  );
}
