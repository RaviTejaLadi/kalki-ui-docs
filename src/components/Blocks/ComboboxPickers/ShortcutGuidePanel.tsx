import { Badge, Divider, Kbd } from 'kalki-ui';

const SHORTCUTS = [
  { label: 'Command Palette', keys: ['⌘', 'K'] },
  { label: 'Toggle Sidebar', keys: ['⌘', 'B'] },
  { label: 'Save Changes', keys: ['⌘', 'S'] },
  { label: 'Dismiss Overlay', keys: ['Esc'] },
];

export default function ShortcutGuidePanel() {
  return (
    <div className="mx-auto w-full max-w-sm space-y-3 rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground">Keyboard Shortcuts</h3>
        <Badge variant="outline" pill size="sm">macOS</Badge>
      </div>
      <Divider />
      <div className="space-y-2.5">
        {SHORTCUTS.map((s) => (
          <div key={s.label} className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">{s.label}</span>
            <span className="flex gap-1">{s.keys.map((k) => <Kbd key={k} size="xs">{k}</Kbd>)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
