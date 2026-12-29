import { useState } from 'react';
import { Badge, Tree } from 'kalki-ui';
import { FileText, Folder } from 'lucide-react';

export default function AssetBrowserTreePanel() {
  const [selected, setSelected] = useState<string | null>('tokens');
  return (
    <div className="mx-auto grid w-full max-w-xl gap-4 rounded-2xl border border-border bg-card p-4 sm:grid-cols-2">
      <Tree
        size="sm"
        defaultExpandedValues={['src']}
        selectedValue={selected}
        onSelect={setSelected}
        data={[{ value: 'src', label: 'src', icon: <Folder size={13} />, children: [{ value: 'tokens', label: 'tokens.css', icon: <FileText size={13} /> }, { value: 'app', label: 'app.tsx', icon: <FileText size={13} /> }] }]}
      />
      <div className="flex flex-col justify-center gap-2 rounded-xl bg-muted/40 p-4 text-xs">
        <Badge variant="primary" pill size="sm">Selected</Badge>
        <p className="font-mono font-semibold text-foreground">{selected ?? 'none'}</p>
        <p className="text-[11px] text-muted-foreground">Keyboard navigable file explorer node.</p>
      </div>
    </div>
  );
}
