import { useState } from 'react';
import { Combobox, Divider, Kbd } from 'kalki-ui';

export default function CommandPaletteCombobox() {
  const [cmd, setCmd] = useState('');
  return (
    <div className="mx-auto w-full max-w-md space-y-3 rounded-2xl border border-border bg-card p-4 shadow-sm">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span className="font-semibold text-foreground">Command Palette</span>
        <span className="flex gap-1"><Kbd size="xs">↑</Kbd><Kbd size="xs">↓</Kbd><Kbd size="xs">↵</Kbd></span>
      </div>
      <Divider />
      <Combobox value={cmd} onValueChange={setCmd}>
        <Combobox.Target><Combobox.Input placeholder="Type a command…" /></Combobox.Target>
        <Combobox.Dropdown>
          <Combobox.Options>
            <Combobox.Option value="theme">Toggle Dark Mode</Combobox.Option>
            <Combobox.Option value="deploy">Deploy Preview</Combobox.Option>
            <Combobox.Option value="docs">Open Docs</Combobox.Option>
          </Combobox.Options>
        </Combobox.Dropdown>
      </Combobox>
      <p className="text-[11px] text-muted-foreground">Selected: <span className="font-mono text-foreground">{cmd || 'none'}</span></p>
    </div>
  );
}
