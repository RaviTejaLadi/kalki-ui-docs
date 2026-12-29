import React, { useState } from 'react';
import {
  AppShell,
  AppShellHeader,
  AppShellMain,
  AppShellNavbar,
  AspectRatio,
  Center,
  Grid,
  GridCol,
  Group,
  SimpleGrid,
} from 'kalki-ui';
import PlaygroundShell, { CheckboxGrid, OptionGroup } from '@/components/playground/PlaygroundShell';
import type { DedicatedSpec } from '../DedicatedDocPage';

const Tile: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="rounded-lg border border-border bg-card px-3 py-2 text-center text-xs font-medium text-foreground shadow-sm">
    {children}
  </div>
);

const AppShellPlayground: React.FC = () => {
  const [navCollapsed, setNavCollapsed] = useState(false);
  const [withBorder, setWithBorder] = useState(true);
  const code = `<AppShell\n  header={{ height: 48, position: 'static' }}\n  navbar={{ width: 160, breakpoint: 'sm', collapsed: { desktop: ${navCollapsed} } }}\n  withBorder={${withBorder}}\n>\n  <AppShellHeader>Header</AppShellHeader>\n  <AppShellNavbar>Nav</AppShellNavbar>\n  <AppShellMain>Content</AppShellMain>\n</AppShell>`;
  return (
    <PlaygroundShell
      preview={
        <div className="relative h-48 w-full overflow-hidden rounded-xl border border-border bg-background">
          <AppShell
            header={{ height: 38, position: 'static' }}
            navbar={{ width: 128, breakpoint: 'sm', collapsed: { desktop: navCollapsed } }}
            withBorder={withBorder}
            padding="sm"
          >
            <AppShellHeader className="px-3 text-xs font-semibold">Header Bar</AppShellHeader>
            <AppShellNavbar className="p-2 text-xs text-muted-foreground">Sidebar</AppShellNavbar>
            <AppShellMain className="text-xs text-muted-foreground">Main workspace region</AppShellMain>
          </AppShell>
        </div>
      }
      controls={
        <CheckboxGrid
          options={[
            { label: 'Collapse Navbar', checked: navCollapsed, onChange: setNavCollapsed },
            { label: 'With Border', checked: withBorder, onChange: setWithBorder },
          ]}
        />
      }
      code={code}
    />
  );
};

const AspectRatioPlayground: React.FC = () => {
  const [ratio, setRatio] = useState<'16/9' | '4/3' | '1/1' | '21/9'>('16/9');
  const num = ratio === '16/9' ? 16 / 9 : ratio === '4/3' ? 4 / 3 : ratio === '21/9' ? 21 / 9 : 1;
  const code = `<AspectRatio ratio={${ratio}}>\n  <img src="/cover.jpg" alt="Cover" />\n</AspectRatio>`;
  return (
    <PlaygroundShell
      preview={
        <div className="w-full max-w-xs">
          <AspectRatio ratio={num} className="rounded-xl border border-border bg-muted/60">
            <div className="flex items-center justify-center font-mono text-xs font-semibold text-muted-foreground">
              {ratio}
            </div>
          </AspectRatio>
        </div>
      }
      controls={<OptionGroup label="Ratio" options={['16/9', '4/3', '1/1', '21/9'] as const} value={ratio} onChange={setRatio} />}
      code={code}
    />
  );
};

const CenterPlayground: React.FC = () => {
  const [inline, setInline] = useState(false);
  const code = `<Center${inline ? ' inline' : ''} className="h-24">\n  <span>Centered</span>\n</Center>`;
  return (
    <PlaygroundShell
      preview={
        <Center inline={inline} className="h-24 w-full max-w-xs rounded-xl border border-dashed border-border bg-muted/30 px-6 text-xs font-medium">
          Centered Content
        </Center>
      }
      controls={<CheckboxGrid options={[{ label: 'Inline', checked: inline, onChange: setInline }]} />}
      code={code}
    />
  );
};

const GridPlayground: React.FC = () => {
  const [gap, setGap] = useState<'xs' | 'sm' | 'md' | 'lg'>('sm');
  const code = `<Grid gap="${gap}">\n  <GridCol span={4}>4</GridCol>\n  <GridCol span={8}>8</GridCol>\n</Grid>`;
  return (
    <PlaygroundShell
      preview={
        <div className="w-full max-w-md">
          <Grid gap={gap}>
            <GridCol span={4}><Tile>4 cols</Tile></GridCol>
            <GridCol span={8}><Tile>8 cols</Tile></GridCol>
            <GridCol span={6}><Tile>6 cols</Tile></GridCol>
            <GridCol span={6}><Tile>6 cols</Tile></GridCol>
          </Grid>
        </div>
      }
      controls={<OptionGroup label="Gap" options={['xs', 'sm', 'md', 'lg'] as const} value={gap} onChange={setGap} />}
      code={code}
    />
  );
};

const GroupPlayground: React.FC = () => {
  const [gap, setGap] = useState<'xs' | 'sm' | 'md' | 'lg'>('sm');
  const [grow, setGrow] = useState(false);
  const code = `<Group gap="${gap}"${grow ? ' grow' : ''}>\n  <div>Alpha</div>\n  <div>Beta</div>\n  <div>Gamma</div>\n</Group>`;
  return (
    <PlaygroundShell
      preview={
        <div className="w-full max-w-md">
          <Group gap={gap} grow={grow}>
            <Tile>Alpha</Tile>
            <Tile>Beta</Tile>
            <Tile>Gamma</Tile>
          </Group>
        </div>
      }
      controls={
        <>
          <OptionGroup label="Gap" options={['xs', 'sm', 'md', 'lg'] as const} value={gap} onChange={setGap} />
          <CheckboxGrid options={[{ label: 'Grow Equally', checked: grow, onChange: setGrow }]} />
        </>
      }
      code={code}
    />
  );
};

const SimpleGridPlayground: React.FC = () => {
  const [cols, setCols] = useState<'2' | '3' | '4'>('3');
  const [spacing, setSpacing] = useState<'xs' | 'sm' | 'md' | 'lg'>('sm');
  const code = `<SimpleGrid cols={${cols}} spacing="${spacing}">\n  {/* items */}\n</SimpleGrid>`;
  return (
    <PlaygroundShell
      preview={
        <div className="w-full max-w-md">
          <SimpleGrid cols={Number(cols)} spacing={spacing}>
            {[1, 2, 3, 4, 5, 6].slice(0, Number(cols) * 2).map((n) => (
              <Tile key={n}>Item {n}</Tile>
            ))}
          </SimpleGrid>
        </div>
      }
      controls={
        <>
          <OptionGroup label="Columns" options={['2', '3', '4'] as const} value={cols} onChange={setCols} />
          <OptionGroup label="Spacing" options={['xs', 'sm', 'md', 'lg'] as const} value={spacing} onChange={setSpacing} />
        </>
      }
      code={code}
    />
  );
};

export const layoutSpecs: Record<string, DedicatedSpec> = {
  'app-shell': {
    name: 'AppShell',
    title: 'AppShell',
    entry: 'app-shell',
    description: 'Responsive application layout frame managing header, navbar, aside, footer, and main offsets.',
    playground: <AppShellPlayground />,
    docs: [
      {
        level: 'basic',
        title: 'Header + Sidebar Workspace',
        desc: 'Coordinate top bars and collapsible sidebars using compound notation.',
        snippet: (
          <div className="relative h-36 w-full max-w-lg overflow-hidden rounded-xl border border-border">
            <AppShell header={{ height: 34, position: 'static' }} navbar={{ width: 110, breakpoint: 'sm' }} padding="sm">
              <AppShell.Header className="px-3 text-xs font-semibold">App</AppShell.Header>
              <AppShell.Navbar className="p-2 text-xs text-muted-foreground">Menu</AppShell.Navbar>
              <AppShell.Main className="text-xs text-muted-foreground">Workspace</AppShell.Main>
            </AppShell>
          </div>
        ),
        code: `import { AppShell } from 'kalki-ui/app-shell';\n\n<AppShell header={{ height: 48 }} navbar={{ width: 220, breakpoint: 'sm' }}>\n  <AppShell.Header>App</AppShell.Header>\n  <AppShell.Navbar>Menu</AppShell.Navbar>\n  <AppShell.Main>Workspace</AppShell.Main>\n</AppShell>`,
      },
      {
        level: 'medium',
        title: 'Three-Column Docs Layout with Aside',
        desc: 'Add a right-side auxiliary rail for table of contents or inspectors.',
        snippet: (
          <div className="relative h-40 w-full max-w-lg overflow-hidden rounded-xl border border-border">
            <AppShell header={{ height: 32, position: 'static' }} navbar={{ width: 96, breakpoint: 'sm' }} aside={{ width: 96, breakpoint: 'sm' }} padding="sm">
              <AppShell.Header className="px-3 text-xs font-semibold">Docs</AppShell.Header>
              <AppShell.Navbar className="p-2 text-[11px] text-muted-foreground">Pages</AppShell.Navbar>
              <AppShell.Main className="text-[11px] text-muted-foreground">Article body</AppShell.Main>
              <AppShell.Aside className="p-2 text-[11px] text-muted-foreground">Outline</AppShell.Aside>
            </AppShell>
          </div>
        ),
        code: `<AppShell header={{ height: 48, position: 'static' }} navbar={{ width: 200 }} aside={{ width: 200 }}>\n  <AppShell.Header>Docs</AppShell.Header>\n  <AppShell.Navbar>Pages</AppShell.Navbar>\n  <AppShell.Main>Article body</AppShell.Main>\n  <AppShell.Aside>Outline</AppShell.Aside>\n</AppShell>`,
      },
      {
        level: 'advanced',
        title: 'Full IDE Frame with Alt Layout & Footer',
        desc: 'Span sidebars full-height (`layout="alt"`) alongside a static header and status footer.',
        snippet: (
          <div className="relative h-44 w-full max-w-lg overflow-hidden rounded-xl border border-border">
            <AppShell layout="alt" header={{ height: 30, position: 'static' }} footer={{ height: 24, position: 'static' }} navbar={{ width: 100, breakpoint: 'sm' }} padding="xs">
              <AppShell.Header className="px-3 text-[11px] font-semibold">editor.tsx</AppShell.Header>
              <AppShell.Navbar className="p-2 text-[11px] text-muted-foreground">Explorer</AppShell.Navbar>
              <AppShell.Main className="font-mono text-[11px] text-muted-foreground">export default function App()</AppShell.Main>
              <AppShell.Footer className="px-3 text-[10px] text-muted-foreground">Ln 12, Col 4 · UTF-8</AppShell.Footer>
            </AppShell>
          </div>
        ),
        code: `<AppShell layout="alt" header={{ height: 40, position: 'static' }} footer={{ height: 28, position: 'static' }} navbar={{ width: 220 }}>\n  <AppShell.Header>editor.tsx</AppShell.Header>\n  <AppShell.Navbar>Explorer</AppShell.Navbar>\n  <AppShell.Main>{code}</AppShell.Main>\n  <AppShell.Footer>Ln 12, Col 4 · UTF-8</AppShell.Footer>\n</AppShell>`,
      },
    ],
  },
  'aspect-ratio': {
    name: 'AspectRatio',
    title: 'AspectRatio',
    entry: 'aspect-ratio',
    description: 'Maintains exact width-to-height proportions for images, videos, embeds, and placeholders.',
    playground: <AspectRatioPlayground />,
    docs: [
      {
        level: 'basic',
        title: 'Common Media Ratios',
        desc: 'Compare widescreen, standard, and square containers side by side.',
        snippet: (
          <div className="grid w-full max-w-md grid-cols-3 gap-3">
            <AspectRatio ratio={16 / 9} className="rounded-lg border border-border bg-muted/50"><div className="flex items-center justify-center text-xs">16:9</div></AspectRatio>
            <AspectRatio ratio={4 / 3} className="rounded-lg border border-border bg-muted/50"><div className="flex items-center justify-center text-xs">4:3</div></AspectRatio>
            <AspectRatio ratio={1} className="rounded-lg border border-border bg-muted/50"><div className="flex items-center justify-center text-xs">1:1</div></AspectRatio>
          </div>
        ),
        code: `import { AspectRatio } from 'kalki-ui/aspect-ratio';\n\n<AspectRatio ratio={16 / 9}><img src="/hero.jpg" alt="" /></AspectRatio>`,
      },
      {
        level: 'medium',
        title: 'Zero-CLS Product Image Card',
        desc: 'Reserve exact image bounds before high-DPI photography finishes downloading.',
        snippet: (
          <div className="w-full max-w-xs overflow-hidden rounded-xl border border-border bg-card">
            <AspectRatio ratio={16 / 10}>
              <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80" alt="Alpine valley" className="h-full w-full object-cover" />
            </AspectRatio>
            <div className="p-3"><p className="text-xs font-semibold">Yosemite Pass</p></div>
          </div>
        ),
        code: `<AspectRatio ratio={16 / 10}>\n  <img src="/cover.jpg" alt="Yosemite Pass" className="h-full w-full object-cover" />\n</AspectRatio>`,
      },
      {
        level: 'advanced',
        title: 'Ultrawide Cinema & Portrait Split Gallery',
        desc: 'Combine contrasting ratios cleanly inside responsive grids.',
        snippet: (
          <div className="grid w-full max-w-md grid-cols-1 gap-3 sm:grid-cols-[2fr_1fr]">
            <AspectRatio ratio={21 / 9} className="rounded-xl border border-border bg-gradient-to-br from-blue-500/20 to-indigo-500/20"><div className="flex items-center justify-center font-mono text-xs">21:9 Banner</div></AspectRatio>
            <AspectRatio ratio={3 / 4} className="rounded-xl border border-border bg-gradient-to-br from-purple-500/20 to-pink-500/20"><div className="flex items-center justify-center font-mono text-xs">3:4 Poster</div></AspectRatio>
          </div>
        ),
        code: `<div className="grid grid-cols-1 gap-3 sm:grid-cols-[2fr_1fr]">\n  <AspectRatio ratio={21 / 9}>{banner}</AspectRatio>\n  <AspectRatio ratio={3 / 4}>{poster}</AspectRatio>\n</div>`,
      },
    ],
  },
  center: {
    name: 'Center',
    title: 'Center',
    entry: 'center',
    description: 'Utility container aligning children on both axes using flex or inline-flex.',
    playground: <CenterPlayground />,
    docs: [
      {
        level: 'basic',
        title: 'Centered Empty Placeholder',
        desc: 'Center status readouts or icons inside fixed-height areas.',
        snippet: <Center className="h-20 w-full max-w-xs rounded-xl border border-border bg-card text-xs">Centered message</Center>,
        code: `import { Center } from 'kalki-ui/center';\n\n<Center className="h-20">Centered message</Center>`,
      },
      {
        level: 'medium',
        title: 'Inline Icon + Text Link Alignment',
        desc: 'Pass `inline` to align micro-icons cleanly within inline labels.',
        snippet: <p className="text-xs text-muted-foreground">Status: <Center inline className="ml-1 rounded-full border border-border bg-card px-2 py-0.5 text-[11px] font-medium text-foreground">Healthy</Center></p>,
        code: `<Center inline className="gap-1.5"><span>Healthy</span></Center>`,
      },
      {
        level: 'advanced',
        title: 'Full-Card Empty Dropzone Prompt',
        desc: 'Layer Center inside dashed upload surfaces for effortless visual balance.',
        snippet: (
          <Center className="h-28 w-full max-w-sm flex-col gap-1 rounded-xl border border-dashed border-border bg-muted/25 p-4 text-center">
            <p className="text-xs font-semibold text-foreground">No records synced yet</p>
            <p className="text-[11px] text-muted-foreground">Connect a repository to populate metrics.</p>
          </Center>
        ),
        code: `<Center className="h-40 flex-col gap-1 rounded-xl border border-dashed">\n  <p className="text-sm font-semibold">No records synced yet</p>\n  <p className="text-xs text-muted-foreground">Connect a repository to begin.</p>\n</Center>`,
      },
    ],
  },
  grid: {
    name: 'Grid',
    title: 'Grid',
    entry: 'grid',
    description: '12-column responsive CSS grid paired with GridCol span components.',
    playground: <GridPlayground />,
    docs: [
      {
        level: 'basic',
        title: 'Asymmetric Split (Compound)',
        desc: 'Combine 3/9 or 4/8 column splits using Grid.Col.',
        snippet: <div className="w-full max-w-md"><Grid gap="xs"><Grid.Col span={3}><Tile>Nav</Tile></Grid.Col><Grid.Col span={9}><Tile>Main</Tile></Grid.Col></Grid></div>,
        code: `import { Grid } from 'kalki-ui/grid';\n\n<Grid gap="sm">\n  <Grid.Col span={3}>Nav</Grid.Col>\n  <Grid.Col span={9}>Main</Grid.Col>\n</Grid>`,
      },
      {
        level: 'medium',
        title: 'Dashboard 8/4 Overview Row',
        desc: 'Pair a primary chart panel beside a secondary activity sidebar.',
        snippet: (
          <div className="w-full max-w-md">
            <Grid gap="sm">
              <Grid.Col span={8}><Tile>Revenue Chart (8)</Tile></Grid.Col>
              <Grid.Col span={4}><Tile>Alerts (4)</Tile></Grid.Col>
              <Grid.Col span={4}><Tile>KPI 1</Tile></Grid.Col>
              <Grid.Col span={4}><Tile>KPI 2</Tile></Grid.Col>
              <Grid.Col span={4}><Tile>KPI 3</Tile></Grid.Col>
            </Grid>
          </div>
        ),
        code: `<Grid gap="sm">\n  <Grid.Col span={8}><RevenueChart /></Grid.Col>\n  <Grid.Col span={4}><AlertsPanel /></Grid.Col>\n</Grid>`,
      },
      {
        level: 'advanced',
        title: 'Responsive Breakpoint Reflow Form Grid',
        desc: 'Adapt column spans automatically from full width on mobile to multi-column on desktop.',
        snippet: (
          <div className="w-full max-w-md">
            <Grid gap="sm">
              <Grid.Col span={{ base: 12, sm: 6 }}><Tile>First Name</Tile></Grid.Col>
              <Grid.Col span={{ base: 12, sm: 6 }}><Tile>Last Name</Tile></Grid.Col>
              <Grid.Col span={12}><Tile>Street Address (12)</Tile></Grid.Col>
              <Grid.Col span={{ base: 12, sm: 5 }}><Tile>City</Tile></Grid.Col>
              <Grid.Col span={{ base: 6, sm: 4 }}><Tile>State</Tile></Grid.Col>
              <Grid.Col span={{ base: 6, sm: 3 }}><Tile>ZIP</Tile></Grid.Col>
            </Grid>
          </div>
        ),
        code: `<Grid gap="sm">\n  <Grid.Col span={{ base: 12, sm: 6 }}><Input label="First Name" /></Grid.Col>\n  <Grid.Col span={{ base: 12, sm: 6 }}><Input label="Last Name" /></Grid.Col>\n  <Grid.Col span={12}><Input label="Address" /></Grid.Col>\n</Grid>`,
      },
    ],
  },
  group: {
    name: 'Group',
    title: 'Group',
    entry: 'group',
    description: 'Horizontal toolbar wrapper with consistent spacing, alignment, and optional grow mode.',
    playground: <GroupPlayground />,
    docs: [
      {
        level: 'basic',
        title: 'Inline Action Row',
        desc: 'Align inline buttons and metadata chips effortlessly.',
        snippet: <Group gap="sm"><Tile>Cancel</Tile><Tile>Confirm</Tile></Group>,
        code: `import { Group } from 'kalki-ui/group';\n\n<Group gap="sm"><button>Cancel</button><button>Confirm</button></Group>`,
      },
      {
        level: 'medium',
        title: 'Equal-Width Segmented Action Bar',
        desc: 'Enable `grow` so sibling tiles share available row width equally.',
        snippet: <div className="w-full max-w-sm"><Group gap="xs" grow><Tile>Draft</Tile><Tile>Review</Tile><Tile>Live</Tile></Group></div>,
        code: `<Group gap="xs" grow>\n  <button>Draft</button>\n  <button>Review</button>\n  <button>Live</button>\n</Group>`,
      },
      {
        level: 'advanced',
        title: 'Card Header with Justified Controls',
        desc: 'Pair `justify="space-between"` with nested groups for crisp modal and toolbar headers.',
        snippet: (
          <div className="w-full max-w-md rounded-xl border border-border bg-card px-4 py-3">
            <Group justify="between" align="center">
              <span className="text-xs font-semibold">Project Members</span>
              <Group gap="xs"><Tile>Export</Tile><Tile>Invite</Tile></Group>
            </Group>
          </div>
        ),
        code: `<Group justify="between" align="center">\n  <h3>Project Members</h3>\n  <Group gap="xs">\n    <Button variant="outline">Export</Button>\n    <Button variant="primary">Invite</Button>\n  </Group>\n</Group>`,
      },
    ],
  },
  'simple-grid': {
    name: 'SimpleGrid',
    title: 'SimpleGrid',
    entry: 'simple-grid',
    description: 'Equal-width multi-column grid supporting responsive breakpoint column objects.',
    playground: <SimpleGridPlayground />,
    docs: [
      {
        level: 'basic',
        title: 'Three Equal Cards',
        desc: 'Distribute metric or feature cards evenly across rows.',
        snippet: <div className="w-full max-w-md"><SimpleGrid cols={3} spacing="sm"><Tile>A</Tile><Tile>B</Tile><Tile>C</Tile></SimpleGrid></div>,
        code: `import { SimpleGrid } from 'kalki-ui/simple-grid';\n\n<SimpleGrid cols={3} spacing="sm">{children}</SimpleGrid>`,
      },
      {
        level: 'medium',
        title: 'Responsive Breakpoint Columns',
        desc: 'Stack on narrow screens and expand to 2 or 3 columns smoothly on tablets and desktops.',
        snippet: (
          <div className="w-full max-w-md">
            <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="xs">
              {['MRR', 'DAU', 'NPS', 'SLA'].map((kpi) => <Tile key={kpi}>{kpi}</Tile>)}
            </SimpleGrid>
          </div>
        ),
        code: `<SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="md">\n  {kpis.map((k) => <StatCard key={k.id} {...k} />)}\n</SimpleGrid>`,
      },
      {
        level: 'advanced',
        title: 'Adaptive Catalog Gallery Grid',
        desc: 'Keep heterogeneous product cards optically aligned with consistent horizontal and vertical rhythm.',
        snippet: (
          <div className="w-full max-w-lg">
            <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="sm">
              {[{ name: 'Starter', price: '$0' }, { name: 'Pro', price: '$29' }, { name: 'Team', price: '$99' }].map((plan) => (
                <div key={plan.name} className="rounded-xl border border-border bg-card p-3 text-center">
                  <p className="text-[11px] font-medium text-muted-foreground">{plan.name}</p>
                  <p className="mt-1 font-mono text-sm font-bold text-foreground">{plan.price}</p>
                </div>
              ))}
            </SimpleGrid>
          </div>
        ),
        code: `<SimpleGrid cols={{ base: 1, sm: 3 }} spacing="md">\n  {plans.map((plan) => <PricingCard key={plan.name} {...plan} />)}\n</SimpleGrid>`,
      },
    ],
  },
};
