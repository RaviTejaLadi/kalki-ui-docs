import { useState } from 'react';
import { ActionIcon, Burger, Group } from 'kalki-ui';
import { Search } from 'lucide-react';

export default function MobileDrawerHeaderBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="mx-auto w-full max-w-md rounded-2xl border border-border bg-card px-4 py-3 shadow-sm">
      <Group justify="between" align="center">
        <span className="text-sm font-bold tracking-tight">Kalki Mobile</span>
        <Group gap="xs">
          <ActionIcon aria-label="Search" variant="ghost" size="sm"><Search size={15} /></ActionIcon>
          <Burger opened={menuOpen} size="sm" onClick={() => setMenuOpen((v) => !v)} aria-label="Toggle mobile menu" />
        </Group>
      </Group>
      {menuOpen ? <div className="mt-3 space-y-1 border-t border-border/70 pt-3 text-xs text-muted-foreground"><p>Components</p><p>Showcase</p><p>Blocks</p></div> : null}
    </div>
  );
}
