import { Badge, Kbd, Menubar } from 'kalki-ui';

export default function DesktopStudioMenubar() {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-wrap items-center justify-between gap-2 rounded-2xl border border-border bg-card px-4 py-2.5 shadow-sm">
      <Menubar
        menus={[
          { id: 'file', label: 'File', items: [{ label: 'New Canvas', shortcut: '⌘N' }, { label: 'Export…', shortcut: '⌘E' }, { label: '', divider: true }, { label: 'Close', danger: true }] },
          { id: 'edit', label: 'Edit', items: [{ label: 'Undo', shortcut: '⌘Z' }, { label: 'Redo', shortcut: '⇧⌘Z' }] },
          { id: 'view', label: 'View', items: [{ label: 'Zoom 100%', shortcut: '⌘0' }] },
        ]}
      />
      <div className="flex items-center gap-2">
        <Kbd size="xs">⌘P</Kbd>
        <Badge variant="success" pill size="sm">Synced</Badge>
      </div>
    </div>
  );
}
