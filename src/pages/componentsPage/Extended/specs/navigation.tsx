import React, { useState } from 'react';
import { FileText, Folder, Home, Layers, Settings } from 'lucide-react';
import {
  Burger,
  NavLink,
  Pagination,
  TableOfContents,
  Tree,
} from 'kalki-ui';
import PlaygroundShell, { CheckboxGrid, OptionGroup } from '@/components/playground/PlaygroundShell';
import type { DedicatedSpec } from '../DedicatedDocPage';

const BurgerPlayground: React.FC = () => {
  const [opened, setOpened] = useState(false);
  const [size, setSize] = useState<'sm' | 'md' | 'lg'>('md');
  const [color, setColor] = useState<'default' | 'primary' | 'danger'>('default');
  const code = `<Burger opened={${opened}} size="${size}" color="${color}" aria-label="Toggle menu" onClick={() => setOpened(o => !o)} />`;
  return (
    <PlaygroundShell
      preview={
        <div className="flex items-center gap-3">
          <Burger opened={opened} size={size} color={color} aria-label="Toggle menu" onClick={() => setOpened((o) => !o)} />
          <span className="text-xs text-muted-foreground">{opened ? 'Opened' : 'Closed'}</span>
        </div>
      }
      controls={
        <>
          <OptionGroup label="Size" options={['sm', 'md', 'lg'] as const} value={size} onChange={setSize} />
          <OptionGroup label="Color" options={['default', 'primary', 'danger'] as const} value={color} onChange={setColor} />
          <CheckboxGrid options={[{ label: 'Opened', checked: opened, onChange: setOpened }]} />
        </>
      }
      code={code}
    />
  );
};

const NavLinkPlayground: React.FC = () => {
  const [variant, setVariant] = useState<'light' | 'filled' | 'subtle'>('light');
  const [active, setActive] = useState(true);
  const [disabled, setDisabled] = useState(false);
  const code = `<NavLink\n  label="Overview"\n  description="System status"\n  variant="${variant}"${active ? '\n  active' : ''}${disabled ? '\n  disabled' : ''}\n  leftSection={<Home size={15} />}\n/>`;
  return (
    <PlaygroundShell
      preview={
        <div className="w-full max-w-xs">
          <NavLink
            label="Overview"
            description="System status"
            variant={variant}
            active={active}
            disabled={disabled}
            leftSection={<Home size={15} />}
          />
        </div>
      }
      controls={
        <>
          <OptionGroup label="Variant" options={['light', 'filled', 'subtle'] as const} value={variant} onChange={setVariant} />
          <CheckboxGrid
            options={[
              { label: 'Active', checked: active, onChange: setActive },
              { label: 'Disabled', checked: disabled, onChange: setDisabled },
            ]}
          />
        </>
      }
      code={code}
    />
  );
};

const PaginationPlayground: React.FC = () => {
  const [page, setPage] = useState(3);
  const [size, setSize] = useState<'sm' | 'md' | 'lg'>('md');
  const [variant, setVariant] = useState<'default' | 'subtle' | 'primary'>('default');
  const [withEdges, setWithEdges] = useState(false);
  const code = `<Pagination total={12} value={${page}} size="${size}" variant="${variant}"${withEdges ? ' withEdges' : ''} onChange={setPage} />`;
  return (
    <PlaygroundShell
      preview={<Pagination total={12} value={page} size={size} variant={variant} withEdges={withEdges} onChange={setPage} />}
      controls={
        <>
          <OptionGroup label="Size" options={['sm', 'md', 'lg'] as const} value={size} onChange={setSize} />
          <OptionGroup label="Variant" options={['default', 'subtle', 'primary'] as const} value={variant} onChange={setVariant} />
          <CheckboxGrid options={[{ label: 'Show Edge Buttons', checked: withEdges, onChange: setWithEdges }]} />
        </>
      }
      code={code}
    />
  );
};

const TocPlayground: React.FC = () => {
  const [activeId, setActiveId] = useState('tokens');
  const [size, setSize] = useState<'sm' | 'md'>('md');
  const links = [
    { id: 'overview', label: 'Overview', depth: 1 },
    { id: 'tokens', label: 'Design Tokens', depth: 2 },
    { id: 'a11y', label: 'Accessibility', depth: 2 },
    { id: 'api', label: 'API Reference', depth: 1 },
  ];
  const code = `<TableOfContents size="${size}" activeId="${activeId}" links={links} onLinkClick={(id) => setActiveId(id)} />`;
  return (
    <PlaygroundShell
      preview={
        <div className="w-full max-w-xs">
          <TableOfContents size={size} activeId={activeId} links={links} onLinkClick={(link) => setActiveId(link.id)} />
        </div>
      }
      controls={
        <>
          <OptionGroup label="Size" options={['sm', 'md'] as const} value={size} onChange={setSize} />
          <OptionGroup label="Active" options={['overview', 'tokens', 'a11y', 'api'] as const} value={activeId as 'overview' | 'tokens' | 'a11y' | 'api'} onChange={setActiveId} />
        </>
      }
      code={code}
    />
  );
};

const TreePlayground: React.FC = () => {
  const [size, setSize] = useState<'sm' | 'md'>('md');
  const [selected, setSelected] = useState<string | null>('index');
  const data = [
    {
      value: 'src',
      label: 'src',
      icon: <Folder size={14} />,
      children: [
        { value: 'index', label: 'index.ts', icon: <FileText size={14} /> },
        { value: 'styles', label: 'index.css', icon: <FileText size={14} /> },
      ],
    },
    { value: 'pkg', label: 'package.json', icon: <FileText size={14} /> },
  ];
  const code = `<Tree size="${size}" defaultExpandedValues={['src']} selectedValue="${selected ?? ''}" data={treeData} />`;
  return (
    <PlaygroundShell
      preview={
        <div className="w-full max-w-xs">
          <Tree size={size} defaultExpandedValues={['src']} selectedValue={selected} onSelect={(nodeValue) => setSelected(nodeValue)} data={data} />
        </div>
      }
      controls={<OptionGroup label="Size" options={['sm', 'md'] as const} value={size} onChange={setSize} />}
      code={code}
    />
  );
};

export const navigationSpecs: Record<string, DedicatedSpec> = {
  burger: {
    name: 'Burger',
    title: 'Burger',
    entry: 'burger',
    description: 'Animated three-bar menu toggle button synced with aria-expanded.',
    playground: <BurgerPlayground />,
    docs: [
      {
        level: 'basic',
        title: 'Closed & Opened States',
        desc: 'Sync `opened` boolean with any mobile drawer or popover state.',
        snippet: (
          <div className="flex items-center gap-4">
            <Burger opened={false} aria-label="Open menu" />
            <Burger opened aria-label="Close menu" />
          </div>
        ),
        code: `import { Burger } from 'kalki-ui/burger';\n\n<Burger opened={opened} onClick={() => setOpened((o) => !o)} aria-label="Toggle navigation" />`,
      },
      {
        level: 'medium',
        title: 'Compact Mobile Navbar Header',
        desc: 'Embed the Burger toggle cleanly on the trailing edge of a responsive brand header.',
        snippet: (
          <div className="flex w-full max-w-sm items-center justify-between rounded-xl border border-border bg-card px-4 py-2.5">
            <span className="text-xs font-bold tracking-tight">Acme Console</span>
            <Burger opened={false} size="sm" aria-label="Open navigation menu" />
          </div>
        ),
        code: `<header className="flex items-center justify-between border-b px-4 py-2.5">\n  <span className="font-bold">Acme Console</span>\n  <Burger opened={navOpen} size="sm" onClick={toggleNav} aria-label="Open navigation menu" />\n</header>`,
      },
      {
        level: 'advanced',
        title: 'Semantic Colors & Accessible Drawer Control',
        desc: 'Coordinate size, color, and aria-controls with an off-canvas AppShell sidebar.',
        snippet: (
          <div className="flex items-center gap-4 rounded-xl border border-border bg-card px-4 py-3">
            <Burger opened={false} size="sm" color="default" aria-label="Default burger" />
            <Burger opened size="md" color="primary" aria-label="Primary active burger" />
            <Burger opened size="lg" color="danger" aria-label="Danger close burger" />
          </div>
        ),
        code: `<Burger\n  opened={sidebarOpen}\n  size="md"\n  color="primary"\n  aria-controls="mobile-sidebar"\n  aria-label={sidebarOpen ? 'Close navigation' : 'Open navigation'}\n  onClick={() => setSidebarOpen((v) => !v)}\n/>`,
      },
    ],
  },
  'nav-link': {
    name: 'NavLink',
    title: 'NavLink',
    entry: 'nav-link',
    description: 'Sidebar navigation row with icons, descriptions, active tint, and collapsible nested items.',
    playground: <NavLinkPlayground />,
    docs: [
      {
        level: 'basic',
        title: 'Active Navigation Item',
        desc: 'Highlight the current route using leading icons and active state.',
        snippet: <div className="w-full max-w-xs"><NavLink label="Overview" leftSection={<Home size={14} />} active /></div>,
        code: `import { NavLink } from 'kalki-ui/nav-link';\n\n<NavLink label="Overview" leftSection={<Home size={14} />} active />`,
      },
      {
        level: 'medium',
        title: 'Collapsible Nested Sidebar Tree',
        desc: 'Nest NavLink items cleanly to build multi-level documentation or dashboard menus.',
        snippet: (
          <div className="w-full max-w-xs space-y-1">
            <NavLink label="Home" leftSection={<Home size={14} />} active />
            <NavLink label="Components" leftSection={<Layers size={14} />} defaultOpened>
              <NavLink label="Buttons" />
              <NavLink label="Forms" />
            </NavLink>
            <NavLink label="Settings" leftSection={<Settings size={14} />} />
          </div>
        ),
        code: `<NavLink label="Components" leftSection={<Layers size={14} />} defaultOpened>\n  <NavLink label="Buttons" />\n  <NavLink label="Forms" />\n</NavLink>`,
      },
      {
        level: 'advanced',
        title: 'Workspace Settings Sidebar with Descriptions',
        desc: 'Pair descriptions, active variants, and disabled rows for enterprise admin consoles.',
        snippet: (
          <div className="w-full max-w-xs space-y-1 rounded-xl border border-border bg-card p-2">
            <NavLink variant="filled" active label="Billing & Usage" description="Pro Plan · Active" leftSection={<Layers size={14} />} />
            <NavLink variant="light" label="Team Access" description="14 members" leftSection={<Home size={14} />} />
            <NavLink variant="subtle" disabled label="Audit Exports" description="Enterprise only" leftSection={<Settings size={14} />} />
          </div>
        ),
        code: `<NavLink variant="filled" active label="Billing & Usage" description="Pro Plan · Active" />\n<NavLink variant="subtle" disabled label="Audit Exports" description="Enterprise only" />`,
      },
    ],
  },
  pagination: {
    name: 'Pagination',
    title: 'Pagination',
    entry: 'pagination',
    description: 'Accessible pagination bar with smart ellipsis ranges, edge jumps, and aria-current support.',
    playground: <PaginationPlayground />,
    docs: [
      {
        level: 'basic',
        title: 'Standard Page Bar',
        desc: 'Automatic ellipsis handling across large total page counts.',
        snippet: <Pagination total={8} defaultValue={2} />,
        code: `import { Pagination } from 'kalki-ui/pagination';\n\n<Pagination total={8} defaultValue={2} />`,
      },
      {
        level: 'medium',
        title: 'Subtle Variant with Edge Controls',
        desc: 'Provide first/last jump buttons for multi-page logs and directories.',
        snippet: <Pagination total={14} defaultValue={5} variant="subtle" withEdges />,
        code: `<Pagination total={14} defaultValue={5} variant="subtle" withEdges />`,
      },
      {
        level: 'advanced',
        title: 'Data Table Footer Summary Bar',
        desc: 'Align visible row counts beside controlled pagination controls.',
        snippet: (
          <div className="flex w-full max-w-lg flex-col items-center justify-between gap-2 rounded-xl border border-border bg-card px-4 py-2.5 sm:flex-row">
            <span className="text-xs text-muted-foreground">Showing 41–60 of 240 records</span>
            <Pagination total={12} defaultValue={3} size="sm" variant="primary" />
          </div>
        ),
        code: `<div className="flex items-center justify-between border-t px-4 py-2.5">\n  <span className="text-xs text-muted-foreground">Showing {from}–{to} of {total}</span>\n  <Pagination total={pages} value={page} onChange={setPage} size="sm" variant="primary" />\n</div>`,
      },
    ],
  },
  'table-of-contents': {
    name: 'TableOfContents',
    title: 'TableOfContents',
    entry: 'table-of-contents',
    description: 'Nested document heading outline with active rail indicator and optional auto-discovery.',
    playground: <TocPlayground />,
    docs: [
      {
        level: 'basic',
        title: 'Static Section Outline',
        desc: 'Display explicit anchor links with active indicator highlighting.',
        snippet: (
          <div className="w-full max-w-xs">
            <TableOfContents
              activeId="api"
              links={[
                { id: 'intro', label: 'Introduction', depth: 1 },
                { id: 'setup', label: 'Quick Setup', depth: 2 },
                { id: 'api', label: 'Props Reference', depth: 1 },
              ]}
            />
          </div>
        ),
        code: `import { TableOfContents } from 'kalki-ui/table-of-contents';\n\n<TableOfContents activeId="api" links={links} />`,
      },
      {
        level: 'medium',
        title: 'Compact Article Reader Rail',
        desc: 'Use small density inside sticky right-hand sidebars of long-form docs.',
        snippet: (
          <div className="w-full max-w-xs rounded-xl border border-border bg-card p-3">
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">On this page</p>
            <TableOfContents
              size="sm"
              activeId="colors"
              links={[
                { id: 'tokens', label: 'Design Tokens', depth: 1 },
                { id: 'colors', label: 'Color Palette', depth: 2 },
                { id: 'spacing', label: 'Spacing Scale', depth: 2 },
              ]}
            />
          </div>
        ),
        code: `<aside className="sticky top-20">\n  <TableOfContents size="sm" activeId={activeId} links={headings} />\n</aside>`,
      },
      {
        level: 'advanced',
        title: 'Auto-Discovered Heading Sync',
        desc: 'Omit manual links and let TableOfContents observe headings directly on the document.',
        snippet: (
          <div className="w-full max-w-xs rounded-xl border border-dashed border-border bg-muted/20 p-3 text-xs text-muted-foreground">
            Pass <code className="docs-inline-code">selector="h2, h3"</code> to automatically track scrolled page headings via IntersectionObserver.
          </div>
        ),
        code: `<TableOfContents selector="article h2, article h3" onLinkClick={(link) => router.replace(\`#\${link.id}\`)} />`,
      },
    ],
  },
  tree: {
    name: 'Tree',
    title: 'Tree',
    entry: 'tree',
    description: 'Expandable hierarchical tree view supporting keyboard navigation, icons, and selection.',
    playground: <TreePlayground />,
    docs: [
      {
        level: 'basic',
        title: 'Basic File Explorer',
        desc: 'Render nested folders and files with expand/collapse chevrons.',
        snippet: (
          <div className="w-full max-w-xs">
            <Tree
              defaultExpandedValues={['pkg']}
              data={[
                {
                  value: 'pkg',
                  label: 'kalki-ui',
                  icon: <Folder size={14} />,
                  children: [
                    { value: 'components', label: 'components', icon: <Folder size={14} /> },
                    { value: 'index', label: 'index.ts', icon: <FileText size={14} /> },
                  ],
                },
              ]}
            />
          </div>
        ),
        code: `import { Tree } from 'kalki-ui/tree';\n\n<Tree defaultExpandedValues={['pkg']} data={data} />`,
      },
      {
        level: 'medium',
        title: 'Compact Project Navigator',
        desc: 'Highlight the currently active file cleanly inside an IDE sidebar.',
        snippet: (
          <div className="w-full max-w-xs rounded-xl border border-border bg-card p-2">
            <Tree
              size="sm"
              defaultExpandedValues={['src', 'app']}
              selectedValue="layout"
              data={[
                {
                  value: 'src',
                  label: 'src',
                  icon: <Folder size={13} />,
                  children: [
                    {
                      value: 'app',
                      label: 'app',
                      icon: <Folder size={13} />,
                      children: [{ value: 'layout', label: 'layout.tsx', icon: <FileText size={13} /> }],
                    },
                    { value: 'env', label: 'vite-env.d.ts', icon: <FileText size={13} /> },
                  ],
                },
              ]}
            />
          </div>
        ),
        code: `<Tree size="sm" defaultExpandedValues={['src', 'app']} selectedValue={activeFile} onSelect={setActiveFile} data={projectTree} />`,
      },
      {
        level: 'advanced',
        title: 'Split Documentation Resource Browser',
        desc: 'Pair Tree navigation beside live detail metadata for cloud drives or CMS assets.',
        snippet: (
          <div className="grid w-full max-w-md grid-cols-1 gap-3 rounded-xl border border-border bg-card p-3 sm:grid-cols-2">
            <Tree
              size="sm"
              defaultExpandedValues={['assets']}
              selectedValue="hero"
              data={[
                {
                  value: 'assets',
                  label: 'assets',
                  icon: <Folder size={13} />,
                  children: [{ value: 'hero', label: 'hero.png', icon: <FileText size={13} /> }],
                },
              ]}
            />
            <div className="rounded-lg bg-muted/40 p-3 text-xs">
              <p className="font-semibold text-foreground">hero.png</p>
              <p className="mt-1 text-[11px] text-muted-foreground">1920 × 1080 · PNG · 412 KB</p>
            </div>
          </div>
        ),
        code: `<div className="grid grid-cols-2 gap-3">\n  <Tree data={assets} selectedValue={selected} onSelect={setSelected} />\n  <AssetInspector id={selected} />\n</div>`,
      },
    ],
  },
};
