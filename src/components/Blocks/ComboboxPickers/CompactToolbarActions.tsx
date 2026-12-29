import { ActionIcon, Divider, Tooltip } from 'kalki-ui';
import { Copy, Download, Plus, Settings, Trash2 } from 'lucide-react';

export default function CompactToolbarActions() {
  return (
    <div className="mx-auto inline-flex items-center gap-1.5 rounded-xl border border-border bg-card p-2 shadow-sm">
      <Tooltip label="New item"><ActionIcon aria-label="New item" variant="primary" size="sm"><Plus size={14} /></ActionIcon></Tooltip>
      <Tooltip label="Duplicate"><ActionIcon aria-label="Duplicate" variant="ghost" size="sm"><Copy size={14} /></ActionIcon></Tooltip>
      <Tooltip label="Download"><ActionIcon aria-label="Download" variant="ghost" size="sm"><Download size={14} /></ActionIcon></Tooltip>
      <Divider orientation="vertical" />
      <Tooltip label="Settings"><ActionIcon aria-label="Settings" variant="ghost" size="sm"><Settings size={14} /></ActionIcon></Tooltip>
      <Tooltip label="Delete"><ActionIcon aria-label="Delete" variant="danger" size="sm"><Trash2 size={14} /></ActionIcon></Tooltip>
    </div>
  );
}
