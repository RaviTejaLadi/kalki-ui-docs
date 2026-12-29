import React, { useState } from 'react';
import { Rocket, Sparkles } from 'lucide-react';
import {
  BackgroundImage,
  ColorSwatch,
  CompareSlider,
  Indicator,
  Kbd,
  NumberFormatter,
  OverflowList,
  Persona,
  QRCode,
  RollingNumber,
  Spoiler,
  Stat,
  ThemeIcon,
  Timeline,
} from 'kalki-ui';
import PlaygroundShell, { CheckboxGrid, OptionGroup } from '@/components/playground/PlaygroundShell';
import type { DedicatedSpec } from '../DedicatedDocPage';

const QRCodePlayground: React.FC = () => {
  const [size, setSize] = useState<'120' | '160' | '200'>('160');
  const [val, setVal] = useState<'https://kalki-ui.vercel.app' | 'https://github.com/RaviTejaLadi/kalki-ui'>('https://kalki-ui.vercel.app');
  const code = `<QRCode value="${val}" size={${size}} />`;
  return (
    <PlaygroundShell
      preview={<QRCode value={val} size={Number(size)} />}
      controls={
        <>
          <OptionGroup label="Size" options={['120', '160', '200'] as const} value={size} onChange={setSize} />
          <OptionGroup label="Value" options={['https://kalki-ui.vercel.app', 'https://github.com/RaviTejaLadi/kalki-ui'] as const} value={val} onChange={setVal} />
        </>
      }
      code={code}
    />
  );
};

const StatPlayground: React.FC = () => {
  const [trend, setTrend] = useState<'up' | 'down' | 'neutral'>('up');
  const delta = trend === 'up' ? '+18.4%' : trend === 'down' ? '-4.2%' : '0.0%';
  const code = `<Stat>\n  <Stat.Label>Monthly Revenue</Stat.Label>\n  <Stat.Value>$84,290</Stat.Value>\n  <Stat.Delta trend="${trend}">${delta}</Stat.Delta>\n  <Stat.HelpText>vs last month</Stat.HelpText>\n</Stat>`;
  return (
    <PlaygroundShell
      preview={
        <div className="w-full max-w-xs">
          <Stat>
            <Stat.Label>Monthly Revenue</Stat.Label>
            <Stat.Value>$84,290</Stat.Value>
            <div className="flex items-center gap-2">
              <Stat.Delta trend={trend}>{delta}</Stat.Delta>
              <Stat.HelpText>vs last month</Stat.HelpText>
            </div>
          </Stat>
        </div>
      }
      controls={<OptionGroup label="Trend" options={['up', 'down', 'neutral'] as const} value={trend} onChange={setTrend} />}
      code={code}
    />
  );
};

const RollingNumberPlayground: React.FC = () => {
  const [val, setVal] = useState<'1240' | '48290' | '128540'>('48290');
  const code = `<RollingNumber value={${val}} format={(v) => \`$\${Math.round(v).toLocaleString()}\`} />`;
  return (
    <PlaygroundShell
      preview={<RollingNumber value={Number(val)} format={(v) => `$${Math.round(v).toLocaleString()}`} className="text-3xl font-bold text-foreground" />}
      controls={<OptionGroup label="Value" options={['1240', '48290', '128540'] as const} value={val} onChange={setVal} />}
      code={code}
    />
  );
};

const TimelinePlayground: React.FC = () => {
  const [active, setActive] = useState<'0' | '1' | '2'>('1');
  const code = `<Timeline active={${active}}>\n  <Timeline.Item title="Design tokens">macOS palettes</Timeline.Item>\n  <Timeline.Item title="Component build">149 entries</Timeline.Item>\n  <Timeline.Item title="Docs release">Live playgrounds</Timeline.Item>\n</Timeline>`;
  return (
    <PlaygroundShell
      preview={
        <div className="w-full max-w-xs">
          <Timeline active={Number(active)}>
            <Timeline.Item title="Design tokens">macOS light &amp; dark palettes</Timeline.Item>
            <Timeline.Item title="Component build">149 tree-shakeable entries</Timeline.Item>
            <Timeline.Item title="Docs release">Dedicated interactive pages</Timeline.Item>
          </Timeline>
        </div>
      }
      controls={<OptionGroup label="Active Step" options={['0', '1', '2'] as const} value={active} onChange={setActive} />}
      code={code}
    />
  );
};

const PersonaPlayground: React.FC = () => {
  const [status, setStatus] = useState<'online' | 'busy' | 'away' | 'offline'>('online');
  const [size, setSize] = useState<'sm' | 'md' | 'lg'>('md');
  const code = `<Persona name="Ravi Teja" description="Staff Engineer" initials="RT" status="${status}" size="${size}" />`;
  return (
    <PlaygroundShell
      preview={<Persona name="Ravi Teja" description="Staff Engineer" initials="RT" status={status} size={size} />}
      controls={
        <>
          <OptionGroup label="Status" options={['online', 'busy', 'away', 'offline'] as const} value={status} onChange={setStatus} />
          <OptionGroup label="Size" options={['sm', 'md', 'lg'] as const} value={size} onChange={setSize} />
        </>
      }
      code={code}
    />
  );
};

const NumberFormatterPlayground: React.FC = () => {
  const [fmt, setFmt] = useState<'currency' | 'percent' | 'decimal'>('currency');
  const value = fmt === 'percent' ? 0.842 : 129450.75;
  const code = `<NumberFormatter value={${value}} style="${fmt}"${fmt === 'currency' ? ' currency="USD"' : ''} />`;
  return (
    <PlaygroundShell
      preview={<NumberFormatter value={value} style={fmt} currency={fmt === 'currency' ? 'USD' : undefined} className="font-mono text-2xl font-bold text-foreground" />}
      controls={<OptionGroup label="Style" options={['currency', 'percent', 'decimal'] as const} value={fmt} onChange={setFmt} />}
      code={code}
    />
  );
};

const KbdPlayground: React.FC = () => {
  const [size, setSize] = useState<'xs' | 'sm' | 'md' | 'lg'>('md');
  const code = `<div className="flex gap-1">\n  <Kbd size="${size}">⌘</Kbd>\n  <Kbd size="${size}">K</Kbd>\n</div>`;
  return (
    <PlaygroundShell
      preview={<div className="flex items-center gap-1.5"><Kbd size={size}>⌘</Kbd><span className="text-muted-foreground">+</span><Kbd size={size}>K</Kbd></div>}
      controls={<OptionGroup label="Size" options={['xs', 'sm', 'md', 'lg'] as const} value={size} onChange={setSize} />}
      code={code}
    />
  );
};

const ColorSwatchPlayground: React.FC = () => {
  const [color, setColor] = useState<'#007aff' | '#34c759' | '#ff9500' | 'rgba(0,122,255,0.45)'>('#007aff');
  const [size, setSize] = useState<'sm' | 'md' | 'lg'>('lg');
  const code = `<ColorSwatch color="${color}" size="${size}" />`;
  return (
    <PlaygroundShell
      preview={<ColorSwatch color={color} size={size} />}
      controls={
        <>
          <OptionGroup label="Color" options={['#007aff', '#34c759', '#ff9500', 'rgba(0,122,255,0.45)'] as const} value={color} onChange={setColor} />
          <OptionGroup label="Size" options={['sm', 'md', 'lg'] as const} value={size} onChange={setSize} />
        </>
      }
      code={code}
    />
  );
};

const IndicatorPlayground: React.FC = () => {
  const [color, setColor] = useState<'primary' | 'success' | 'danger' | 'warning'>('danger');
  const [processing, setProcessing] = useState(true);
  const code = `<Indicator color="${color}" label="9"${processing ? ' processing' : ''}>\n  <div>Inbox</div>\n</Indicator>`;
  return (
    <PlaygroundShell
      preview={
        <Indicator color={color} label="9" processing={processing}>
          <div className="rounded-lg border border-border bg-card px-5 py-2.5 text-xs font-medium">Inbox</div>
        </Indicator>
      }
      controls={
        <>
          <OptionGroup label="Color" options={['primary', 'success', 'danger', 'warning'] as const} value={color} onChange={setColor} />
          <CheckboxGrid options={[{ label: 'Processing Pulse', checked: processing, onChange: setProcessing }]} />
        </>
      }
      code={code}
    />
  );
};

const ThemeIconPlayground: React.FC = () => {
  const [variant, setVariant] = useState<'soft' | 'solid' | 'outline'>('soft');
  const [color, setColor] = useState<'primary' | 'success' | 'warning' | 'danger'>('primary');
  const [size, setSize] = useState<'sm' | 'md' | 'lg'>('lg');
  const code = `<ThemeIcon variant="${variant}" color="${color}" size="${size}">\n  <Sparkles size={18} />\n</ThemeIcon>`;
  return (
    <PlaygroundShell
      preview={<ThemeIcon variant={variant} color={color} size={size}><Sparkles size={18} /></ThemeIcon>}
      controls={
        <>
          <OptionGroup label="Variant" options={['soft', 'solid', 'outline'] as const} value={variant} onChange={setVariant} />
          <OptionGroup label="Color" options={['primary', 'success', 'warning', 'danger'] as const} value={color} onChange={setColor} />
          <OptionGroup label="Size" options={['sm', 'md', 'lg'] as const} value={size} onChange={setSize} />
        </>
      }
      code={code}
    />
  );
};

const SpoilerPlayground: React.FC = () => {
  const code = `<Spoiler maxHeight={48} showLabel="Read more" hideLabel="Show less">\n  {/* long text */}\n</Spoiler>`;
  return (
    <PlaygroundShell
      preview={
        <div className="w-full max-w-md">
          <Spoiler maxHeight={48} showLabel="Read more" hideLabel="Show less">
            <p className="text-xs leading-relaxed text-muted-foreground">
              Kalki UI pairs macOS Sequoia visual craft with strict web accessibility standards, native HTML semantics, scoped styles under .kalki-ui, and zero runtime bloat across React 16.8 through 19. Every control ships tree-shakeable entrypoints and TypeScript definitions.
            </p>
          </Spoiler>
        </div>
      }
      controls={<p className="text-xs text-muted-foreground">Click Read more to expand or collapse long text.</p>}
      code={code}
    />
  );
};

const OverflowListPlayground: React.FC = () => {
  const [count, setCount] = useState<'2' | '3' | '4'>('3');
  const code = `<OverflowList visibleCount={${count}} items={items} renderItem={(item) => <span>{item}</span>} />`;
  return (
    <PlaygroundShell
      previewClassName="overflow-visible"
      preview={
        <div className="flex w-full max-w-md justify-center py-4">
          <OverflowList
            visibleCount={Number(count)}
            className="w-auto"
            items={['Design', 'Engineering', 'Product', 'QA', 'Docs', 'Release']}
            renderItem={(item) => <span className="rounded-full border border-border bg-card px-2.5 py-0.5 text-xs font-medium">{item}</span>}
          />
        </div>
      }
      controls={<OptionGroup label="Visible Count" options={['2', '3', '4'] as const} value={count} onChange={setCount} />}
      code={code}
    />
  );
};

const BackgroundImagePlayground: React.FC = () => {
  const [radius, setRadius] = useState<'none' | 'sm' | 'md' | 'lg' | 'xl'>('lg');
  const code = `<BackgroundImage src="/cover.jpg" overlay={0.45} radius="${radius}">\n  <p>Readable foreground text</p>\n</BackgroundImage>`;
  return (
    <PlaygroundShell
      preview={
        <BackgroundImage
          src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80"
          overlay={0.45}
          radius={radius}
          className="flex h-36 w-full max-w-md items-center justify-center p-4"
        >
          <p className="text-sm font-semibold text-white">Readable text over gradient scrim</p>
        </BackgroundImage>
      }
      controls={<OptionGroup label="Radius" options={['none', 'sm', 'md', 'lg', 'xl'] as const} value={radius} onChange={setRadius} />}
      code={code}
    />
  );
};

const CompareSliderPlayground: React.FC = () => {
  const code = `<CompareSlider\n  first={<div>Dark Surface</div>}\n  second={<div>Light Surface</div>}\n/>`;
  return (
    <PlaygroundShell
      preview={
        <CompareSlider
          className="h-32 w-full max-w-md rounded-xl border border-border"
          first={<div className="flex h-full items-center justify-start bg-slate-900 pl-4 text-xs font-semibold text-white">Dark Surface</div>}
          second={<div className="flex h-full items-center justify-end bg-white pr-4 text-xs font-semibold text-slate-900">Light Surface</div>}
        />
      }
      controls={<p className="text-xs text-muted-foreground">Drag the divider or focus it and press ArrowLeft / ArrowRight.</p>}
      code={code}
    />
  );
};

export const dataDisplaySpecs: Record<string, DedicatedSpec> = {
  'qr-code': {
    name: 'QRCode',
    title: 'QRCode',
    entry: 'qr-code',
    description: 'Pure TypeScript ISO/IEC 18004 SVG QR code encoder with zero external dependencies.',
    playground: <QRCodePlayground />,
    docs: [
      { level: 'basic', title: 'Scannable Website QR', desc: 'Renders crisp vector paths that scale infinitely.', snippet: <QRCode value="https://kalki-ui.vercel.app" size={132} />, code: `import { QRCode } from 'kalki-ui/qr-code';\n\n<QRCode value="https://kalki-ui.vercel.app" size={132} />` },
      { level: 'medium', title: 'Event Check-In Ticket Card', desc: 'Pair QRCode alongside pass holder details and gate metadata.', snippet: <div className="flex w-full max-w-sm items-center gap-4 rounded-xl border border-border bg-card p-4"><QRCode value="TICKET:KALKI-2026-042" size={88} /><div className="text-xs"><p className="font-semibold">Design Conf 2026</p><p className="text-muted-foreground">Gate B · Seat 14A</p></div></div>, code: `<div className="flex items-center gap-4 rounded-xl border bg-card p-4">\n  <QRCode value={ticketCode} size={88} />\n  <div><p className="font-semibold">Design Conf 2026</p></div>\n</div>` },
      { level: 'advanced', title: '2FA Authenticator Setup Panel', desc: 'Render an `otpauth://` URI for instant enrollment in TOTP apps.', snippet: <div className="flex flex-col items-center gap-2 rounded-xl border border-border bg-card p-4 text-center"><QRCode value="otpauth://totp/KalkiUI:dev@acme.dev?secret=JBSWY3DPEHPK3PXP&issuer=KalkiUI" size={120} /><p className="text-[11px] text-muted-foreground">Scan with 1Password or Apple Passwords</p></div>, code: `<QRCode value={\`otpauth://totp/App:\${email}?secret=\${secret}\`} size={140} />` },
    ],
  },
  stat: {
    name: 'Stat',
    title: 'Stat',
    entry: 'stat',
    description: 'Structured KPI metric card with tabular numerals and directional delta chips.',
    playground: <StatPlayground />,
    docs: [
      { level: 'basic', title: 'Single KPI Card', desc: 'Display a primary figure paired with directional trend pill.', snippet: <div className="w-full max-w-xs"><Stat><Stat.Label>Revenue</Stat.Label><Stat.Value>$84,290</Stat.Value><Stat.Delta trend="up">+18%</Stat.Delta></Stat></div>, code: `import { Stat } from 'kalki-ui/stat';\n\n<Stat>\n  <Stat.Label>Revenue</Stat.Label>\n  <Stat.Value>$84,290</Stat.Value>\n  <Stat.Delta trend="up">+18%</Stat.Delta>\n</Stat>` },
      { level: 'medium', title: 'Two-Column Executive KPI Row', desc: 'Compare growth and churn metrics side by side.', snippet: <div className="grid w-full max-w-md grid-cols-2 gap-3"><Stat><Stat.Label>Users</Stat.Label><Stat.Value>14.2k</Stat.Value><Stat.Delta trend="up">+8%</Stat.Delta></Stat><Stat><Stat.Label>Churn</Stat.Label><Stat.Value>1.2%</Stat.Value><Stat.Delta trend="down">-0.3%</Stat.Delta></Stat></div>, code: `<div className="grid grid-cols-2 gap-3"><Stat>...</Stat><Stat>...</Stat></div>` },
      { level: 'advanced', title: 'SaaS Telemetry Row with Help Text', desc: 'Combine label, value, delta, and comparison period caption uniformly.', snippet: <div className="grid w-full max-w-lg grid-cols-1 gap-3 sm:grid-cols-3"><Stat><Stat.Label>ARR</Stat.Label><Stat.Value>$1.01M</Stat.Value><Stat.Delta trend="up">+24%</Stat.Delta><Stat.HelpText>vs last year</Stat.HelpText></Stat><Stat><Stat.Label>Latency</Stat.Label><Stat.Value>38ms</Stat.Value><Stat.Delta trend="up">-12%</Stat.Delta><Stat.HelpText>p95 edge</Stat.HelpText></Stat><Stat><Stat.Label>NPS</Stat.Label><Stat.Value>74</Stat.Value><Stat.Delta trend="neutral">0%</Stat.Delta><Stat.HelpText>rolling 30d</Stat.HelpText></Stat></div>, code: `<Stat>\n  <Stat.Label>ARR</Stat.Label>\n  <Stat.Value>$1.01M</Stat.Value>\n  <Stat.Delta trend="up">+24%</Stat.Delta>\n  <Stat.HelpText>vs last year</Stat.HelpText>\n</Stat>` },
    ],
  },
  'rolling-number': {
    name: 'RollingNumber',
    title: 'RollingNumber',
    entry: 'rolling-number',
    description: 'Smoothly animated tabular counter honoring prefers-reduced-motion.',
    playground: <RollingNumberPlayground />,
    docs: [
      { level: 'basic', title: 'Formatted Percentage Counter', desc: 'Use `format` for clean decimal and suffix rendering.', snippet: <RollingNumber value={98.4} decimals={1} format={(v) => `${v.toFixed(1)}%`} className="text-2xl font-bold" />, code: `import { RollingNumber } from 'kalki-ui/rolling-number';\n\n<RollingNumber value={98.4} decimals={1} format={(v) => \`\${v.toFixed(1)}%\`} />` },
      { level: 'medium', title: 'Live Revenue Counter', desc: 'Animate currency totals cleanly with tabular numerals to avoid jitter.', snippet: <RollingNumber value={48290} format={(v) => `$${Math.round(v).toLocaleString()}`} className="text-3xl font-bold tracking-tight" />, code: `<RollingNumber value={revenue} format={(v) => \`$\${Math.round(v).toLocaleString()}\`} />` },
      { level: 'advanced', title: 'Metrics Strip with Rolling Totals', desc: 'Pair RollingNumber counters inside compact stat tiles for real-time telemetry.', snippet: <div className="grid w-full max-w-md grid-cols-2 gap-3"><div className="rounded-xl border border-border bg-card p-3"><p className="text-[11px] text-muted-foreground">Active Sessions</p><RollingNumber value={1428} className="mt-1 text-xl font-bold" /></div><div className="rounded-xl border border-border bg-card p-3"><p className="text-[11px] text-muted-foreground">Success Rate</p><RollingNumber value={99.94} decimals={2} format={(v) => `${v.toFixed(2)}%`} className="mt-1 text-xl font-bold" /></div></div>, code: `<RollingNumber value={sessions} />\n<RollingNumber value={successRate} decimals={2} format={(v) => \`\${v.toFixed(2)}%\`} />` },
    ],
  },
  timeline: {
    name: 'Timeline',
    title: 'Timeline',
    entry: 'timeline',
    description: 'Vertical milestone timeline highlighting completed, active, and pending steps.',
    playground: <TimelinePlayground />,
    docs: [
      { level: 'basic', title: 'Order Progress Steps', desc: 'Highlight active fulfillment milestones vertically.', snippet: <Timeline active={1}><Timeline.Item title="Queued" /><Timeline.Item title="Building" /><Timeline.Item title="Deployed" /></Timeline>, code: `import { Timeline } from 'kalki-ui/timeline';\n\n<Timeline active={1}>\n  <Timeline.Item title="Queued" />\n  <Timeline.Item title="Building" />\n  <Timeline.Item title="Deployed" />\n</Timeline>` },
      { level: 'medium', title: 'Release History Log', desc: 'Include descriptive summaries inside each milestone item.', snippet: <Timeline active={2}><Timeline.Item title="v3.1.0">Added dark mode token scales</Timeline.Item><Timeline.Item title="v3.2.0">Shipped 90 extended primitives</Timeline.Item><Timeline.Item title="v3.3.0">Added 200 blocks &amp; ecosystem docs</Timeline.Item></Timeline>, code: `<Timeline active={2}>\n  <Timeline.Item title="v3.3.0">Added 200 blocks & ecosystem docs</Timeline.Item>\n</Timeline>` },
      { level: 'advanced', title: 'Incident Response Audit Card', desc: 'Embed Timeline cleanly inside postmortem or deployment inspection drawers.', snippet: <div className="w-full max-w-sm rounded-xl border border-border bg-card p-4"><p className="mb-3 text-xs font-semibold">Deploy #482 Timeline</p><Timeline active={1}><Timeline.Item title="Commit pushed">21:10 UTC · main</Timeline.Item><Timeline.Item title="Running build">21:11 UTC · edge-us-east</Timeline.Item><Timeline.Item title="Health check">Pending</Timeline.Item></Timeline></div>, code: `<Timeline active={stageIndex}>{events.map((e) => <Timeline.Item key={e.id} title={e.title}>{e.meta}</Timeline.Item>)}</Timeline>` },
    ],
  },
  persona: {
    name: 'Persona',
    title: 'Persona',
    entry: 'persona',
    description: 'Compact user identity row combining avatar, presence dot, name, and description.',
    playground: <PersonaPlayground />,
    docs: [
      { level: 'basic', title: 'Online Author Identity', desc: 'Display initials and live presence dot neatly.', snippet: <Persona name="Maya Lin" description="Design Lead" initials="ML" status="online" />, code: `import { Persona } from 'kalki-ui/persona';\n\n<Persona name="Maya Lin" description="Design Lead" initials="ML" status="online" />` },
      { level: 'medium', title: 'Team Availability Roster', desc: 'Mix online, busy, away, and offline states cleanly.', snippet: <div className="space-y-2"><Persona name="Maya Lin" description="Design Lead" initials="ML" status="online" /><Persona name="Alex Kim" description="QA Engineer" initials="AK" status="busy" /><Persona name="Sam Rao" description="Backend" initials="SR" status="away" /></div>, code: `<Persona status="online" ... />\n<Persona status="busy" ... />\n<Persona status="away" ... />` },
      { level: 'advanced', title: 'Workspace Member Directory Row', desc: 'Pair Persona with role badges and compact trailing action buttons.', snippet: <div className="flex w-full max-w-sm items-center justify-between rounded-xl border border-border bg-card px-3.5 py-2.5"><Persona name="Ravi Teja" description="Maintainer · Mumbai" initials="RT" status="online" size="sm" /><span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">Owner</span></div>, code: `<div className="flex items-center justify-between rounded-xl border p-3">\n  <Persona name={member.name} description={member.role} status={member.status} size="sm" />\n  <Badge>{member.permission}</Badge>\n</div>` },
    ],
  },
  'number-formatter': {
    name: 'NumberFormatter',
    title: 'NumberFormatter',
    entry: 'number-formatter',
    description: 'Locale-aware Intl.NumberFormat wrapper for currency, percent, and compact numbers.',
    playground: <NumberFormatterPlayground />,
    docs: [
      { level: 'basic', title: 'Currency & Percent', desc: 'Format raw numeric values using browser Intl APIs.', snippet: <div className="flex gap-4 font-mono text-sm"><NumberFormatter value={1450000} notation="compact" /><NumberFormatter value={0.625} style="percent" /></div>, code: `import { NumberFormatter } from 'kalki-ui/number-formatter';\n\n<NumberFormatter value={1450000} notation="compact" />\n<NumberFormatter value={0.625} style="percent" />` },
      { level: 'medium', title: 'Multi-Currency Price Row', desc: 'Render internationalized checkout prices without external libs.', snippet: <div className="flex flex-wrap gap-4 font-mono text-sm font-semibold"><NumberFormatter value={49.99} style="currency" currency="USD" /><NumberFormatter value={45.5} style="currency" currency="EUR" /><NumberFormatter value={4199} style="currency" currency="INR" /></div>, code: `<NumberFormatter value={49.99} style="currency" currency="USD" />\n<NumberFormatter value={45.5} style="currency" currency="EUR" />` },
      { level: 'advanced', title: 'Compact KPI Summary Table', desc: 'Align tabular values inside financial summary cards.', snippet: <div className="w-full max-w-xs space-y-1.5 rounded-xl border border-border bg-card p-4 text-xs"><div className="flex justify-between"><span className="text-muted-foreground">Gross Volume</span><NumberFormatter value={2849200} notation="compact" style="currency" currency="USD" className="font-mono font-semibold" /></div><div className="flex justify-between"><span className="text-muted-foreground">Conversion</span><NumberFormatter value={0.0482} style="percent" className="font-mono font-semibold" /></div></div>, code: `<NumberFormatter value={grossVolume} notation="compact" style="currency" currency="USD" />` },
    ],
  },
  kbd: {
    name: 'Kbd',
    title: 'Kbd',
    entry: 'kbd',
    description: 'Raised macOS keycap chips for documenting keyboard shortcuts.',
    playground: <KbdPlayground />,
    docs: [
      { level: 'basic', title: 'Shortcut Combination', desc: 'Pair modifiers cleanly inline.', snippet: <div className="flex items-center gap-1 text-xs"><Kbd>⌘</Kbd>+<Kbd>⇧</Kbd>+<Kbd>P</Kbd></div>, code: `import { Kbd } from 'kalki-ui/kbd';\n\n<div className="flex items-center gap-1"><Kbd>⌘</Kbd>+<Kbd>K</Kbd></div>` },
      { level: 'medium', title: 'Search Trigger Hint', desc: 'Embed keycaps inside spotlight search buttons.', snippet: <div className="inline-flex items-center gap-4 rounded-lg border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground"><span>Quick search…</span><span className="flex gap-1"><Kbd size="xs">⌘</Kbd><Kbd size="xs">K</Kbd></span></div>, code: `<button className="flex items-center gap-4 rounded-lg border px-3 py-1.5">\n  <span>Quick search…</span>\n  <span className="flex gap-1"><Kbd size="xs">⌘</Kbd><Kbd size="xs">K</Kbd></span>\n</button>` },
      { level: 'advanced', title: 'Keyboard Cheat Sheet Panel', desc: 'List grouped shortcuts neatly with aligned keycap badges.', snippet: <div className="w-full max-w-xs space-y-2 rounded-xl border border-border bg-card p-3.5 text-xs"><div className="flex items-center justify-between"><span>Save file</span><span className="flex gap-1"><Kbd size="xs">⌘</Kbd><Kbd size="xs">S</Kbd></span></div><div className="flex items-center justify-between"><span>Toggle sidebar</span><span className="flex gap-1"><Kbd size="xs">⌘</Kbd><Kbd size="xs">B</Kbd></span></div><div className="flex items-center justify-between"><span>Close modal</span><Kbd size="xs">Esc</Kbd></div></div>, code: `{shortcuts.map((s) => (\n  <div key={s.id} className="flex justify-between">\n    <span>{s.label}</span>\n    <span className="flex gap-1">{s.keys.map((k) => <Kbd key={k} size="xs">{k}</Kbd>)}</span>\n  </div>\n))}` },
    ],
  },
  'color-swatch': {
    name: 'ColorSwatch',
    title: 'ColorSwatch',
    entry: 'color-swatch',
    description: 'Circular or rounded swatch supporting alpha checkerboard transparency.',
    playground: <ColorSwatchPlayground />,
    docs: [
      { level: 'basic', title: 'Palette Row', desc: 'Preview theme swatches and brand accents.', snippet: <div className="flex gap-2">{['#007aff', '#34c759', '#ff9500', '#ff3b30'].map((c) => <ColorSwatch key={c} color={c} size="lg" />)}</div>, code: `import { ColorSwatch } from 'kalki-ui/color-swatch';\n\n<ColorSwatch color="#007aff" size="lg" />` },
      { level: 'medium', title: 'Alpha Transparency Swatches', desc: 'Checkerboard backdrop shows semi-transparent CSS colors clearly.', snippet: <div className="flex gap-2">{['rgba(0,122,255,0.2)', 'rgba(0,122,255,0.5)', 'rgba(0,122,255,0.85)', '#007aff'].map((c) => <ColorSwatch key={c} color={c} size="lg" />)}</div>, code: `<ColorSwatch color="rgba(0,122,255,0.5)" size="lg" />` },
      { level: 'advanced', title: 'Design Token Reference List', desc: 'Label semantic tokens alongside crisp swatch tiles and hex readouts.', snippet: <div className="w-full max-w-xs space-y-2 rounded-xl border border-border bg-card p-3 text-xs">{[['Primary', '#007aff'], ['Success', '#34c759'], ['Warning', '#ff9500']].map(([label, hex]) => <div key={label} className="flex items-center justify-between"><div className="flex items-center gap-2"><ColorSwatch color={hex} size="sm" /><span>{label}</span></div><span className="font-mono text-muted-foreground">{hex}</span></div>)}</div>, code: `{tokens.map((t) => (\n  <div key={t.name} className="flex items-center justify-between">\n    <ColorSwatch color={t.hex} size="sm" />\n    <span className="font-mono">{t.hex}</span>\n  </div>\n))}` },
    ],
  },
  indicator: {
    name: 'Indicator',
    title: 'Indicator',
    entry: 'indicator',
    description: 'Corner status badge or animated pulse dot anchored to any child element.',
    playground: <IndicatorPlayground />,
    docs: [
      { level: 'basic', title: 'Live Presence Dot', desc: 'Show active online status pulsing smoothly.', snippet: <Indicator color="success" processing><div className="rounded border border-border bg-card px-4 py-2 text-xs">Server</div></Indicator>, code: `import { Indicator } from 'kalki-ui/indicator';\n\n<Indicator color="success" processing><div>Server</div></Indicator>` },
      { level: 'medium', title: 'Numeric Unread Badge', desc: 'Display notification counts over buttons or tabs.', snippet: <Indicator color="danger" label="12"><div className="rounded-lg border border-border bg-card px-4 py-2 text-xs font-medium">Inbox</div></Indicator>, code: `<Indicator color="danger" label="12"><button>Inbox</button></Indicator>` },
      { level: 'advanced', title: 'Service Health Dashboard Tile', desc: 'Combine Indicator pulses cleanly inside operational status cards.', snippet: <div className="flex flex-wrap gap-4">{[['Edge API', 'success'], ['Queue Worker', 'warning'], ['EU Node', 'danger']].map(([name, color]) => <Indicator key={name} color={color as 'success' | 'warning' | 'danger'} processing><div className="rounded-xl border border-border bg-card px-4 py-2.5 text-xs font-medium">{name}</div></Indicator>)}</div>, code: `{services.map((s) => <Indicator key={s.id} color={s.health} processing><ServiceTile {...s} /></Indicator>)}` },
    ],
  },
  'theme-icon': {
    name: 'ThemeIcon',
    title: 'ThemeIcon',
    entry: 'theme-icon',
    description: 'Rounded icon tile with soft, solid, and outline semantic color palettes.',
    playground: <ThemeIconPlayground />,
    docs: [
      { level: 'basic', title: 'Soft & Solid Feature Tiles', desc: 'Anchor card headings consistently.', snippet: <div className="flex gap-3"><ThemeIcon variant="soft" color="primary" size="lg"><Sparkles size={18} /></ThemeIcon><ThemeIcon variant="solid" color="success" size="lg"><Rocket size={18} /></ThemeIcon></div>, code: `import { ThemeIcon } from 'kalki-ui/theme-icon';\n\n<ThemeIcon variant="soft" color="primary" size="lg"><Sparkles size={18} /></ThemeIcon>` },
      { level: 'medium', title: 'Settings Category Row', desc: 'Align tinted icons cleanly beside descriptions.', snippet: <div className="flex w-full max-w-xs items-center gap-3 rounded-xl border border-border bg-card p-3"><ThemeIcon variant="soft" color="primary" size="md"><Sparkles size={16} /></ThemeIcon><div><p className="text-xs font-semibold">Appearance</p><p className="text-[11px] text-muted-foreground">Light, dark, and system themes</p></div></div>, code: `<div className="flex items-center gap-3">\n  <ThemeIcon variant="soft" color="primary"><Sparkles size={16} /></ThemeIcon>\n  <div><p className="font-semibold">Appearance</p></div>\n</div>` },
      { level: 'advanced', title: 'Feature Bento Header Grid', desc: 'Differentiate capability cards effortlessly with semantic outline and solid tiles.', snippet: <div className="grid w-full max-w-md grid-cols-2 gap-3">{[['Fast Build', 'primary', 'solid'], ['Zero Config', 'success', 'outline']].map(([title, color, variant]) => <div key={title} className="rounded-xl border border-border bg-card p-3"><ThemeIcon variant={variant as 'solid' | 'outline'} color={color as 'primary' | 'success'} size="sm"><Rocket size={14} /></ThemeIcon><p className="mt-2 text-xs font-semibold">{title}</p></div>)}</div>, code: `<ThemeIcon variant="solid" color="primary" size="sm"><Rocket size={14} /></ThemeIcon>` },
    ],
  },
  spoiler: {
    name: 'Spoiler',
    title: 'Spoiler',
    entry: 'spoiler',
    description: 'Collapsible long-text container toggled via Show more / Show less with transparent mask fade.',
    playground: <SpoilerPlayground />,
    docs: [
      { level: 'basic', title: 'Release Notes Clamp', desc: 'Keep dense metadata summaries compact until expanded.', snippet: <div className="w-full max-w-sm"><Spoiler maxHeight={36} showLabel="Expand notes" hideLabel="Collapse"><p className="text-xs leading-relaxed text-muted-foreground">Includes macOS Sequoia focus rings, compound dot-notation APIs across layout and data components, and complete interactive showcase coverage.</p></Spoiler></div>, code: `import { Spoiler } from 'kalki-ui/spoiler';\n\n<Spoiler maxHeight={36} showLabel="Expand notes" hideLabel="Collapse">\n  {longNotes}\n</Spoiler>` },
      { level: 'medium', title: 'Product Description Preview', desc: 'Fade cleanly over any surface using transparent CSS masking.', snippet: <div className="w-full max-w-sm rounded-xl border border-border bg-card p-4"><Spoiler maxHeight={44} showLabel="Read full specs" hideLabel="Hide specs"><p className="text-xs leading-relaxed text-muted-foreground">Machined aluminum chassis, 16-hour battery life, calibrated P3 display, Spatial Audio speakers, and unified memory architecture engineered for creative teams.</p></Spoiler></div>, code: `<Spoiler maxHeight={44} showLabel="Read full specs" hideLabel="Hide specs">{description}</Spoiler>` },
      { level: 'advanced', title: 'Controlled Legal Terms Expansion', desc: 'Automatically hides toggle if content already fits inside `maxHeight`.', snippet: <div className="w-full max-w-sm rounded-xl border border-border bg-muted/35 p-4"><Spoiler maxHeight={52} showLabel="View full license" hideLabel="Hide license"><p className="text-xs leading-relaxed text-muted-foreground">Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files to deal in the software without restriction, including without limitation the rights to use, copy, modify, and merge copies.</p></Spoiler></div>, code: `<Spoiler expanded={open} onExpandedChange={setOpen} maxHeight={64} showLabel="View full license" hideLabel="Hide license">{licenseText}</Spoiler>` },
    ],
  },
  'overflow-list': {
    name: 'OverflowList',
    title: 'OverflowList',
    entry: 'overflow-list',
    description: 'Automatically collapses overflowing items into a +N badge with popover.',
    playground: <OverflowListPlayground />,
    docs: [
      { level: 'basic', title: 'Tag Overflow Row', desc: 'Keep single-row chip lists compact.', snippet: <div className="flex justify-center"><OverflowList visibleCount={2} className="w-auto" items={['A', 'B', 'C', 'D']} renderItem={(x) => <span className="rounded border border-border bg-card px-2 py-0.5 text-xs">{x}</span>} /></div>, code: `import { OverflowList } from 'kalki-ui/overflow-list';\n\n<OverflowList visibleCount={2} items={['A', 'B', 'C', 'D']} renderItem={(x) => <span>{x}</span>} />` },
      { level: 'medium', title: 'Leading Collapse Breadcrumb Path', desc: 'Use `collapseFrom="start"` to keep trailing active segments visible.', snippet: <div className="flex justify-center"><OverflowList collapseFrom="start" visibleCount={2} className="w-auto" items={['Root', 'Projects', 'Design', 'Tokens']} renderItem={(x) => <span className="rounded-md border border-border bg-card px-2 py-0.5 text-xs">{x}</span>} /></div>, code: `<OverflowList collapseFrom="start" visibleCount={2} items={path} renderItem={(x) => <span>{x}</span>} />` },
      { level: 'advanced', title: 'Auto-Measuring Container Width Row', desc: 'Omit `visibleCount` to collapse items automatically as the container resizes.', snippet: <div className="w-full max-w-xs rounded-xl border border-border bg-card p-3"><OverflowList items={['Design', 'Engineering', 'QA', 'Accessibility', 'Docs', 'Security']} renderItem={(x) => <span className="rounded-full border border-border bg-muted/50 px-2.5 py-0.5 text-[11px] font-medium">{x}</span>} /></div>, code: `<OverflowList items={tags} renderItem={(tag) => <Badge>{tag}</Badge>} />` },
    ],
  },
  'background-image': {
    name: 'BackgroundImage',
    title: 'BackgroundImage',
    entry: 'background-image',
    description: 'Background image surface supporting safely escaped URLs and readability scrims.',
    playground: <BackgroundImagePlayground />,
    docs: [
      { level: 'basic', title: 'Simple Scrim Card', desc: 'Overlay text cleanly over photography.', snippet: <BackgroundImage src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80" overlay={0.45} radius="md" className="p-6 text-center text-xs font-semibold text-white">Scrim overlay</BackgroundImage>, code: `import { BackgroundImage } from 'kalki-ui/background-image';\n\n<BackgroundImage src="/cover.jpg" overlay={0.45} radius="md">Scrim overlay</BackgroundImage>` },
      { level: 'medium', title: 'Destination Guide Banner', desc: 'Combine rounded corners, readability scrim, and metadata footer.', snippet: <BackgroundImage src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80" overlay={0.5} radius="lg" className="flex h-36 w-full max-w-sm flex-col justify-end p-4 text-white"><p className="text-sm font-bold">Alpine Trails</p><p className="text-[11px] text-white/80">14 curated routes</p></BackgroundImage>, code: `<BackgroundImage src="/trails.jpg" overlay={0.5} radius="lg" className="flex h-36 flex-col justify-end p-4 text-white">...</BackgroundImage>` },
      { level: 'advanced', title: 'Editorial Hero Feature Card', desc: 'Embed interactive CTAs over dark-scrimmed high-res imagery safely.', snippet: <BackgroundImage src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=900&q=80" overlay={0.55} radius="xl" className="flex h-40 w-full max-w-md flex-col items-start justify-between p-5 text-white"><span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-semibold backdrop-blur-sm">Featured</span><div><p className="text-base font-bold">Design Systems 2026</p><p className="text-xs text-white/80">Read the complete guide</p></div></BackgroundImage>, code: `<BackgroundImage src="/editorial.jpg" overlay={0.55} radius="xl" className="flex h-40 flex-col justify-between p-5 text-white">...</BackgroundImage>` },
    ],
  },
  'compare-slider': {
    name: 'CompareSlider',
    title: 'CompareSlider',
    entry: 'compare-slider',
    description: 'Accessible split comparison slider accepting any two React nodes (images, themes, layouts).',
    playground: <CompareSliderPlayground />,
    docs: [
      { level: 'basic', title: 'Light vs Dark Surface Wipe', desc: 'Compare theme tokens side by side.', snippet: <CompareSlider className="h-24 w-full max-w-sm rounded-xl border border-border" first={<div className="flex h-full items-center bg-slate-900 pl-3 text-xs font-semibold text-white">Dark</div>} second={<div className="flex h-full items-center justify-end bg-white pr-3 text-xs font-semibold text-slate-900">Light</div>} />, code: `import { CompareSlider } from 'kalki-ui/compare-slider';\n\n<CompareSlider first={darkNode} second={lightNode} />` },
      { level: 'medium', title: 'Photo Before / After Wipe', desc: 'Compare two images interactively with keyboard-accessible wipe scrubbing.', snippet: <CompareSlider className="h-44 w-full max-w-md rounded-xl border border-border" first={<img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80" alt="Before" className="h-full w-full object-cover" />} second={<img src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80" alt="After" className="h-full w-full object-cover" />} />, code: `<CompareSlider first={<img src="/before.jpg" alt="Before" />} second={<img src="/after.jpg" alt="After" />} />` },
      { level: 'advanced', title: 'Labeled Color-Grading Comparison', desc: 'Layer subtle corner captions over edited vs original photography.', snippet: <div className="w-full max-w-md space-y-2"><CompareSlider className="h-44 w-full rounded-xl border border-border" first={<div className="relative h-full w-full"><img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80" alt="Original" className="h-full w-full object-cover" /><span className="absolute left-2 top-2 rounded bg-black/60 px-2 py-0.5 text-[10px] font-semibold text-white">Original</span></div>} second={<div className="relative h-full w-full"><img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80" alt="Graded" className="h-full w-full object-cover grayscale" /><span className="absolute right-2 top-2 rounded bg-black/60 px-2 py-0.5 text-[10px] font-semibold text-white">Monochrome</span></div>} /></div>, code: `<CompareSlider first={originalWithLabel} second={gradedWithLabel} />` },
    ],
  },
};
