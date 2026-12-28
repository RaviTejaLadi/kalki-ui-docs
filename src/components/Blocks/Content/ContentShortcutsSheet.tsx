import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Command, Compass, Edit3, Eye, Search } from 'lucide-react';

type Platform = 'mac' | 'win';
type ShortcutGroup = 'Navigation' | 'Editing' | 'View';

interface ShortcutEntry {
  id: string;
  group: ShortcutGroup;
  action: string;
  description: string;
  macKeys: string[];
  winKeys: string[];
}

const SHORTCUTS: ShortcutEntry[] = [
  {
    id: 'cmd-palette',
    group: 'Navigation',
    action: 'Command palette',
    description: 'Jump to any page, command, or setting',
    macKeys: ['⌘', 'K'],
    winKeys: ['Ctrl', 'K'],
  },
  {
    id: 'quick-open',
    group: 'Navigation',
    action: 'Quick open file',
    description: 'Search files in the active workspace',
    macKeys: ['⌘', 'P'],
    winKeys: ['Ctrl', 'P'],
  },
  {
    id: 'go-back',
    group: 'Navigation',
    action: 'Navigate back',
    description: 'Return to the previous view in history',
    macKeys: ['⌘', '['],
    winKeys: ['Alt', '←'],
  },
  {
    id: 'switch-tab',
    group: 'Navigation',
    action: 'Next open tab',
    description: 'Cycle forward through active workspace tabs',
    macKeys: ['⌃', 'Tab'],
    winKeys: ['Ctrl', 'Tab'],
  },
  {
    id: 'undo',
    group: 'Editing',
    action: 'Undo last change',
    description: 'Step backward in the editor history stack',
    macKeys: ['⌘', 'Z'],
    winKeys: ['Ctrl', 'Z'],
  },
  {
    id: 'redo',
    group: 'Editing',
    action: 'Redo change',
    description: 'Re-apply the most recently undone edit',
    macKeys: ['⌘', '⇧', 'Z'],
    winKeys: ['Ctrl', 'Y'],
  },
  {
    id: 'duplicate-line',
    group: 'Editing',
    action: 'Duplicate selection',
    description: 'Clone the highlighted block directly below',
    macKeys: ['⇧', '⌥', '↓'],
    winKeys: ['Shift', 'Alt', '↓'],
  },
  {
    id: 'toggle-comment',
    group: 'Editing',
    action: 'Toggle line comment',
    description: 'Comment or uncomment the current lines',
    macKeys: ['⌘', '/'],
    winKeys: ['Ctrl', '/'],
  },
  {
    id: 'toggle-sidebar',
    group: 'View',
    action: 'Toggle sidebar',
    description: 'Expand or collapse the navigation rail',
    macKeys: ['⌘', 'B'],
    winKeys: ['Ctrl', 'B'],
  },
  {
    id: 'focus-mode',
    group: 'View',
    action: 'Focus mode',
    description: 'Hide secondary chrome while reviewing',
    macKeys: ['⌘', '⇧', 'F'],
    winKeys: ['Ctrl', 'Shift', 'F'],
  },
  {
    id: 'zoom-reset',
    group: 'View',
    action: 'Reset canvas zoom',
    description: 'Return preview viewport back to 100%',
    macKeys: ['⌘', '0'],
    winKeys: ['Ctrl', '0'],
  },
  {
    id: 'toggle-theme',
    group: 'View',
    action: 'Switch theme',
    description: 'Toggle between light and dark surfaces',
    macKeys: ['⌘', '⇧', 'L'],
    winKeys: ['Ctrl', 'Shift', 'L'],
  },
];

const GROUP_META: Record<ShortcutGroup, { icon: React.ComponentType<{ className?: string }> }> = {
  Navigation: { icon: Compass },
  Editing: { icon: Edit3 },
  View: { icon: Eye },
};

const GROUPS: ShortcutGroup[] = ['Navigation', 'Editing', 'View'];

const ContentShortcutsSheet: React.FC = () => {
  const [platform, setPlatform] = useState<Platform>('mac');
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SHORTCUTS.filter((item) => {
      if (!q) return true;
      const keys = (platform === 'mac' ? item.macKeys : item.winKeys).join(' ');
      return `${item.group} ${item.action} ${item.description} ${keys}`.toLowerCase().includes(q);
    });
  }, [query, platform]);

  const handleCopy = async (item: ShortcutEntry) => {
    const keys = platform === 'mac' ? item.macKeys : item.winKeys;
    const text = keys.join(' + ');
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard may be restricted in sandboxed iframes.
    }
    setCopiedId(item.id);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <section className="mx-auto w-full max-w-5xl text-foreground">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
            <Command className="h-3.5 w-3.5" aria-hidden="true" />
            Command Reference
          </div>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Keyboard shortcuts
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Click any command row to copy its key combination. Switch layouts for macOS or Windows.
          </p>
        </div>

        <div
          role="group"
          aria-label="Operating system keycaps"
          className="inline-flex shrink-0 self-start rounded-lg border border-border bg-muted p-0.5 sm:self-auto"
        >
          <button
            type="button"
            aria-pressed={platform === 'mac'}
            onClick={() => setPlatform('mac')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              platform === 'mac'
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            macOS
          </button>
          <button
            type="button"
            aria-pressed={platform === 'win'}
            onClick={() => setPlatform('win')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              platform === 'win'
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Windows / Linux
          </button>
        </div>
      </div>

      {/* Filter Input */}
      <div className="relative mb-6">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter shortcuts (e.g. sidebar, comment, zoom)…"
          aria-label="Filter keyboard shortcuts"
          className="h-10 w-full rounded-xl border border-border bg-card pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-blue-500/20"
        />
      </div>

      {/* Grouped Cheatsheet Grid */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {GROUPS.map((group) => {
          const items = filtered.filter((item) => item.group === group);
          if (items.length === 0) return null;
          const Icon = GROUP_META[group].icon;
          return (
            <div key={group} className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
              <div className="flex items-center justify-between border-b border-border bg-muted/40 px-4 py-3">
                <div className="flex items-center gap-2">
                  <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
                  <h3 className="text-sm font-semibold text-foreground">{group}</h3>
                </div>
                <span className="font-mono text-[11px] tabular-nums text-muted-foreground">{items.length}</span>
              </div>

              <ul className="divide-y divide-border/70">
                {items.map((item) => {
                  const keys = platform === 'mac' ? item.macKeys : item.winKeys;
                  const isCopied = copiedId === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => {
                          handleCopy(item).catch(() => undefined);
                        }}
                        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-[13px] font-medium text-foreground">{item.action}</p>
                          <p className="truncate text-[11px] text-muted-foreground">{item.description}</p>
                        </div>

                        <div className="flex shrink-0 items-center gap-1">
                          {isCopied ? (
                            <span className="inline-flex items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-success">
                              <Check className="h-3 w-3" aria-hidden="true" />
                              Copied
                            </span>
                          ) : (
                            keys.map((keycap) => (
                              <kbd
                                key={`${item.id}-${keycap}`}
                                className="inline-flex min-w-[1.5rem] items-center justify-center rounded-md border border-border border-b-2 bg-background px-1.5 py-0.5 font-mono text-[11px] font-semibold text-foreground shadow-sm"
                              >
                                {keycap}
                              </kbd>
                            ))
                          )}
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-xl border border-dashed border-border bg-card px-6 py-10 text-center text-sm text-muted-foreground">
          No shortcuts match &ldquo;{query}&rdquo;.
        </div>
      )}
    </section>
  );
};

export default ContentShortcutsSheet;
