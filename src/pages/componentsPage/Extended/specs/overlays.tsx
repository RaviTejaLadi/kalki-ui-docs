import React, { useEffect, useRef, useState } from 'react';
import { Copy, Edit, Trash2 } from 'lucide-react';
import {
  ActionBar,
  Dialog,
  FloatingIndicator,
  FloatingWindow,
  HoverCard,
  HoverCardDropdown,
  HoverCardTarget,
  LoadingOverlay,
  Menu,
  Menubar,
  Overlay,
  Popover,
  Tooltip,
} from 'kalki-ui';
import PlaygroundShell, { CheckboxGrid, OptionGroup } from '@/components/playground/PlaygroundShell';
import type { DedicatedSpec } from '../DedicatedDocPage';

const OVERLAY_POSITIONS = [
  'top',
  'top-start',
  'top-end',
  'bottom',
  'bottom-start',
  'bottom-end',
  'left',
  'right',
] as const;

type OverlayPosition = (typeof OVERLAY_POSITIONS)[number];

const PopoverPlayground: React.FC = () => {
  const [pos, setPos] = useState<OverlayPosition>('bottom-start');
  const code = `<Popover position="${pos}">\n  <Popover.Target>\n    <button type="button">Toggle Popover</button>\n  </Popover.Target>\n  <Popover.Dropdown>\n    Quick inspector content\n  </Popover.Dropdown>\n</Popover>`;
  return (
    <PlaygroundShell
      previewClassName="overflow-visible"
      preview={
        <div className="py-6">
          <Popover position={pos}>
            <Popover.Target>
              <button type="button" className="cursor-pointer rounded-lg border border-border bg-card px-3.5 py-1.5 text-xs font-medium shadow-sm">
                Toggle Popover
              </button>
            </Popover.Target>
            <Popover.Dropdown>
              <p className="text-xs font-semibold">Quick Inspector</p>
              <p className="mt-1 text-[11px] text-muted-foreground">Dismiss via Escape or outside click.</p>
            </Popover.Dropdown>
          </Popover>
        </div>
      }
      controls={<OptionGroup label="Position" options={OVERLAY_POSITIONS} value={pos} onChange={setPos} />}
      code={code}
    />
  );
};

const TooltipPlayground: React.FC = () => {
  const [pos, setPos] = useState<OverlayPosition>('top');
  const code = `<Tooltip label="Helpful tip" position="${pos}">\n  <button type="button">Hover or focus me</button>\n</Tooltip>`;
  return (
    <PlaygroundShell
      previewClassName="overflow-visible"
      preview={
        <div className="py-6">
          <Tooltip label="Helpful tip" position={pos}>
            <button type="button" className="cursor-pointer rounded-lg border border-border bg-card px-3.5 py-1.5 text-xs font-medium shadow-sm">
              Hover or focus me
            </button>
          </Tooltip>
        </div>
      }
      controls={<OptionGroup label="Position" options={OVERLAY_POSITIONS} value={pos} onChange={setPos} />}
      code={code}
    />
  );
};

const HoverCardPlayground: React.FC = () => {
  const code = `<HoverCard>\n  <HoverCardTarget><span>Hover @kalki-ui</span></HoverCardTarget>\n  <HoverCardDropdown>Rich preview card</HoverCardDropdown>\n</HoverCard>`;
  return (
    <PlaygroundShell
      previewClassName="overflow-visible"
      preview={
        <HoverCard>
          <HoverCardTarget>
            <span className="cursor-pointer border-b border-dashed border-foreground/50 text-xs font-semibold">Hover @kalki-ui</span>
          </HoverCardTarget>
          <HoverCardDropdown>
            <p className="text-xs font-semibold">Kalki UI</p>
            <p className="mt-1 text-[11px] text-muted-foreground">macOS-crafted React components.</p>
          </HoverCardDropdown>
        </HoverCard>
      }
      controls={<p className="text-xs text-muted-foreground">Hover or focus the trigger to preview the glass card.</p>}
      code={code}
    />
  );
};

const MenuPlayground: React.FC = () => {
  const [pos, setPos] = useState<'bottom-start' | 'bottom-end' | 'top-start' | 'top-end'>('bottom-start');
  const code = `<Menu position="${pos}">\n  <Menu.Target><button type="button">Open Menu</button></Menu.Target>\n  <Menu.Dropdown>\n    <Menu.Label>Actions</Menu.Label>\n    <Menu.Item rightSection="⌘E">Rename</Menu.Item>\n    <Menu.Divider />\n    <Menu.Item danger rightSection="⌫">Delete</Menu.Item>\n  </Menu.Dropdown>\n</Menu>`;
  return (
    <PlaygroundShell
      previewClassName="overflow-visible"
      preview={
        <Menu position={pos}>
          <Menu.Target>
            <button type="button" className="rounded-lg border border-border bg-card px-3.5 py-1.5 text-xs font-medium shadow-sm">
              Open Menu
            </button>
          </Menu.Target>
          <Menu.Dropdown>
            <Menu.Label>Actions</Menu.Label>
            <Menu.Item leftSection={<Edit size={13} />} rightSection="⌘E">Rename</Menu.Item>
            <Menu.Item leftSection={<Copy size={13} />} rightSection="⌘D">Duplicate</Menu.Item>
            <Menu.Divider />
            <Menu.Item danger leftSection={<Trash2 size={13} />} rightSection="⌫">Delete</Menu.Item>
          </Menu.Dropdown>
        </Menu>
      }
      controls={<OptionGroup label="Position" options={['bottom-start', 'bottom-end', 'top-start', 'top-end'] as const} value={pos} onChange={setPos} />}
      code={code}
    />
  );
};

const MenubarPlayground: React.FC = () => {
  const code = `<Menubar menus={[{ id: 'file', label: 'File', items: [{ label: 'New', shortcut: '⌘N' }] }]} />`;
  return (
    <PlaygroundShell
      previewClassName="overflow-visible"
      preview={
        <Menubar
          menus={[
            { id: 'file', label: 'File', items: [{ label: 'New Window', shortcut: '⌘N' }, { label: 'Open…', shortcut: '⌘O' }, { label: '', divider: true }, { label: 'Close', danger: true }] },
            { id: 'edit', label: 'Edit', items: [{ label: 'Undo', shortcut: '⌘Z' }, { label: 'Redo', shortcut: '⇧⌘Z' }] },
            { id: 'view', label: 'View', items: [{ label: 'Toggle Sidebar', shortcut: '⌘B' }] },
          ]}
        />
      }
      controls={<p className="text-xs text-muted-foreground">Click a menu title and use ArrowLeft/ArrowRight to switch.</p>}
      code={code}
    />
  );
};

const FloatingIndicatorPlayground: React.FC = () => {
  const [active, setActive] = useState(0);
  const [parentEl, setParentEl] = useState<HTMLDivElement | null>(null);
  const [targetEl, setTargetEl] = useState<HTMLButtonElement | null>(null);
  const btnRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const tabs = ['Design', 'Code', 'Specs'];

  useEffect(() => {
    setTargetEl(btnRefs.current[active] ?? null);
  }, [active]);

  const code = `<FloatingIndicator target={activeButton} parent={container} className="rounded-md bg-card shadow-sm" />`;
  return (
    <PlaygroundShell
      preview={
        <div ref={setParentEl} className="relative inline-flex rounded-lg border border-border bg-muted/60 p-1">
          <FloatingIndicator target={targetEl} parent={parentEl} className="rounded-md bg-card shadow-sm" />
          {tabs.map((tab, idx) => (
            <button
              key={tab}
              ref={(el) => { btnRefs.current[idx] = el; }}
              type="button"
              onClick={() => setActive(idx)}
              className="relative z-10 cursor-pointer px-3.5 py-1 text-xs font-medium text-foreground"
            >
              {tab}
            </button>
          ))}
        </div>
      }
      controls={<p className="text-xs text-muted-foreground">Active tab: <code className="docs-inline-code">{tabs[active]}</code></p>}
      code={code}
    />
  );
};

const ActionBarPlayground: React.FC = () => {
  const [opened, setOpened] = useState(false);
  const code = `<ActionBar opened={${opened}} selectedCount={4} onClose={() => setOpened(false)} actions={<button>Archive</button>} />`;
  return (
    <PlaygroundShell
      preview={
        <>
          <button type="button" onClick={() => setOpened((o) => !o)} className="rounded-lg border border-border bg-card px-3.5 py-1.5 text-xs font-medium shadow-sm">
            {opened ? 'Hide ActionBar' : 'Show ActionBar (4 selected)'}
          </button>
          <ActionBar
            opened={opened}
            selectedCount={4}
            onClose={() => setOpened(false)}
            actions={<button type="button" onClick={() => setOpened(false)} className="rounded-md bg-foreground px-2.5 py-1 text-xs font-medium text-background">Archive</button>}
          />
        </>
      }
      controls={<CheckboxGrid options={[{ label: 'Opened', checked: opened, onChange: setOpened }]} />}
      code={code}
    />
  );
};

const DialogPlayground: React.FC = () => {
  const [opened, setOpened] = useState(false);
  const code = `<Dialog opened={${opened}} onClose={() => setOpened(false)} position={{ bottom: 24, right: 24 }}>\n  Floating panel content\n</Dialog>`;
  return (
    <PlaygroundShell
      preview={
        <>
          <button type="button" onClick={() => setOpened((o) => !o)} className="rounded-lg border border-border bg-card px-3.5 py-1.5 text-xs font-medium shadow-sm">
            {opened ? 'Close Dialog' : 'Open Floating Dialog'}
          </button>
          <Dialog opened={opened} onClose={() => setOpened(false)} position={{ bottom: 24, right: 24 }}>
            <p className="text-xs font-semibold">Saved to workspace</p>
            <p className="mt-1 text-[11px] text-muted-foreground">Dismiss with Escape or close button.</p>
          </Dialog>
        </>
      }
      controls={<CheckboxGrid options={[{ label: 'Opened', checked: opened, onChange: setOpened }]} />}
      code={code}
    />
  );
};

const FloatingWindowPlayground: React.FC = () => {
  const [opened, setOpened] = useState(true);
  const code = `<FloatingWindow title="Inspector" opened={${opened}} fixed={false} onClose={() => setOpened(false)}>\n  Draggable window body\n</FloatingWindow>`;
  return (
    <PlaygroundShell
      preview={
        <div className="relative flex h-44 w-full max-w-md items-center justify-center overflow-hidden rounded-xl border border-dashed border-border bg-muted/20">
          {opened ? (
            <FloatingWindow fixed={false} width={250} title="Inspector" initialPosition={{ x: 24, y: 20 }} onClose={() => setOpened(false)}>
              <p className="text-xs text-muted-foreground">Drag this window by its title bar.</p>
            </FloatingWindow>
          ) : (
            <button type="button" onClick={() => setOpened(true)} className="rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium">
              Reopen Window
            </button>
          )}
        </div>
      }
      controls={<CheckboxGrid options={[{ label: 'Opened', checked: opened, onChange: setOpened }]} />}
      code={code}
    />
  );
};

const LoadingOverlayPlayground: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const code = `<div className="relative">\n  <LoadingOverlay visible={${visible}} />\n  {/* protected content */}\n</div>`;
  return (
    <PlaygroundShell
      preview={
        <div className="relative w-full max-w-sm overflow-hidden rounded-xl border border-border bg-card p-6 text-center">
          <LoadingOverlay visible={visible} />
          <p className="text-xs font-medium">Protected Card Content</p>
          <p className="mt-1 text-[11px] text-muted-foreground">Toggle visible flag below to inspect backdrop.</p>
        </div>
      }
      controls={<CheckboxGrid options={[{ label: 'Visible', checked: visible, onChange: setVisible }]} />}
      code={code}
    />
  );
};

const OverlayPlayground: React.FC = () => {
  const [blur, setBlur] = useState<'0' | '4' | '10'>('4');
  const code = `<Overlay blur={${blur}} opacity={0.38} />`;
  return (
    <PlaygroundShell
      preview={
        <div className="relative flex h-28 w-full max-w-sm items-center justify-center overflow-hidden rounded-xl border border-border bg-gradient-to-br from-blue-500/40 to-purple-500/40">
          <Overlay blur={Number(blur)} opacity={0.38} />
          <span className="relative z-10 rounded-full bg-card px-3 py-1 text-xs font-semibold shadow-sm">
            Foreground stays opaque
          </span>
        </div>
      }
      controls={<OptionGroup label="Blur (px)" options={['0', '4', '10'] as const} value={blur} onChange={setBlur} />}
      code={code}
    />
  );
};

export const overlaySpecs: Record<string, DedicatedSpec> = {
  popover: {
    name: 'Popover',
    title: 'Popover',
    entry: 'popover',
    description: 'Accessible floating content panel supporting 8 placements, click-outside, and Escape dismissal.',
    playground: <PopoverPlayground />,
    docs: [
      {
        level: 'basic',
        title: 'Clean Compound Placement',
        desc: 'Compose Popover.Target and Popover.Dropdown cleanly across all 8 positions.',
        snippet: <Popover position="bottom-start"><Popover.Target><button type="button" className="cursor-pointer rounded-lg border border-border bg-card px-3 py-1.5 text-xs">Open</button></Popover.Target><Popover.Dropdown><p className="text-xs">Contextual settings</p></Popover.Dropdown></Popover>,
        code: `import { Popover } from 'kalki-ui/popover';\n\n<Popover position="bottom-start">\n  <Popover.Target><button type="button">Open</button></Popover.Target>\n  <Popover.Dropdown>Contextual settings</Popover.Dropdown>\n</Popover>`,
      },
      {
        level: 'medium',
        title: 'Share Link & Visibility Panel',
        desc: 'Present interactive quick-settings cleanly without navigating away.',
        snippet: (
          <Popover position="top" width={240}>
            <Popover.Target><button type="button" className="cursor-pointer rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium">Share</button></Popover.Target>
            <Popover.Dropdown>
              <p className="text-xs font-semibold">Share Workspace</p>
              <p className="mt-1 text-[11px] text-muted-foreground">Anyone with the link can view comments.</p>
              <div className="mt-2.5 rounded-md border border-border bg-muted/50 px-2 py-1 font-mono text-[10px]">kalki-ui.vercel.app/s/4f2a</div>
            </Popover.Dropdown>
          </Popover>
        ),
        code: `<Popover position="top" width={240}>\n  <Popover.Target><button type="button">Share</button></Popover.Target>\n  <Popover.Dropdown>\n    <SharePanel url={shareUrl} />\n  </Popover.Dropdown>\n</Popover>`,
      },
      {
        level: 'advanced',
        title: 'Multi-Position Inspector Triggers',
        desc: 'Anchor right-aligned or top-end filter popovers cleanly next to table headers.',
        snippet: (
          <div className="flex flex-wrap gap-3">
            <Popover position="bottom-end"><Popover.Target><button type="button" className="cursor-pointer rounded-lg border border-border bg-card px-3 py-1.5 text-xs">Filters</button></Popover.Target><Popover.Dropdown><p className="text-xs font-semibold">Filter Rows</p><p className="mt-1 text-[11px] text-muted-foreground">Aligned to trailing edge.</p></Popover.Dropdown></Popover>
            <Popover position="right" trapFocus><Popover.Target><button type="button" className="cursor-pointer rounded-lg border border-border bg-card px-3 py-1.5 text-xs">Inspect</button></Popover.Target><Popover.Dropdown><p className="text-xs font-semibold">Focus Trapped</p><button type="button" className="mt-2 rounded bg-primary px-2 py-1 text-[10px] font-medium text-primary-foreground">Apply</button></Popover.Dropdown></Popover>
          </div>
        ),
        code: `<Popover position="bottom-end" trapFocus>\n  <Popover.Target><button type="button">Filters</button></Popover.Target>\n  <Popover.Dropdown><FilterForm /></Popover.Dropdown>\n</Popover>`,
      },
    ],
  },
  tooltip: {
    name: 'Tooltip',
    title: 'Tooltip',
    entry: 'tooltip',
    description: 'Accessible hover/focus micro-label supporting 8 placements, configurable delays, and Escape close.',
    playground: <TooltipPlayground />,
    docs: [
      { level: 'basic', title: 'Simple Hover Hint', desc: 'Reveal short contextual labels on hover or keyboard focus.', snippet: <Tooltip label="Copy link to clipboard"><button type="button" className="cursor-pointer rounded-lg border border-border bg-card px-3 py-1.5 text-xs">Hover me</button></Tooltip>, code: `import { Tooltip } from 'kalki-ui/tooltip';\n\n<Tooltip label="Copy link to clipboard"><button type="button">Hover me</button></Tooltip>` },
      { level: 'medium', title: 'All 8 Placement Anchors', desc: 'Align micro-hints cleanly on any edge or corner of compact triggers.', snippet: <div className="flex flex-wrap justify-center gap-2">{(['top', 'top-start', 'top-end', 'bottom', 'bottom-start', 'bottom-end', 'left', 'right'] as const).map((p) => <Tooltip key={p} label={`Position: ${p}`} position={p}><button type="button" className="cursor-pointer rounded border border-border bg-card px-2 py-1 font-mono text-[11px]">{p}</button></Tooltip>)}</div>, code: `<Tooltip label="Top start" position="top-start"><button>Top Start</button></Tooltip>\n<Tooltip label="Bottom end" position="bottom-end"><button>Bottom End</button></Tooltip>` },
      { level: 'advanced', title: 'Custom Delay & Rich Shortcut Tip', desc: 'Tune `openDelay`/`closeDelay` and display keyboard shortcuts neatly inside tooltips.', snippet: <Tooltip openDelay={60} closeDelay={120} position="bottom" label={<span>Search commands · ⌘K</span>}><button type="button" className="cursor-pointer rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground">Command Bar</button></Tooltip>, code: `<Tooltip openDelay={60} closeDelay={120} position="bottom" label={<span>Search commands · ⌘K</span>}>\n  <button type="button">Command Bar</button>\n</Tooltip>` },
    ],
  },
  'hover-card': {
    name: 'HoverCard',
    title: 'HoverCard',
    entry: 'hover-card',
    description: 'Rich hover/focus preview card for profiles, links, and metadata.',
    playground: <HoverCardPlayground />,
    docs: [
      { level: 'basic', title: 'Inline Handle Preview', desc: 'Reveal supplementary details without forcing navigation.', snippet: <HoverCard><HoverCardTarget><span className="cursor-pointer text-xs underline">@kalki</span></HoverCardTarget><HoverCardDropdown><p className="text-xs font-semibold">Kalki UI</p></HoverCardDropdown></HoverCard>, code: `import { HoverCard, HoverCardTarget, HoverCardDropdown } from 'kalki-ui/hover-card';` },
      { level: 'medium', title: 'Contributor Profile Card', desc: 'Show avatar, bio, and follower metadata when hovering author mentions.', snippet: <HoverCard><HoverCard.Target><span className="cursor-pointer font-semibold text-xs text-primary">@raviteja</span></HoverCard.Target><HoverCard.Dropdown><p className="text-xs font-semibold">Ravi Teja Ladi</p><p className="mt-1 text-[11px] text-muted-foreground">Author of Kalki UI ecosystem.</p><p className="mt-2 font-mono text-[10px] text-muted-foreground">149 components · 200 blocks</p></HoverCard.Dropdown></HoverCard>, code: `<HoverCard>\n  <HoverCard.Target><span>@raviteja</span></HoverCard.Target>\n  <HoverCard.Dropdown><ProfilePreview /></HoverCard.Dropdown>\n</HoverCard>` },
      { level: 'advanced', title: 'Link Preview inside Documentation Prose', desc: 'Provide rich metadata snippets on external package citations.', snippet: <p className="text-xs text-muted-foreground">Built with <HoverCard><HoverCard.Target><span className="cursor-pointer font-medium text-foreground underline">Kalki UI Hooks</span></HoverCard.Target><HoverCard.Dropdown><p className="text-xs font-semibold">kalki-ui-hooks</p><p className="mt-1 text-[11px] text-muted-foreground">SSR-safe React hooks for debouncing, media queries, and focus traps.</p></HoverCard.Dropdown></HoverCard> for state management.</p>, code: `<HoverCard>\n  <HoverCard.Target><a href={url}>{title}</a></HoverCard.Target>\n  <HoverCard.Dropdown><SiteSummary {...meta} /></HoverCard.Dropdown>\n</HoverCard>` },
    ],
  },
  menu: {
    name: 'Menu',
    title: 'Menu',
    entry: 'menu',
    description: 'macOS action menu with Arrow/Home/End keyboard navigation, shortcuts, dividers, and submenus.',
    playground: <MenuPlayground />,
    docs: [
      { level: 'basic', title: 'Action Shortcuts Menu', desc: 'Pair leading icons with right-aligned keyboard hints.', snippet: <Menu><Menu.Target><button type="button" className="cursor-pointer rounded border border-border bg-card px-3 py-1.5 text-xs">Actions</button></Menu.Target><Menu.Dropdown><Menu.Item rightSection="⌘E">Edit</Menu.Item><Menu.Divider /><Menu.Item danger rightSection="⌫">Remove</Menu.Item></Menu.Dropdown></Menu>, code: `import { Menu } from 'kalki-ui/menu';\n\n<Menu>\n  <Menu.Target><button type="button">Actions</button></Menu.Target>\n  <Menu.Dropdown>\n    <Menu.Item rightSection="⌘E">Edit</Menu.Item>\n    <Menu.Divider />\n    <Menu.Item danger>Remove</Menu.Item>\n  </Menu.Dropdown>\n</Menu>` },
      { level: 'medium', title: 'Nested Export Submenu', desc: 'Use Menu.Sub to organize secondary export commands cleanly.', snippet: <Menu><Menu.Target><button type="button" className="cursor-pointer rounded border border-border bg-card px-3 py-1.5 text-xs">File</button></Menu.Target><Menu.Dropdown><Menu.Item rightSection="⌘S">Save</Menu.Item><Menu.Sub label="Export As"><Menu.Item>PNG Image</Menu.Item><Menu.Item>SVG Vector</Menu.Item><Menu.Item>PDF Document</Menu.Item></Menu.Sub></Menu.Dropdown></Menu>, code: `<Menu.Sub label="Export As">\n  <Menu.Item>PNG Image</Menu.Item>\n  <Menu.Item>SVG Vector</Menu.Item>\n  <Menu.Item>PDF Document</Menu.Item>\n</Menu.Sub>` },
      { level: 'advanced', title: 'Table Row Context Menu with Sections', desc: 'Group read, edit, and destructive actions under labeled sections.', snippet: <Menu position="bottom-end"><Menu.Target><button type="button" className="cursor-pointer rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium">Row Options ▾</button></Menu.Target><Menu.Dropdown><Menu.Label>Document</Menu.Label><Menu.Item leftSection={<Edit size={13} />} rightSection="⌘E">Rename</Menu.Item><Menu.Item leftSection={<Copy size={13} />} rightSection="⌘D">Duplicate</Menu.Item><Menu.Divider /><Menu.Label>Danger Zone</Menu.Label><Menu.Item danger leftSection={<Trash2 size={13} />} rightSection="⌫">Delete Forever</Menu.Item></Menu.Dropdown></Menu>, code: `<Menu position="bottom-end">\n  <Menu.Target><button>Row Options</button></Menu.Target>\n  <Menu.Dropdown>\n    <Menu.Label>Document</Menu.Label>\n    <Menu.Item>Rename</Menu.Item>\n    <Menu.Divider />\n    <Menu.Item danger>Delete Forever</Menu.Item>\n  </Menu.Dropdown>\n</Menu>` },
    ],
  },
  menubar: {
    name: 'Menubar',
    title: 'Menubar',
    entry: 'menubar',
    description: 'Desktop-style horizontal menu bar with hover-switching when active.',
    playground: <MenubarPlayground />,
    docs: [
      { level: 'basic', title: 'Minimal App Menubar', desc: 'Replicate native macOS top menus with keyboard shortcuts.', snippet: <Menubar menus={[{ id: 'app', label: 'App', items: [{ label: 'About' }] }, { id: 'help', label: 'Help', items: [{ label: 'Docs' }] }]} />, code: `import { Menubar } from 'kalki-ui/menubar';\n\n<Menubar menus={menus} />` },
      { level: 'medium', title: 'Document Editor Command Bar', desc: 'Group File, Edit, and Format commands with dividers and danger actions.', snippet: <Menubar menus={[{ id: 'file', label: 'File', items: [{ label: 'New', shortcut: '⌘N' }, { label: 'Save', shortcut: '⌘S' }, { label: '', divider: true }, { label: 'Close', danger: true }] }, { id: 'edit', label: 'Edit', items: [{ label: 'Undo', shortcut: '⌘Z' }, { label: 'Redo', shortcut: '⇧⌘Z' }] }]} />, code: `<Menubar menus={editorMenus} />` },
      { level: 'advanced', title: 'IDE Top Chrome Shell Integration', desc: 'Nest Menubar cleanly inside a studio header alongside project title and status chip.', snippet: <div className="flex w-full max-w-lg items-center justify-between rounded-xl border border-border bg-card px-3 py-1.5"><Menubar menus={[{ id: 'f', label: 'File', items: [{ label: 'Open…', shortcut: '⌘O' }] }, { id: 'v', label: 'View', items: [{ label: 'Inspector', shortcut: '⌘I' }] }]} /><span className="text-[11px] text-muted-foreground">Ready</span></div>, code: `<header className="flex items-center justify-between border-b px-3 py-1.5">\n  <Menubar menus={ideMenus} />\n  <Badge>Ready</Badge>\n</header>` },
    ],
  },
  'floating-indicator': {
    name: 'FloatingIndicator',
    title: 'FloatingIndicator',
    entry: 'floating-indicator',
    description: 'Animated sliding indicator measuring target DOM elements smoothly.',
    playground: <FloatingIndicatorPlayground />,
    docs: [
      { level: 'basic', title: 'Segmented Highlight Concept', desc: 'Animate an elevated pill smoothly behind active buttons.', snippet: <span className="inline-flex rounded-lg border border-border bg-muted/60 p-1 text-xs font-medium"><span className="rounded-md bg-card px-3 py-1 shadow-sm">Overview</span><span className="px-3 py-1 text-muted-foreground">Activity</span><span className="px-3 py-1 text-muted-foreground">Settings</span></span>, code: `import { FloatingIndicator } from 'kalki-ui/floating-indicator';\n\n<FloatingIndicator target={targetEl} parent={parentEl} />` },
      { level: 'medium', title: 'Filter Pill Sliding Rail', desc: 'Track measured target refs inside state to glide smoothly between filters.', snippet: <span className="inline-flex rounded-full border border-border bg-muted/60 p-1 text-xs font-medium"><span className="rounded-full bg-primary px-3 py-1 text-primary-foreground">All</span><span className="px-3 py-1 text-muted-foreground">Open</span><span className="px-3 py-1 text-muted-foreground">Merged</span></span>, code: `<div ref={setParentEl} className="relative flex rounded-full bg-muted p-1">\n  <FloatingIndicator target={activeBtn} parent={parentEl} className="rounded-full bg-primary" />\n</div>` },
      { level: 'advanced', title: 'Adaptive Multi-Row Navigation Grid', desc: 'Works cleanly for both horizontal tabs and 2D vertical/grid button matrices.', snippet: <div className="rounded-xl border border-dashed border-border bg-muted/25 p-3 text-center text-xs text-muted-foreground">Pass any active child element ref in a 1D or 2D container; ResizeObserver keeps dimensions synced automatically.</div>, code: `<FloatingIndicator target={selectedCardEl} parent={gridEl} className="rounded-xl bg-primary/10 ring-1 ring-primary/30" />` },
    ],
  },
  'action-bar': {
    name: 'ActionBar',
    title: 'ActionBar',
    entry: 'action-bar',
    description: 'Floating bottom toolbar for bulk-selection actions with counter pill and Escape dismissal.',
    playground: <ActionBarPlayground />,
    docs: [
      { level: 'basic', title: 'Bulk Selection Pattern', desc: 'Reveal contextual batch actions when one or more rows are selected.', snippet: <div className="inline-flex items-center gap-3 rounded-full border border-border bg-card px-4 py-2 text-xs shadow-sm"><span className="font-semibold">3 selected</span><span className="h-3.5 w-px bg-border" /><span className="text-muted-foreground">Archive · Delete</span></div>, code: `import { ActionBar } from 'kalki-ui/action-bar';\n\n<ActionBar opened={count > 0} selectedCount={count} onClose={clearSelection} />` },
      { level: 'medium', title: 'Asset Library Batch Actions', desc: 'Combine export, tag, and delete controls inside the actions slot.', snippet: <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs shadow-sm"><span className="font-semibold">8 photos</span><button type="button" className="rounded-md bg-muted px-2 py-0.5 font-medium">Tag</button><button type="button" className="rounded-md bg-primary px-2 py-0.5 font-medium text-primary-foreground">Download</button></div>, code: `<ActionBar opened={opened} selectedCount={8} actions={<BatchButtons />} onClose={clear} />` },
      { level: 'advanced', title: 'Inbox Keyboard Triage Toolbar', desc: 'Use Escape close and live counts across large searchable tables.', snippet: <div className="w-full max-w-md rounded-xl border border-dashed border-border bg-muted/25 p-3 text-center text-xs text-muted-foreground">Pair <code className="docs-inline-code">selectedIds.length &gt; 0</code> with <code className="docs-inline-code">onClose=&#123;() =&gt; setSelectedIds([])&#125;</code> and toggle via the playground above to inspect live viewport docking.</div>, code: `<ActionBar opened={selectedIds.length > 0} selectedCount={selectedIds.length} onClose={() => setSelectedIds([])} actions={<TriageControls />} />` },
    ],
  },
  dialog: {
    name: 'Dialog',
    title: 'Dialog',
    entry: 'dialog',
    description: 'Non-blocking floating corner dialog panel for updates, alerts, or quick forms.',
    playground: <DialogPlayground />,
    docs: [
      { level: 'basic', title: 'Corner Status Prompt', desc: 'Anchor non-modal prompts without blocking the underlying workspace.', snippet: <div className="w-full max-w-xs rounded-xl border border-border bg-card p-3.5 shadow-sm"><p className="text-xs font-semibold">Newsletter subscribed</p><p className="mt-1 text-[11px] text-muted-foreground">Manage email preferences anytime.</p></div>, code: `import { Dialog } from 'kalki-ui/dialog';\n\n<Dialog opened={opened} onClose={close} position={{ bottom: 24, right: 24 }}>Subscribed</Dialog>` },
      { level: 'medium', title: 'Cookie Consent Banner Panel', desc: 'Allow quick accept/customize choices anchored to the bottom corner.', snippet: <div className="w-full max-w-sm rounded-xl border border-border bg-card p-4 shadow-sm"><p className="text-xs font-semibold">Privacy preferences</p><p className="mt-1 text-[11px] text-muted-foreground">We use essential cookies to remember your theme.</p><div className="mt-3 flex gap-2"><button type="button" className="rounded-md bg-primary px-3 py-1 text-[11px] font-medium text-primary-foreground">Accept</button><button type="button" className="rounded-md border border-border px-3 py-1 text-[11px]">Decline</button></div></div>, code: `<Dialog opened={!consentSaved} onClose={dismiss} position={{ bottom: 20, left: 20 }}><ConsentForm /></Dialog>` },
      { level: 'advanced', title: 'Background Sync Progress Card', desc: 'Combine Dialog with Progress bars for long-running client exports.', snippet: <div className="w-full max-w-xs rounded-xl border border-border bg-card p-4 shadow-sm"><p className="text-xs font-semibold">Exporting 120 files…</p><div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted"><div className="h-full w-2/3 rounded-full bg-primary" /></div></div>, code: `<Dialog opened={exporting} position={{ bottom: 24, right: 24 }}><ExportProgress percent={pct} /></Dialog>` },
    ],
  },
  'floating-window': {
    name: 'FloatingWindow',
    title: 'FloatingWindow',
    entry: 'floating-window',
    description: 'Draggable macOS inspector window with traffic-light header, minimize, and close controls.',
    playground: <FloatingWindowPlayground />,
    docs: [
      { level: 'basic', title: 'Scoped Container Window', desc: 'Pass `fixed={false}` to confine dragging inside a parent canvas.', snippet: <div className="relative flex h-36 w-full max-w-sm items-center justify-center overflow-hidden rounded-xl border border-dashed border-border bg-muted/20"><FloatingWindow fixed={false} width={220} title="Properties" initialPosition={{ x: 20, y: 16 }}><p className="text-xs text-muted-foreground">Drag header bar</p></FloatingWindow></div>, code: `import { FloatingWindow } from 'kalki-ui/floating-window';\n\n<FloatingWindow fixed={false} width={260} title="Properties">Inspector</FloatingWindow>` },
      { level: 'medium', title: 'Live Color Inspector Palette', desc: 'Float compact tool panels over design editors with minimize/close traffic lights.', snippet: <div className="relative h-40 w-full max-w-sm overflow-hidden rounded-xl border border-border bg-muted/30"><FloatingWindow fixed={false} width={230} title="Color Inspector" initialPosition={{ x: 24, y: 18 }}><p className="font-mono text-xs">#007AFF · 100%</p></FloatingWindow></div>, code: `<FloatingWindow title="Color Inspector" width={240}><ColorPicker /></FloatingWindow>` },
      { level: 'advanced', title: 'Multi-Window Studio Workspace', desc: 'Launch independent draggable panels for layers, timeline, and diagnostics.', snippet: <div className="relative h-44 w-full max-w-md overflow-hidden rounded-xl border border-border bg-muted/20"><FloatingWindow fixed={false} width={190} title="Layers" initialPosition={{ x: 14, y: 14 }}><p className="text-[11px] text-muted-foreground">Header · Hero · Footer</p></FloatingWindow><FloatingWindow fixed={false} width={190} title="Notes" initialPosition={{ x: 180, y: 58 }}><p className="text-[11px] text-muted-foreground">Review dark contrast</p></FloatingWindow></div>, code: `<FloatingWindow title="Layers" initialPosition={{ x: 14, y: 14 }} />\n<FloatingWindow title="Notes" initialPosition={{ x: 180, y: 58 }} />` },
    ],
  },
  'loading-overlay': {
    name: 'LoadingOverlay',
    title: 'LoadingOverlay',
    entry: 'loading-overlay',
    description: 'Frosted spinner overlay blocking interaction inside any relative container.',
    playground: <LoadingOverlayPlayground />,
    docs: [
      { level: 'basic', title: 'Basic Card Scrim', desc: 'Toggle visible during async card refreshes.', snippet: <div className="relative h-20 w-48 overflow-hidden rounded-lg border border-border bg-card"><LoadingOverlay visible /></div>, code: `import { LoadingOverlay } from 'kalki-ui/loading-overlay';\n\n<LoadingOverlay visible={isPending} />` },
      { level: 'medium', title: 'Form Submission Lock Overlay', desc: 'Prevent double-submits while preserving underlying form layout.', snippet: <div className="relative w-full max-w-xs overflow-hidden rounded-xl border border-border bg-card p-5"><LoadingOverlay visible /><p className="text-xs font-semibold">Billing Details</p><p className="mt-1 text-[11px] text-muted-foreground">Updating payment method…</p></div>, code: `<form className="relative">\n  <LoadingOverlay visible={isSubmitting} />\n  {fields}\n</form>` },
      { level: 'advanced', title: 'Dashboard Table Revalidation Scrim', desc: 'Overlay stale rows cleanly while refetching filtered analytics pages.', snippet: <div className="relative w-full max-w-sm overflow-hidden rounded-xl border border-border bg-card p-4"><LoadingOverlay visible /><div className="space-y-2 text-xs text-muted-foreground"><div className="flex justify-between"><span>Order #1024</span><span>$120</span></div><div className="flex justify-between"><span>Order #1025</span><span>$89</span></div></div></div>, code: `<div className="relative"><LoadingOverlay visible={isFetching} /><DataTable data={rows} /></div>` },
    ],
  },
  overlay: {
    name: 'Overlay',
    title: 'Overlay',
    entry: 'overlay',
    description: 'Frosted backdrop scrim keeping foreground content fully opaque.',
    playground: <OverlayPlayground />,
    docs: [
      { level: 'basic', title: 'Frosted Gradient Scrim', desc: 'Customize opacity, color, and backdrop blur amount.', snippet: <div className="relative flex h-20 w-48 items-center justify-center overflow-hidden rounded-lg bg-gradient-to-r from-sky-500 to-indigo-500"><Overlay blur={6} opacity={0.35} /><span className="relative z-10 text-xs font-semibold text-white">Overlay</span></div>, code: `import { Overlay } from 'kalki-ui/overlay';\n\n<Overlay blur={6} opacity={0.35} />` },
      { level: 'medium', title: 'Locked Premium Feature Gate', desc: 'Softly blur restricted content while keeping the upgrade button sharp above.', snippet: <div className="relative flex h-28 w-full max-w-xs items-center justify-center overflow-hidden rounded-xl border border-border bg-card"><div className="p-4 text-xs text-muted-foreground">Revenue forecast metrics...</div><Overlay blur={4} opacity={0.45} /><button type="button" className="relative z-10 rounded-full bg-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground shadow">Upgrade to Pro</button></div>, code: `<div className="relative">\n  <ForecastChart />\n  <Overlay blur={4} opacity={0.45} />\n  <button className="relative z-10">Upgrade to Pro</button>\n</div>` },
      { level: 'advanced', title: 'Media Poster Readability Layer', desc: 'Ensure crisp foreground contrast on top of vibrant hero photography.', snippet: <div className="relative flex h-28 w-full max-w-sm items-end overflow-hidden rounded-xl bg-gradient-to-br from-emerald-500 via-teal-600 to-cyan-700 p-4"><Overlay blur={2} opacity={0.32} /><div className="relative z-10 text-white"><p className="text-sm font-bold">Release v3.3.0</p><p className="text-[11px] text-white/85">200 ready-to-use blocks</p></div></div>, code: `<Overlay blur={2} opacity={0.32} color="#000" />` },
    ],
  },
};
