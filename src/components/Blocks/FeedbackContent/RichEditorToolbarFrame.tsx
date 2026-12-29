import { ActionIcon, Toolbar, Tooltip } from 'kalki-ui';
import { AlignLeft, Bold, Italic, Link2, Underline } from 'lucide-react';

export default function RichEditorToolbarFrame() {
  return (
    <div className="mx-auto flex w-full max-w-lg flex-col items-center gap-3 rounded-2xl border border-border bg-card p-5">
      <Toolbar>
        <Toolbar.Group>
          <Tooltip label="Bold"><ActionIcon aria-label="Bold" size="sm" variant="ghost"><Bold size={14} /></ActionIcon></Tooltip>
          <Tooltip label="Italic"><ActionIcon aria-label="Italic" size="sm" variant="ghost"><Italic size={14} /></ActionIcon></Tooltip>
          <Tooltip label="Underline"><ActionIcon aria-label="Underline" size="sm" variant="ghost"><Underline size={14} /></ActionIcon></Tooltip>
        </Toolbar.Group>
        <Toolbar.Separator />
        <Toolbar.Group>
          <Tooltip label="Align Left"><ActionIcon aria-label="Align Left" size="sm" variant="ghost"><AlignLeft size={14} /></ActionIcon></Tooltip>
          <Tooltip label="Insert Link"><ActionIcon aria-label="Insert Link" size="sm" variant="ghost"><Link2 size={14} /></ActionIcon></Tooltip>
        </Toolbar.Group>
      </Toolbar>
      <p className="text-xs text-muted-foreground">Select text to apply formatting commands.</p>
    </div>
  );
}
