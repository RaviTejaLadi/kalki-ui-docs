import { useState } from 'react';
import { Burger, NavLink } from 'kalki-ui';
import { Home, Layers, Settings } from 'lucide-react';

export default function CollapsibleNavRail() {
  const [open, setOpen] = useState(true);
  return (
    <div className="mx-auto w-full max-w-xs space-y-2 rounded-2xl border border-border bg-card p-3">
      <div className="flex items-center justify-between px-2 pb-1">
        <span className="text-xs font-semibold">Menu</span>
        <Burger opened={open} size="sm" onClick={() => setOpen((o) => !o)} aria-label="Toggle navigation" />
      </div>
      {open ? (
        <div className="space-y-1">
          <NavLink label="Home" leftSection={<Home size={14} />} active />
          <NavLink label="Library" leftSection={<Layers size={14} />} defaultOpened>
            <NavLink label="Components" />
            <NavLink label="Blocks" />
          </NavLink>
          <NavLink label="Settings" leftSection={<Settings size={14} />} />
        </div>
      ) : null}
    </div>
  );
}
