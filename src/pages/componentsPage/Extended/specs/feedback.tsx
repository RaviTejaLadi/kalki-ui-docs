import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Info } from 'lucide-react';
import {
  Loader,
  Notification,
  Progress,
  RingProgress,
  SemiCircleProgress,
} from 'kalki-ui';
import PlaygroundShell, { CheckboxGrid, OptionGroup } from '@/components/playground/PlaygroundShell';
import type { DedicatedSpec } from '../DedicatedDocPage';

const LoaderPlayground: React.FC = () => {
  const [variant, setVariant] = useState<'spinner' | 'dots' | 'bars'>('spinner');
  const [size, setSize] = useState<'xs' | 'sm' | 'md' | 'lg' | 'xl'>('md');
  const [color, setColor] = useState<'primary' | 'secondary' | 'info' | 'success' | 'danger' | 'current'>('primary');
  const code = `<Loader variant="${variant}" size="${size}" color="${color}" label="Loading" />`;
  return (
    <PlaygroundShell
      preview={<Loader variant={variant} size={size} color={color} label="Loading" />}
      controls={
        <>
          <OptionGroup label="Variant" options={['spinner', 'dots', 'bars'] as const} value={variant} onChange={setVariant} />
          <OptionGroup label="Size" options={['xs', 'sm', 'md', 'lg', 'xl'] as const} value={size} onChange={setSize} />
          <OptionGroup label="Color" options={['primary', 'secondary', 'info', 'success', 'danger', 'current'] as const} value={color} onChange={setColor} />
        </>
      }
      code={code}
    />
  );
};

const NotificationPlayground: React.FC = () => {
  const [color, setColor] = useState<'primary' | 'success' | 'warning' | 'danger' | 'info' | 'secondary'>('success');
  const [loading, setLoading] = useState(false);
  const [withClose, setWithClose] = useState(true);
  const code = `<Notification\n  color="${color}"\n  title="Deployment complete"\n  message="Your production bundle is live."${loading ? '\n  loading' : ''}${withClose ? '\n  onClose={() => {}}' : ''}\n/>`;
  return (
    <PlaygroundShell
      preview={
        <div className="w-full max-w-sm">
          <Notification
            color={color}
            loading={loading}
            icon={color === 'danger' ? <AlertCircle size={16} /> : color === 'success' ? <CheckCircle2 size={16} /> : <Info size={16} />}
            title="Deployment complete"
            message="Your production bundle is live."
            onClose={withClose ? () => {} : undefined}
          />
        </div>
      }
      controls={
        <>
          <OptionGroup label="Color" options={['primary', 'success', 'warning', 'danger', 'info', 'secondary'] as const} value={color} onChange={setColor} />
          <CheckboxGrid
            options={[
              { label: 'Loading', checked: loading, onChange: setLoading },
              { label: 'Close Button', checked: withClose, onChange: setWithClose },
            ]}
          />
        </>
      }
      code={code}
    />
  );
};

const ProgressPlayground: React.FC = () => {
  const [val, setVal] = useState<'25' | '50' | '75' | '100'>('75');
  const [size, setSize] = useState<'xs' | 'sm' | 'md' | 'lg' | 'xl'>('md');
  const [color, setColor] = useState<'primary' | 'success' | 'warning' | 'danger' | 'info'>('primary');
  const [striped, setStriped] = useState(true);
  const [animated, setAnimated] = useState(true);
  const [indeterminate, setIndeterminate] = useState(false);
  const code = `<Progress\n  value={${val}}\n  size="${size}"\n  color="${color}"${striped ? '\n  striped' : ''}${animated ? '\n  animated' : ''}${indeterminate ? '\n  indeterminate' : ''}\n  label="Upload progress"\n/>`;
  return (
    <PlaygroundShell
      preview={
        <div className="w-full max-w-md">
          <Progress value={Number(val)} size={size} color={color} striped={striped} animated={animated} indeterminate={indeterminate} label="Upload progress" />
        </div>
      }
      controls={
        <>
          <OptionGroup label="Value" options={['25', '50', '75', '100'] as const} value={val} onChange={setVal} />
          <OptionGroup label="Size" options={['xs', 'sm', 'md', 'lg', 'xl'] as const} value={size} onChange={setSize} />
          <OptionGroup label="Color" options={['primary', 'success', 'warning', 'danger', 'info'] as const} value={color} onChange={setColor} />
          <CheckboxGrid
            options={[
              { label: 'Striped', checked: striped, onChange: setStriped },
              { label: 'Animated', checked: animated, onChange: setAnimated },
              { label: 'Indeterminate', checked: indeterminate, onChange: setIndeterminate },
            ]}
          />
        </>
      }
      code={code}
    />
  );
};

const RingProgressPlayground: React.FC = () => {
  const [pct, setPct] = useState<'30' | '65' | '88'>('65');
  const [roundCaps, setRoundCaps] = useState(true);
  const code = `<RingProgress\n  size={128}\n  thickness={12}\n  roundCaps={${roundCaps}}\n  sections={[{ value: ${pct}, color: 'primary' }]}\n  label={<span>${pct}%</span>}\n/>`;
  return (
    <PlaygroundShell
      preview={
        <RingProgress
          size={128}
          thickness={12}
          roundCaps={roundCaps}
          sections={[{ value: Number(pct), color: '#007aff' }]}
          label={<span className="font-mono text-sm font-bold text-foreground">{pct}%</span>}
        />
      }
      controls={
        <>
          <OptionGroup label="Value" options={['30', '65', '88'] as const} value={pct} onChange={setPct} />
          <CheckboxGrid options={[{ label: 'Round Caps', checked: roundCaps, onChange: setRoundCaps }]} />
        </>
      }
      code={code}
    />
  );
};

const SemiCircleProgressPlayground: React.FC = () => {
  const [pct, setPct] = useState<'40' | '72' | '94'>('72');
  const [dir, setDir] = useState<'left-to-right' | 'right-to-left'>('left-to-right');
  const code = `<SemiCircleProgress\n  value={${pct}}\n  size={200}\n  thickness={14}\n  fillDirection="${dir}"\n  label={<span>${pct}%</span>}\n/>`;
  return (
    <PlaygroundShell
      preview={
        <SemiCircleProgress
          value={Number(pct)}
          size={200}
          thickness={14}
          fillDirection={dir}
          label={<span className="font-mono text-lg font-bold text-foreground">{pct}%</span>}
        />
      }
      controls={
        <>
          <OptionGroup label="Value" options={['40', '72', '94'] as const} value={pct} onChange={setPct} />
          <OptionGroup label="Fill Direction" options={['left-to-right', 'right-to-left'] as const} value={dir} onChange={setDir} />
        </>
      }
      code={code}
    />
  );
};

export const feedbackSpecs: Record<string, DedicatedSpec> = {
  loader: {
    name: 'Loader',
    title: 'Loader',
    entry: 'loader',
    description: 'Accessible loading indicator supporting spinner, dots, and bars animation styles.',
    playground: <LoaderPlayground />,
    docs: [
      {
        level: 'basic',
        title: 'All Loader Styles',
        desc: 'Choose between the macOS radial spinner, bouncing dots, or equalizer bars.',
        snippet: (
          <div className="flex items-center gap-8">
            <Loader variant="spinner" size="lg" label="Spinner" />
            <Loader variant="dots" size="lg" label="Dots" />
            <Loader variant="bars" size="lg" label="Bars" />
          </div>
        ),
        code: `import { Loader } from 'kalki-ui/loader';\n\n<Loader variant="spinner" size="lg" />\n<Loader variant="dots" size="lg" />\n<Loader variant="bars" size="lg" />`,
      },
      {
        level: 'medium',
        title: 'Inline Action Button Busy State',
        desc: 'Embed a small `current` colored loader inside primary buttons during form submission.',
        snippet: (
          <div className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground">
            <Loader variant="spinner" size="xs" color="current" label="Saving changes" />
            <span>Saving changes…</span>
          </div>
        ),
        code: `<button disabled={isPending} className="inline-flex items-center gap-2 bg-primary px-4 py-2 text-white">\n  {isPending && <Loader variant="spinner" size="xs" color="current" label="Saving" />}\n  Saving changes…\n</button>`,
      },
      {
        level: 'advanced',
        title: 'Full-Card Async Data Fetching Placeholder',
        desc: 'Pair centered dots loader with helpful status copy and ETA inside analytics widgets.',
        snippet: (
          <div className="flex w-full max-w-sm flex-col items-center gap-2 rounded-xl border border-border bg-card p-6 text-center">
            <Loader variant="bars" size="md" color="info" label="Syncing warehouse data" />
            <p className="text-xs font-semibold text-foreground">Syncing Analytics Warehouse</p>
            <p className="text-[11px] text-muted-foreground">Aggregating 1.2M events · usually finishes in 3s</p>
          </div>
        ),
        code: `<div className="flex flex-col items-center gap-2 rounded-xl border bg-card p-6 text-center">\n  <Loader variant="bars" size="md" color="info" label="Syncing warehouse data" />\n  <p className="text-xs font-semibold">Syncing Analytics Warehouse</p>\n</div>`,
      },
    ],
  },
  notification: {
    name: 'Notification',
    title: 'Notification',
    entry: 'notification',
    description: 'macOS status notification banner with icon badge, loading spinner, close button, and live ARIA role.',
    playground: <NotificationPlayground />,
    docs: [
      {
        level: 'basic',
        title: 'Success Confirmation Banner',
        desc: 'Confirm completed user actions clearly with semantic icon accents.',
        snippet: <div className="w-full max-w-sm"><Notification color="success" icon={<CheckCircle2 size={16} />} title="Published" message="Release v3.3.0 is live." /></div>,
        code: `import { Notification } from 'kalki-ui/notification';\n\n<Notification color="success" title="Published" message="Release v3.3.0 is live." />`,
      },
      {
        level: 'medium',
        title: 'Stacked Status Notification Center',
        desc: 'Stack info, success, and danger notices inside a dashboard feed or toast portal.',
        snippet: (
          <div className="grid w-full max-w-md gap-3">
            <Notification color="primary" icon={<Info size={16} />} title="Syncing" message="Fetching latest workspace tokens." />
            <Notification color="success" icon={<CheckCircle2 size={16} />} title="Published" message="Release v3.3.0 is live." />
            <Notification color="danger" icon={<AlertCircle size={16} />} title="Failed" message="Network timeout while uploading." />
          </div>
        ),
        code: `<div className="grid gap-3">\n  <Notification color="primary" title="Syncing" message="Fetching tokens." />\n  <Notification color="danger" title="Failed" message="Upload timed out." onClose={dismiss} />\n</div>`,
      },
      {
        level: 'advanced',
        title: 'Async Upload Transition Notification',
        desc: 'Use the `loading` flag during in-flight API requests, then transition to dismissible completion.',
        snippet: (
          <div className="w-full max-w-md">
            <Notification loading color="info" title="Optimizing 14 assets" message="Generating WebP previews on the client…" onClose={() => {}} />
          </div>
        ),
        code: `<Notification\n  loading={isUploading}\n  color={error ? 'danger' : isUploading ? 'info' : 'success'}\n  title={isUploading ? 'Optimizing assets' : 'Upload complete'}\n  message={statusText}\n  onClose={handleDismiss}\n/>`,
      },
    ],
  },
  progress: {
    name: 'Progress',
    title: 'Progress',
    entry: 'progress',
    description: 'Linear progress bar supporting stacked segments, labels, stripes, animation, and indeterminate mode.',
    playground: <ProgressPlayground />,
    docs: [
      {
        level: 'basic',
        title: 'File Upload Meter',
        desc: 'Track determinate percentage progress cleanly with accessible labeling.',
        snippet: <div className="w-full max-w-md"><Progress value={68} size="md" color="primary" label="Upload progress" /></div>,
        code: `import { Progress } from 'kalki-ui/progress';\n\n<Progress value={68} size="md" color="primary" label="Upload progress" />`,
      },
      {
        level: 'medium',
        title: 'Animated Striped & Indeterminate States',
        desc: 'Communicate ongoing builds or unknown completion durations smoothly.',
        snippet: (
          <div className="w-full max-w-md space-y-3">
            <Progress value={76} size="md" color="success" striped animated label="Compiling bundle" />
            <Progress indeterminate size="sm" color="info" label="Connecting to server" />
          </div>
        ),
        code: `<Progress value={76} color="success" striped animated label="Compiling bundle" />\n<Progress indeterminate size="sm" color="info" label="Connecting to server" />`,
      },
      {
        level: 'advanced',
        title: 'Multi-Segment Storage Quota Breakdown',
        desc: 'Compose Progress.Root, Progress.Section, and Progress.Label for storage or budget breakdowns.',
        snippet: (
          <div className="w-full max-w-md space-y-2 rounded-xl border border-border bg-card p-4">
            <div className="flex justify-between text-xs font-medium"><span>Workspace Storage</span><span className="font-mono text-muted-foreground">80 / 100 GB</span></div>
            <Progress.Root size="lg">
              <Progress.Section value={42} color="primary"><Progress.Label>42%</Progress.Label></Progress.Section>
              <Progress.Section value={24} color="success"><Progress.Label>24%</Progress.Label></Progress.Section>
              <Progress.Section value={14} color="warning"><Progress.Label>14%</Progress.Label></Progress.Section>
            </Progress.Root>
          </div>
        ),
        code: `<Progress.Root size="lg">\n  <Progress.Section value={42} color="primary"><Progress.Label>42%</Progress.Label></Progress.Section>\n  <Progress.Section value={24} color="success"><Progress.Label>24%</Progress.Label></Progress.Section>\n  <Progress.Section value={14} color="warning"><Progress.Label>14%</Progress.Label></Progress.Section>\n</Progress.Root>`,
      },
    ],
  },
  'ring-progress': {
    name: 'RingProgress',
    title: 'RingProgress',
    entry: 'ring-progress',
    description: 'Circular multi-segment SVG gauge with rounded caps and centered metric slot.',
    playground: <RingProgressPlayground />,
    docs: [
      {
        level: 'basic',
        title: 'Single KPI Completion Ring',
        desc: 'Display sprint completion or goal attainment with crisp centered typography.',
        snippet: <RingProgress size={110} thickness={10} roundCaps sections={[{ value: 72, color: '#007aff' }]} label={<span className="font-mono text-xs font-bold text-foreground">72%</span>} />,
        code: `import { RingProgress } from 'kalki-ui/ring-progress';\n\n<RingProgress size={110} thickness={10} roundCaps sections={[{ value: 72, color: '#007aff' }]} label={<span>72%</span>} />`,
      },
      {
        level: 'medium',
        title: 'Multi-Category Storage Allocation',
        desc: 'Pass multiple section entries to visualize storage, budget, or traffic splits.',
        snippet: (
          <RingProgress
            size={140}
            thickness={14}
            roundCaps
            sections={[
              { value: 45, color: '#007aff', tooltip: 'Apps' },
              { value: 25, color: '#34c759', tooltip: 'Photos' },
              { value: 15, color: '#ff9500', tooltip: 'Docs' },
            ]}
            label={<span className="text-xs font-semibold text-foreground">85% Used</span>}
          />
        ),
        code: `<RingProgress\n  sections={[\n    { value: 45, color: '#007aff', tooltip: 'Apps' },\n    { value: 25, color: '#34c759', tooltip: 'Photos' },\n    { value: 15, color: '#ff9500', tooltip: 'Docs' },\n  ]}\n  label={<span>85% Used</span>}\n/>`,
      },
      {
        level: 'advanced',
        title: 'Cloud Billing Card with Legend',
        desc: 'Combine RingProgress with tabular legend rows for executive dashboards.',
        snippet: (
          <div className="flex w-full max-w-sm items-center gap-4 rounded-xl border border-border bg-card p-4">
            <RingProgress size={96} thickness={10} roundCaps sections={[{ value: 52, color: '#007aff' }, { value: 28, color: '#af52de' }]} label={<span className="font-mono text-xs font-bold">80%</span>} />
            <div className="space-y-1.5 text-xs">
              <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#007aff]" /><span>Compute · 52%</span></div>
              <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#af52de]" /><span>Storage · 28%</span></div>
              <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-muted" /><span>Free · 20%</span></div>
            </div>
          </div>
        ),
        code: `<div className="flex items-center gap-4 rounded-xl border bg-card p-4">\n  <RingProgress sections={billingSections} label={<span>80%</span>} />\n  <Legend items={billingSections} />\n</div>`,
      },
    ],
  },
  'semi-circle-progress': {
    name: 'SemiCircleProgress',
    title: 'SemiCircleProgress',
    entry: 'semi-circle-progress',
    description: '180-degree semicircle SVG gauge ideal for health scores, quotas, and dashboards.',
    playground: <SemiCircleProgressPlayground />,
    docs: [
      {
        level: 'basic',
        title: 'Compact Health Score Arch',
        desc: 'Display performance or quality scores inside a half-circle arc.',
        snippet: <SemiCircleProgress value={88} size={180} thickness={14} label={<span className="font-mono text-lg font-bold text-foreground">88</span>} />,
        code: `import { SemiCircleProgress } from 'kalki-ui/semi-circle-progress';\n\n<SemiCircleProgress value={88} size={180} thickness={14} label={<span>88</span>} />`,
      },
      {
        level: 'medium',
        title: 'Reverse Fill Direction Gauge',
        desc: 'Use right-to-left fill direction for remaining quota or countdown displays.',
        snippet: <SemiCircleProgress value={35} size={190} thickness={14} fillDirection="right-to-left" label={<span className="text-xs font-semibold text-foreground">35% left</span>} />,
        code: `<SemiCircleProgress value={35} fillDirection="right-to-left" label={<span>35% left</span>} />`,
      },
      {
        level: 'advanced',
        title: 'Core Web Vitals Lighthouse Card',
        desc: 'Frame a semicircle performance gauge with caption metadata and benchmark badges.',
        snippet: (
          <div className="flex w-full max-w-xs flex-col items-center rounded-xl border border-border bg-card p-5 text-center">
            <SemiCircleProgress value={96} size={180} thickness={14} label={<div className="text-center"><p className="font-mono text-xl font-bold text-foreground">96</p><p className="text-[10px] text-muted-foreground">Excellent</p></div>} />
            <p className="mt-2 text-xs text-muted-foreground">LCP 1.1s · CLS 0.01 · INP 42ms</p>
          </div>
        ),
        code: `<div className="flex flex-col items-center rounded-xl border bg-card p-5">\n  <SemiCircleProgress value={score} label={<span>{score}</span>} />\n  <p className="mt-2 text-xs text-muted-foreground">LCP 1.1s · CLS 0.01 · INP 42ms</p>\n</div>`,
      },
    ],
  },
};
