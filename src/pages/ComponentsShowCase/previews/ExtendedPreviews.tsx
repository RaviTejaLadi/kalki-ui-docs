import React, { useState } from 'react';
import {
  Bold,
  CheckCircle2,
  Folder,
  FileText,
  Home,
  Italic,
  Plus,
  Rocket,
  Sparkles,
  Upload,
  Underline,
} from 'lucide-react';
import {
  ActionBar,
  ActionIcon,
  AlphaSlider,
  AngleSlider,
  AppShell,
  AspectRatio,
  AudioPlayer,
  Autocomplete,
  BackgroundImage,
  Blockquote,
  Burger,
  CameraCapture,
  Cascader,
  Center,
  Chip,
  ChipGroup,
  Collapse,
  ColorInput,
  ColorPicker,
  ColorSwatch,
  ColorWheel,
  Combobox,
  CompareSlider,
  CopyButton,
  Dialog,
  Divider,
  DownloadTrigger,
  FileButton,
  FileInput,
  FilePreview,
  FloatingIndicator,
  FloatingWindow,
  Grid,
  Group,
  HoverCard,
  HueSlider,
  ImageZoom,
  Indicator,
  JsonInput,
  Kbd,
  Lightbox,
  Loader,
  LoadingOverlay,
  Mark,
  Marquee,
  MaskInput,
  MediaPlayer,
  Mentions,
  Menu,
  Menubar,
  MultiSelect,
  NavLink,
  Notification,
  NumberFormatter,
  NumberInput,
  OverflowList,
  Overlay,
  Pagination,
  PasswordInput,
  Persona,
  PhoneInput,
  PinInput,
  Popover,
  Progress,
  QRCode,
  RangeSlider,
  Rating,
  RingProgress,
  RollingNumber,
  ScreenCapture,
  SegmentedControl,
  SemiCircleProgress,
  SimpleGrid,
  Spoiler,
  Stat,
  TableOfContents,
  TagsInput,
  ThemeIcon,
  Timeline,
  Toolbar,
  Tooltip,
  Tree,
  TreeSelect,
  UploadPreview,
  Video,
  VideoPlayer,
  VideoThumbnail,
  Waveform,
} from 'kalki-ui';

const IMG_A = 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=640&q=70';
const IMG_B = 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=640&q=70';
const SAMPLE_VIDEO = 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';
const SAMPLE_AUDIO = 'https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3';

const Tile: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="rounded-md border border-border bg-card px-2.5 py-1.5 text-center text-[11px] font-medium">
    {children}
  </div>
);

function OverlayTriggerDemo({ label, render }: { label: string; render: (open: boolean, setOpen: (v: boolean) => void) => React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-col items-center gap-2">
      <button type="button" onClick={() => setOpen(!open)} className="rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium shadow-sm">
        {open ? `Close ${label}` : `Open ${label}`}
      </button>
      {render(open, setOpen)}
    </div>
  );
}

function FloatingIndicatorShowcase() {
  const [active, setActive] = useState(0);
  const [parentEl, setParentEl] = useState<HTMLDivElement | null>(null);
  const [targetEl, setTargetEl] = useState<HTMLButtonElement | null>(null);
  const btnRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const tabs = ['Design', 'Code', 'API'];
  React.useEffect(() => {
    setTargetEl(btnRefs.current[active] ?? null);
  }, [active]);
  return (
    <div ref={setParentEl} className="relative inline-flex rounded-lg border border-border bg-muted/60 p-1">
      <FloatingIndicator target={targetEl} parent={parentEl} className="rounded-md bg-card shadow-sm" />
      {tabs.map((t, i) => (
        <button key={t} ref={(el) => { btnRefs.current[i] = el; }} type="button" onClick={() => setActive(i)} className="relative z-10 px-3 py-1 text-xs font-medium">
          {t}
        </button>
      ))}
    </div>
  );
}

function CollapseShowcase() {
  const [open, setOpen] = useState(true);
  return (
    <div className="w-full max-w-[220px] space-y-2">
      <button type="button" onClick={() => setOpen((o) => !o)} className="rounded-md border border-border bg-card px-2.5 py-1 text-xs font-medium">
        {open ? 'Collapse' : 'Expand'}
      </button>
      <Collapse in={open}>
        <div className="rounded-md border border-border bg-card p-2 text-[11px] text-muted-foreground">Expanded panel</div>
      </Collapse>
    </div>
  );
}

export interface ShowcaseEntry {
  name: string;
  description: string;
  category: 'Actions' | 'Media' | 'Inputs' | 'Combobox' | 'Overlays' | 'Data Display' | 'Feedback' | 'Navigation' | 'Layout' | 'Typography' | 'Miscellaneous';
  href: string;
  preview: React.ReactNode;
}

export const extendedShowcaseItems: ShowcaseEntry[] = [
  // Actions (4)
  { name: 'ActionIcon', description: 'Square icon-only action button.', category: 'Actions', href: '/components/action-icon', preview: <div className="flex gap-2"><ActionIcon aria-label="Add" variant="primary"><Plus size={15} /></ActionIcon><ActionIcon aria-label="Outline" variant="outline"><Sparkles size={15} /></ActionIcon></div> },
  { name: 'CopyButton', description: 'Clipboard copy trigger with status feedback.', category: 'Actions', href: '/components/copy-button', preview: <CopyButton value="npm install kalki-ui" label="Copy" copiedLabel="Copied!" /> },
  { name: 'DownloadTrigger', description: 'Download text, Blob, or async exports.', category: 'Actions', href: '/components/download-trigger', preview: <DownloadTrigger data="hello" filename="note.txt">Download</DownloadTrigger> },
  { name: 'FileButton', description: 'Headless trigger for native file pickers.', category: 'Actions', href: '/components/file-button', preview: <FileButton onChange={() => {}}>{({ onClick }) => <button type="button" onClick={onClick} className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium"><Upload size={13} />Upload</button>}</FileButton> },

  // Typography (2)
  { name: 'Blockquote', description: 'Editorial callout quote with citation.', category: 'Typography', href: '/components/blockquote', preview: <div className="w-full max-w-[240px]"><Blockquote cite="Dieter Rams">Less, but better.</Blockquote></div> },
  { name: 'Mark', description: 'Inline semantic highlight marker.', category: 'Typography', href: '/components/mark', preview: <p className="text-xs"><Mark>Warning</Mark> · <Mark variant="primary">Primary</Mark> · <Mark variant="success">Success</Mark></p> },

  // Layout (6)
  { name: 'AppShell', description: 'Header/navbar/aside/footer/main app frame.', category: 'Layout', href: '/components/app-shell', preview: <div className="relative h-24 w-full overflow-hidden rounded-lg border border-border"><AppShell header={{ height: 24, position: 'static' }} navbar={{ width: 64, breakpoint: 'sm' }} padding="xs"><AppShell.Header className="px-2 text-[10px] font-semibold">Header</AppShell.Header><AppShell.Navbar className="p-1 text-[10px]">Nav</AppShell.Navbar><AppShell.Main className="text-[10px]">Main</AppShell.Main></AppShell></div> },
  { name: 'AspectRatio', description: 'Locks media to fixed width/height ratios.', category: 'Layout', href: '/components/aspect-ratio', preview: <div className="w-36"><AspectRatio ratio={16 / 9} className="rounded-lg border border-border bg-muted/50"><div className="flex items-center justify-center text-xs font-mono">16:9</div></AspectRatio></div> },
  { name: 'Center', description: 'Centers content horizontally and vertically.', category: 'Layout', href: '/components/center', preview: <Center className="h-16 w-40 rounded-lg border border-dashed border-border text-xs">Centered</Center> },
  { name: 'Grid', description: '12-column responsive CSS grid.', category: 'Layout', href: '/components/grid', preview: <div className="w-full max-w-[220px]"><Grid gap="xs"><Grid.Col span={4}><Tile>4</Tile></Grid.Col><Grid.Col span={8}><Tile>8</Tile></Grid.Col></Grid></div> },
  { name: 'Group', description: 'Horizontal inline grouping toolbar.', category: 'Layout', href: '/components/group', preview: <Group gap="xs"><Tile>A</Tile><Tile>B</Tile><Tile>C</Tile></Group> },
  { name: 'SimpleGrid', description: 'Equal-width responsive multi-column grid.', category: 'Layout', href: '/components/simple-grid', preview: <div className="w-full max-w-[220px]"><SimpleGrid cols={3} spacing="xs"><Tile>1</Tile><Tile>2</Tile><Tile>3</Tile></SimpleGrid></div> },

  // Navigation (5)
  { name: 'Burger', description: 'Animated menu toggle button.', category: 'Navigation', href: '/components/burger', preview: <div className="flex gap-3"><Burger opened={false} aria-label="Open" /><Burger opened aria-label="Close" /></div> },
  { name: 'NavLink', description: 'Nested sidebar navigation link row.', category: 'Navigation', href: '/components/nav-link', preview: <div className="w-full max-w-[200px]"><NavLink label="Overview" leftSection={<Home size={14} />} active /></div> },
  { name: 'Pagination', description: 'Smart ellipsis page navigation bar.', category: 'Navigation', href: '/components/pagination', preview: <Pagination total={5} defaultValue={2} size="sm" /> },
  { name: 'TableOfContents', description: 'Nested section heading outline.', category: 'Navigation', href: '/components/table-of-contents', preview: <div className="w-40"><TableOfContents activeId="b" size="sm" links={[{ id: 'a', label: 'Intro', depth: 1 }, { id: 'b', label: 'Tokens', depth: 2 }]} /></div> },
  { name: 'Tree', description: 'Expandable hierarchical file tree.', category: 'Navigation', href: '/components/tree', preview: <div className="w-44"><Tree defaultExpandedValues={['s']} data={[{ value: 's', label: 'src', icon: <Folder size={13} />, children: [{ value: 'i', label: 'index.ts', icon: <FileText size={13} /> }] }]} /></div> },

  // Feedback (5)
  { name: 'Loader', description: 'Spinner, dots, and bars loading styles.', category: 'Feedback', href: '/components/loader', preview: <div className="flex items-center gap-5"><Loader variant="spinner" /><Loader variant="dots" /><Loader variant="bars" /></div> },
  { name: 'Notification', description: 'Status notification card with close & live role.', category: 'Feedback', href: '/components/notification', preview: <div className="w-full max-w-[250px]"><Notification color="success" icon={<CheckCircle2 size={15} />} title="Saved" message="Changes published." /></div> },
  { name: 'Progress', description: 'Linear, stacked, and indeterminate progress.', category: 'Feedback', href: '/components/progress', preview: <div className="w-full max-w-[220px]"><Progress value={72} striped animated /></div> },
  { name: 'RingProgress', description: 'Circular multi-section SVG gauge.', category: 'Feedback', href: '/components/ring-progress', preview: <RingProgress size={84} thickness={8} sections={[{ value: 68, color: '#007aff' }]} label={<span className="font-mono text-xs font-bold">68%</span>} /> },
  { name: 'SemiCircleProgress', description: '180° arch progress meter.', category: 'Feedback', href: '/components/semi-circle-progress', preview: <SemiCircleProgress value={82} size={130} thickness={10} label={<span className="font-mono text-sm font-bold">82%</span>} /> },

  // Inputs (17)
  { name: 'PasswordInput', description: 'Password input with live strength meter.', category: 'Inputs', href: '/components/password-input', preview: <div className="w-full max-w-[220px]"><PasswordInput label="Password" withStrengthMeter defaultValue="Kalki@2026!" /></div> },
  { name: 'NumberInput', description: 'Numeric spinbutton with steppers & clamping.', category: 'Inputs', href: '/components/number-input', preview: <div className="w-full max-w-[200px]"><NumberInput prefix="$" defaultValue={49} min={0} /></div> },
  { name: 'PhoneInput', description: 'Country dial-code selector + tel input.', category: 'Inputs', href: '/components/phone-input', preview: <div className="w-full max-w-[240px]"><PhoneInput defaultDialCode="+1" /></div> },
  { name: 'PinInput', description: 'Single-input OTP/PIN styled as slots.', category: 'Inputs', href: '/components/pin-input', preview: <PinInput length={4} defaultValue="48" /> },
  { name: 'MaskInput', description: 'Pattern-masked formatted input.', category: 'Inputs', href: '/components/mask-input', preview: <div className="w-full max-w-[200px]"><MaskInput mask="aaaa-9999" defaultValue="KLKI2026" /></div> },
  { name: 'JsonInput', description: 'Live JSON syntax validator & formatter.', category: 'Inputs', href: '/components/json-input', preview: <div className="w-full max-w-[230px]"><JsonInput rows={2} defaultValue='{"ok":true}' /></div> },
  { name: 'FileInput', description: 'Native file picker with clear action.', category: 'Inputs', href: '/components/file-input', preview: <div className="w-full max-w-[220px]"><FileInput placeholder="Pick file…" /></div> },
  { name: 'Chip', description: 'Selectable pill chips & Chip.Group.', category: 'Inputs', href: '/components/chip', preview: <ChipGroup multiple defaultValue={['a']}><Chip value="a" size="sm">UI</Chip><Chip value="b" size="sm">A11y</Chip></ChipGroup> },
  { name: 'SegmentedControl', description: 'macOS radiogroup segmented switcher.', category: 'Inputs', href: '/components/segmented-control', preview: <SegmentedControl size="sm" data={['Day', 'Week', 'Month']} defaultValue="Week" /> },
  { name: 'Rating', description: 'Star rating slider with half stars.', category: 'Inputs', href: '/components/rating', preview: <Rating defaultValue={4} fractions={2} /> },
  { name: 'RangeSlider', description: 'Dual-thumb numeric range slider.', category: 'Inputs', href: '/components/range-slider', preview: <div className="w-full max-w-[220px]"><RangeSlider defaultValue={[20, 75]} showValue /></div> },
  { name: 'HueSlider', description: '360° rainbow spectrum hue slider.', category: 'Inputs', href: '/components/hue-slider', preview: <div className="w-full max-w-[220px]"><HueSlider defaultValue={212} /></div> },
  { name: 'AlphaSlider', description: 'Checkerboard opacity slider.', category: 'Inputs', href: '/components/alpha-slider', preview: <div className="w-full max-w-[220px]"><AlphaSlider defaultValue={0.55} /></div> },
  { name: 'AngleSlider', description: 'Interactive circular 0–359° dial.', category: 'Inputs', href: '/components/angle-slider', preview: <AngleSlider defaultValue={135} size={68} /> },
  { name: 'ColorWheel', description: 'Conic/radial HSL color wheel.', category: 'Inputs', href: '/components/color-wheel', preview: <ColorWheel size={96} /> },
  { name: 'ColorPicker', description: 'HSV picker with Hue/Alpha & swatches.', category: 'Inputs', href: '/components/color-picker', preview: <ColorPicker /> },
  { name: 'ColorInput', description: 'Hex input with popover ColorPicker.', category: 'Inputs', href: '/components/color-input', preview: <div className="w-full max-w-[200px]"><ColorInput defaultValue="#007aff" /></div> },

  // Combobox (7)
  { name: 'Autocomplete', description: 'Live-filtering suggestion combobox.', category: 'Combobox', href: '/components/autocomplete', preview: <div className="w-full max-w-[220px]"><Autocomplete data={['React', 'Vue', 'Svelte']} placeholder="Framework…" /></div> },
  { name: 'MultiSelect', description: 'Searchable pill-based multi-select.', category: 'Combobox', href: '/components/multi-select', preview: <div className="w-full max-w-[230px]"><MultiSelect data={['React', 'Vite', 'TS']} defaultValue={['React']} /></div> },
  { name: 'Combobox', description: 'Compound combobox primitives.', category: 'Combobox', href: '/components/combobox', preview: <div className="w-full max-w-[220px]"><Combobox><Combobox.Target><Combobox.Input placeholder="Find…" /></Combobox.Target><Combobox.Dropdown><Combobox.Options><Combobox.Option value="1">One</Combobox.Option></Combobox.Options></Combobox.Dropdown></Combobox></div> },
  { name: 'Cascader', description: 'Multi-column hierarchical selector.', category: 'Combobox', href: '/components/cascader', preview: <div className="w-full max-w-[210px]"><Cascader options={[{ value: 'us', label: 'USA', children: [{ value: 'ca', label: 'CA' }] }]} placeholder="Region…" /></div> },
  { name: 'TreeSelect', description: 'Expandable tree dropdown selector.', category: 'Combobox', href: '/components/tree-select', preview: <div className="w-full max-w-[210px]"><TreeSelect data={[{ value: 'src', label: 'src', children: [{ value: 'a', label: 'app.tsx' }] }]} placeholder="File…" /></div> },
  { name: 'Mentions', description: 'Textarea with @ / # suggestion popovers.', category: 'Combobox', href: '/components/mentions', preview: <div className="w-full max-w-[220px]"><Mentions data={['alice', 'bob']} rows={2} placeholder="Type @…" /></div> },
  { name: 'TagsInput', description: 'Free-form tag entry input.', category: 'Combobox', href: '/components/tags-input', preview: <div className="w-full max-w-[230px]"><TagsInput defaultValue={['macos', 'ui']} /></div> },

  // Overlays (11)
  { name: 'Popover', description: 'Floating glass panel across 8 positions.', category: 'Overlays', href: '/components/popover', preview: <Popover><Popover.Target><button type="button" className="cursor-pointer rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium">Popover</button></Popover.Target><Popover.Dropdown><p className="text-xs">Quick panel</p></Popover.Dropdown></Popover> },
  { name: 'Tooltip', description: 'Hover/focus micro-hint bubble.', category: 'Overlays', href: '/components/tooltip', preview: <Tooltip label="Tip text"><button type="button" className="rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium">Hover me</button></Tooltip> },
  { name: 'HoverCard', description: 'Rich hover preview card.', category: 'Overlays', href: '/components/hover-card', preview: <HoverCard><HoverCard.Target><span className="cursor-pointer border-b border-dashed border-foreground/50 text-xs font-semibold">Hover @kalki</span></HoverCard.Target><HoverCard.Dropdown><p className="text-xs">Design System</p></HoverCard.Dropdown></HoverCard> },
  { name: 'Menu', description: 'Action menu with shortcuts & submenus.', category: 'Overlays', href: '/components/menu', preview: <Menu><Menu.Target><button type="button" className="rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium">Open Menu</button></Menu.Target><Menu.Dropdown><Menu.Item rightSection="⌘E">Edit</Menu.Item><Menu.Divider /><Menu.Item danger>Delete</Menu.Item></Menu.Dropdown></Menu> },
  { name: 'Menubar', description: 'Horizontal desktop menu bar.', category: 'Overlays', href: '/components/menubar', preview: <Menubar menus={[{ id: 'f', label: 'File', items: [{ label: 'New', shortcut: '⌘N' }] }, { id: 'e', label: 'Edit', items: [{ label: 'Undo', shortcut: '⌘Z' }] }]} /> },
  { name: 'FloatingIndicator', description: 'Animated sliding selection pill.', category: 'Overlays', href: '/components/floating-indicator', preview: <FloatingIndicatorShowcase /> },
  { name: 'ActionBar', description: 'Bottom bulk-selection floating toolbar.', category: 'Overlays', href: '/components/action-bar', preview: <OverlayTriggerDemo label="ActionBar" render={(open, setOpen) => <ActionBar opened={open} selectedCount={3} onClose={() => setOpen(false)} />} /> },
  { name: 'Dialog', description: 'Non-blocking floating corner dialog.', category: 'Overlays', href: '/components/dialog', preview: <OverlayTriggerDemo label="Dialog" render={(open, setOpen) => <Dialog opened={open} onClose={() => setOpen(false)}><p className="text-xs">Corner dialog</p></Dialog>} /> },
  { name: 'FloatingWindow', description: 'Draggable macOS inspector window.', category: 'Overlays', href: '/components/floating-window', preview: <OverlayTriggerDemo label="Window" render={(open, setOpen) => <FloatingWindow opened={open} title="Inspector" onClose={() => setOpen(false)} width={240}><p className="text-xs text-muted-foreground">Drag header</p></FloatingWindow>} /> },
  { name: 'LoadingOverlay', description: 'Frosted spinner scrim over containers.', category: 'Overlays', href: '/components/loading-overlay', preview: <div className="relative flex h-16 w-40 items-center justify-center overflow-hidden rounded-lg border border-border bg-card"><LoadingOverlay visible /></div> },
  { name: 'Overlay', description: 'Translucent blurred scrim layer.', category: 'Overlays', href: '/components/overlay', preview: <div className="relative flex h-16 w-40 items-center justify-center overflow-hidden rounded-lg bg-gradient-to-r from-blue-500/40 to-violet-500/40"><Overlay blur={4} opacity={0.35} /><span className="relative z-10 text-[11px] font-semibold">Scrim</span></div> },

  // Data Display (14)
  { name: 'QRCode', description: 'Pure-TS ISO/IEC 18004 SVG QR encoder.', category: 'Data Display', href: '/components/qr-code', preview: <QRCode value="https://kalki-ui.vercel.app" size={96} /> },
  { name: 'Stat', description: 'KPI card with delta trend pill.', category: 'Data Display', href: '/components/stat', preview: <Stat><Stat.Label>Revenue</Stat.Label><Stat.Value>$84k</Stat.Value><Stat.Delta trend="up">+18%</Stat.Delta></Stat> },
  { name: 'RollingNumber', description: 'Animated tabular number counter.', category: 'Data Display', href: '/components/rolling-number', preview: <RollingNumber value={48290} format={(v) => `$${Math.round(v).toLocaleString()}`} className="text-2xl font-bold" /> },
  { name: 'Timeline', description: 'Vertical milestone timeline.', category: 'Data Display', href: '/components/timeline', preview: <Timeline active={1}><Timeline.Item title="Design" /><Timeline.Item title="Build" /></Timeline> },
  { name: 'Persona', description: 'Avatar row with presence status dot.', category: 'Data Display', href: '/components/persona', preview: <Persona name="Ravi Teja" description="Engineer" initials="RT" status="online" size="sm" /> },
  { name: 'NumberFormatter', description: 'Locale-aware Intl number formatter.', category: 'Data Display', href: '/components/number-formatter', preview: <NumberFormatter value={129450.5} style="currency" currency="USD" className="font-mono text-base font-bold" /> },
  { name: 'Kbd', description: 'Raised macOS keycap chip.', category: 'Data Display', href: '/components/kbd', preview: <div className="flex gap-1 text-xs"><Kbd>⌘</Kbd><Kbd>K</Kbd></div> },
  { name: 'ColorSwatch', description: 'Color & alpha transparency swatch.', category: 'Data Display', href: '/components/color-swatch', preview: <div className="flex gap-2">{['#007aff', '#34c759', '#ff9500'].map((c) => <ColorSwatch key={c} color={c} size="md" />)}</div> },
  { name: 'Indicator', description: 'Corner badge or live pulse dot.', category: 'Data Display', href: '/components/indicator', preview: <Indicator label="9" color="danger"><div className="rounded-md border border-border bg-card px-3 py-1.5 text-xs">Inbox</div></Indicator> },
  { name: 'ThemeIcon', description: 'Consistent tinted icon tile.', category: 'Data Display', href: '/components/theme-icon', preview: <div className="flex gap-2"><ThemeIcon variant="soft" color="primary"><Sparkles size={16} /></ThemeIcon><ThemeIcon variant="solid" color="success"><Rocket size={16} /></ThemeIcon></div> },
  { name: 'Spoiler', description: 'Collapsible long-text container.', category: 'Data Display', href: '/components/spoiler', preview: <div className="w-48"><Spoiler maxHeight={34} showLabel="More" hideLabel="Less"><p className="text-[11px] text-muted-foreground">Kalki UI blends macOS Sequoia craft with accessible React primitives.</p></Spoiler></div> },
  { name: 'OverflowList', description: 'Collapses extra items into +N pill.', category: 'Data Display', href: '/components/overflow-list', preview: <OverflowList visibleCount={2} items={['UI', 'UX', 'QA', 'DX']} renderItem={(x) => <span className="rounded border border-border px-2 py-0.5 text-[11px]">{x}</span>} /> },
  { name: 'BackgroundImage', description: 'Image surface with readability scrim.', category: 'Data Display', href: '/components/background-image', preview: <BackgroundImage src={IMG_A} overlay={0.45} radius="md" className="flex h-20 w-44 items-center justify-center text-xs font-semibold text-white">Scrim Card</BackgroundImage> },
  { name: 'CompareSlider', description: 'Interactive before/after split slider.', category: 'Data Display', href: '/components/compare-slider', preview: <CompareSlider className="h-20 w-44 rounded-lg border border-border" first={<div className="flex h-full items-center pl-2 bg-slate-900 text-[10px] text-white">Dark</div>} second={<div className="flex h-full items-center justify-end pr-2 bg-white text-[10px] text-slate-900">Light</div>} /> },

  // Media (15)
  { name: 'ImageZoom', description: 'Hover lens & click-to-zoom viewer.', category: 'Media', href: '/components/image-zoom', preview: <div className="w-full max-w-[230px] overflow-hidden rounded-xl"><ImageZoom src={IMG_A} alt="Zoom" showControls={false} mode="lens" /></div> },
  { name: 'ImageCropper', description: 'Aspect-ratio image cropper.', category: 'Media', href: '/components/image-cropper', preview: <div className="w-full max-w-[230px] overflow-hidden rounded-xl border border-border bg-card shadow-sm"><div className="relative h-24 overflow-hidden"><img src={IMG_A} alt="Crop preview" className="h-full w-full object-cover opacity-80" /><div className="pointer-events-none absolute inset-4 rounded border-2 border-dashed border-white shadow-[0_0_0_9999px_rgba(0,0,0,0.35)]" /></div><div className="flex items-center justify-between px-3 py-1.5 text-[11px] text-muted-foreground"><span>1:1 · 4:3 · 16:9</span><span className="font-medium text-foreground">Interactive</span></div></div> },
  { name: 'ImageEditor', description: 'Client-side filters & adjustments.', category: 'Media', href: '/components/image-editor', preview: <div className="w-full max-w-[230px] overflow-hidden rounded-xl border border-border bg-card shadow-sm"><img src={IMG_B} alt="Editor preview" className="h-24 w-full object-cover" /><div className="flex items-center justify-between px-3 py-1.5 text-[11px] text-muted-foreground"><span>Filters · Rotate · Export</span><span className="font-medium text-foreground">Canvas</span></div></div> },
  { name: 'Video', description: 'Responsive native HTML5 video wrapper.', category: 'Media', href: '/components/video', preview: <div className="w-full max-w-[320px]"><Video src={SAMPLE_VIDEO} controls playsInline /></div> },
  { name: 'VideoPlayer', description: 'macOS glass player with speed & scrub.', category: 'Media', href: '/components/video-player', preview: <div className="w-full max-w-[320px]"><VideoPlayer src={SAMPLE_VIDEO} /></div> },
  { name: 'AudioPlayer', description: 'Sleek audio playback bar.', category: 'Media', href: '/components/audio-player', preview: <div className="w-full max-w-[340px]"><AudioPlayer src={SAMPLE_AUDIO} title="Clip" artist="CC0" /></div> },
  { name: 'MediaPlayer', description: 'Unified audio/video playlist player.', category: 'Media', href: '/components/media-player', preview: <div className="w-full max-w-[340px]"><MediaPlayer items={[{ id: '1', type: 'audio', src: SAMPLE_AUDIO, title: 'Track 1' }]} /></div> },
  { name: 'VideoThumbnail', description: 'Preview card with duration badge.', category: 'Media', href: '/components/video-thumbnail', preview: <div className="w-full max-w-[280px]"><VideoThumbnail poster={IMG_B} title="Demo" duration={125} /></div> },
  { name: 'FilePreview', description: 'MIME/extension-aware file card.', category: 'Media', href: '/components/file-preview', preview: <div className="w-44"><FilePreview src="/app.zip" name="app.zip" sizeLabel="4.2 MB" /></div> },
  { name: 'PDFViewer', description: 'Native scrollable PDF iframe viewer.', category: 'Media', href: '/components/pdf-viewer', preview: <div className="rounded-lg border border-border bg-card px-4 py-3 text-center text-xs"><p className="font-semibold">PDFViewer</p><p className="text-[11px] text-muted-foreground">Toolbar + iframe fallback</p></div> },
  { name: 'Lightbox', description: 'Fullscreen native <dialog> viewer.', category: 'Media', href: '/components/lightbox', preview: <OverlayTriggerDemo label="Lightbox" render={(open, setOpen) => <Lightbox opened={open} onClose={() => setOpen(false)} items={[{ src: IMG_A, alt: 'Valley' }]} />} /> },
  { name: 'UploadPreview', description: 'Drag-drop zone with thumbnails.', category: 'Media', href: '/components/upload-preview', preview: <div className="w-full max-w-[300px]"><UploadPreview hint="Drop files" /></div> },
  { name: 'Waveform', description: 'Interactive SVG audio waveform.', category: 'Media', href: '/components/waveform', preview: <div className="w-full max-w-[300px]"><Waveform progress={0.45} height={44} /></div> },
  { name: 'CameraCapture', description: 'Live getUserMedia snapshot capture.', category: 'Media', href: '/components/camera-capture', preview: <div className="w-full max-w-[300px]"><CameraCapture /></div> },
  { name: 'ScreenCapture', description: 'Screen recorder with MediaRecorder.', category: 'Media', href: '/components/screen-capture', preview: <div className="w-full max-w-[300px]"><ScreenCapture /></div> },

  // Miscellaneous (4)
  { name: 'Collapse', description: 'CSS grid-rows disclosure container.', category: 'Miscellaneous', href: '/components/collapse', preview: <CollapseShowcase /> },
  { name: 'Divider', description: 'Hairline separator with labels.', category: 'Miscellaneous', href: '/components/divider', preview: <div className="w-44"><Divider variant="dashed" label="OR" /></div> },
  { name: 'Marquee', description: 'Continuous ticker with Pause/Play.', category: 'Miscellaneous', href: '/components/marquee', preview: <div className="w-full max-w-[230px]"><Marquee duration={14}><Tile>A</Tile><Tile>B</Tile><Tile>C</Tile></Marquee></div> },
  { name: 'Toolbar', description: 'Grouped editor action bar.', category: 'Miscellaneous', href: '/components/toolbar', preview: <Toolbar><Toolbar.Group><span className="p-1"><Bold size={13} /></span><span className="p-1"><Italic size={13} /></span><span className="p-1"><Underline size={13} /></span></Toolbar.Group></Toolbar> },
];
