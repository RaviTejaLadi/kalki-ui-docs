import {
  ArrowRight,
  CheckSquare,
  ChevronDownSquare,
  CircleDot,
  ClipboardList,
  FileText,
  SlidersHorizontal,
  Tag,
  TextCursorInput,
  ToggleRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  Checkbox,
  Input,
  Label,
  RadioGroup,
  RadioGroupItem,
  Select,
  Slider,
  Switch,
  Textarea,
} from 'kalki-ui';
import Head from '@/components/Head';

const formItems = [
  {
    name: 'Form',
    to: '/components/form',
    description: 'Accessible <form>, FieldSet, FieldLegend, and FormField primitives with ARIA validation syncing.',
    Icon: ClipboardList,
    preview: (
      <div className="w-full max-w-xs space-y-2 text-left">
        <Label htmlFor="hub-email" required>
          Work email
        </Label>
        <Input id="hub-email" type="email" placeholder="you@company.com" />
      </div>
    ),
  },
  {
    name: 'Input',
    to: '/components/input',
    description: 'Single-line text input with variants, adornments, clear button, and password reveal toggle.',
    Icon: TextCursorInput,
    preview: (
      <div className="w-full max-w-xs space-y-2">
        <Input clearable defaultValue="Kalki UI" aria-label="Clearable preview" />
        <Input type="password" defaultValue="secret" aria-label="Password preview" />
      </div>
    ),
  },
  {
    name: 'Textarea',
    to: '/components/textarea',
    description: 'Multiline input with native resize, optional auto-resize, and live character counter.',
    Icon: FileText,
    preview: (
      <div className="w-full max-w-xs">
        <Textarea showCount maxLength={100} placeholder="Write a note…" aria-label="Textarea preview" />
      </div>
    ),
  },
  {
    name: 'Checkbox',
    to: '/components/checkbox',
    description: 'Native checkbox supporting checked, unchecked, and indeterminate states with descriptions.',
    Icon: CheckSquare,
    preview: (
      <div className="space-y-2 text-left">
        <Checkbox defaultChecked label="Checked option" />
        <Checkbox indeterminate label="Indeterminate" />
      </div>
    ),
  },
  {
    name: 'Radio Group',
    to: '/components/radio-group',
    description: 'Fieldset-backed exclusive choice control with standard and card selection layouts.',
    Icon: CircleDot,
    preview: (
      <RadioGroup label="Cycle" orientation="horizontal" defaultValue="monthly">
        <RadioGroupItem value="monthly" label="Monthly" />
        <RadioGroupItem value="annual" label="Annual" />
      </RadioGroup>
    ),
  },
  {
    name: 'Switch',
    to: '/components/switch',
    description: 'Authentic macOS pill toggle switch backed by native checkbox role="switch" semantics.',
    Icon: ToggleRight,
    preview: (
      <div className="flex flex-wrap items-center gap-4">
        <Switch defaultChecked label="On" />
        <Switch variant="success" defaultChecked label="Success" />
      </div>
    ),
  },
  {
    name: 'Select',
    to: '/components/select',
    description: 'Native accessible select element styled like a macOS pop-up button.',
    Icon: ChevronDownSquare,
    preview: (
      <div className="w-full max-w-xs">
        <Select
          aria-label="Select preview"
          defaultValue="react"
          options={[
            { value: 'react', label: 'React 19' },
            { value: 'next', label: 'Next.js' },
            { value: 'vite', label: 'Vite' },
          ]}
        />
      </div>
    ),
  },
  {
    name: 'Slider',
    to: '/components/slider',
    description: 'Cross-browser native range slider with synced filled track and formatted value readout.',
    Icon: SlidersHorizontal,
    preview: (
      <div className="w-full max-w-xs">
        <Slider label="Opacity" defaultValue={68} showValue formatValue={(v) => `${v}%`} />
      </div>
    ),
  },
  {
    name: 'Label',
    to: '/components/label',
    description: 'Semantic htmlFor/id form label with required asterisk and optional hint indicators.',
    Icon: Tag,
    preview: (
      <div className="flex flex-col items-start gap-2">
        <Label required>Required field</Label>
        <Label optional>Optional field</Label>
      </div>
    ),
  },
];

const FormsPreview = () => (
  <div className="container">
    <Head title="Forms" description="Explore all Kalki UI form controls and accessible validation primitives." />
    <header className="relative mb-7 overflow-hidden rounded-2xl border border-border/85 bg-card/85 p-6 shadow-[var(--docs-shadow-card)] sm:p-7">
      <div
        aria-hidden="true"
        className="docs-dot-grid-fade pointer-events-none absolute -right-10 -top-10 h-44 w-72 opacity-55"
      />
      <div className="relative">
        <p className="docs-eyebrow mb-2">Category Overview</p>
        <h1 className="docs-page-title">Forms</h1>
        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted-foreground [text-wrap:pretty]">
          Production-ready form inputs, selection controls, range sliders, switches, and validation wrappers built on
          native HTML semantics with macOS craft.
        </p>
      </div>
    </header>

    <div className="grid gap-4 md:grid-cols-2">
      {formItems.map(({ name, to, description, Icon, preview }) => (
        <article key={name} className="docs-elevated-card group flex flex-col overflow-hidden">
          <div className="flex items-start justify-between gap-3 border-b border-border/75 p-4">
            <div className="flex items-start gap-3">
              <span className="docs-category-icon h-9 w-9 flex-none">
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-sm font-semibold text-foreground">{name}</h2>
                <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{description}</p>
              </div>
            </div>
            <Link
              to={to}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-border/80 bg-muted/45 px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:border-[var(--docs-accent)]/40 hover:bg-[var(--docs-wash)] hover:text-[var(--docs-accent)]"
            >
              Docs
              <ArrowRight className="size-3" aria-hidden="true" />
            </Link>
          </div>
          <div className="docs-demo-stage-dots flex min-h-[8.5rem] flex-1 items-center justify-center p-5">
            {preview}
          </div>
        </article>
      ))}
    </div>
  </div>
);

export default FormsPreview;
