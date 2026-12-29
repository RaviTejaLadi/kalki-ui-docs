import { useState } from 'react';
import { Globe, Mail, Search } from 'lucide-react';
import { Input, Label } from 'kalki-ui';
import { docsData } from '@/types/docsData';

function ClearableExample() {
  const [val, setVal] = useState('Kalki UI');
  return (
    <div className="w-full max-w-sm">
      <Input
        aria-label="Search query"
        value={val}
        onChange={(e) => setVal(e.target.value)}
        clearable
        onClear={() => setVal('')}
        leftElement={<Search className="size-3.5" />}
        placeholder="Search components…"
      />
    </div>
  );
}

export const docs: docsData[] = [
  {
    title: 'Variants',
    desc: 'Switch between default bordered, subtle filled, and transparent ghost surfaces.',
    snippet: (
      <div className="grid w-full max-w-md gap-3">
        <Input variant="default" placeholder="Default variant" aria-label="Default variant" />
        <Input variant="filled" placeholder="Filled variant" aria-label="Filled variant" />
        <Input variant="ghost" placeholder="Ghost variant" aria-label="Ghost variant" />
      </div>
    ),
    code: `
import { Input } from 'kalki-ui/input';

<div className="grid gap-3">
  <Input variant="default" placeholder="Default variant" />
  <Input variant="filled" placeholder="Filled variant" />
  <Input variant="ghost" placeholder="Ghost variant" />
</div>
`,
  },
  {
    title: 'Sizes',
    desc: 'Four heights aligned with Button and Select controls.',
    snippet: (
      <div className="grid w-full max-w-md gap-3">
        <Input size="sm" placeholder="Small (sm)" aria-label="Small input" />
        <Input size="md" placeholder="Medium (md)" aria-label="Medium input" />
        <Input size="lg" placeholder="Large (lg)" aria-label="Large input" />
        <Input size="xl" placeholder="Extra large (xl)" aria-label="Extra large input" />
      </div>
    ),
    code: `
import { Input } from 'kalki-ui/input';

<div className="grid gap-3">
  <Input size="sm" placeholder="Small (sm)" />
  <Input size="md" placeholder="Medium (md)" />
  <Input size="lg" placeholder="Large (lg)" />
  <Input size="xl" placeholder="Extra large (xl)" />
</div>
`,
  },
  {
    title: 'Adornments & Clearable',
    desc: 'Add leading/trailing icons and a keyboard-accessible clear button.',
    snippet: (
      <div className="grid w-full max-w-sm gap-3">
        <Input
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          leftElement={<Mail className="size-3.5" />}
          aria-label="Email address"
        />
        <Input
          type="url"
          placeholder="kalki-ui.vercel.app"
          leftElement={<Globe className="size-3.5" />}
          rightElement={<span className="text-[11px] font-medium">.dev</span>}
          aria-label="Website"
        />
        <ClearableExample />
      </div>
    ),
    code: `
import { useState } from 'react';
import { Mail, Search } from 'lucide-react';
import { Input } from 'kalki-ui/input';

export function InputAdornments() {
  const [query, setQuery] = useState('Kalki UI');
  return (
    <div className="grid gap-3">
      <Input type="email" leftElement={<Mail className="size-3.5" />} placeholder="you@example.com" />
      <Input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        clearable
        onClear={() => setQuery('')}
        leftElement={<Search className="size-3.5" />}
        placeholder="Search components…"
      />
    </div>
  );
}
`,
  },
  {
    title: 'Password Visibility Toggle',
    desc: 'Password inputs include an accessible reveal toggle with aria-pressed out of the box.',
    snippet: (
      <div className="w-full max-w-sm space-y-1.5">
        <Label htmlFor="doc-pwd-demo">Password</Label>
        <Input
          id="doc-pwd-demo"
          type="password"
          autoComplete="current-password"
          defaultValue="correct-horse-battery"
          placeholder="Enter password"
        />
      </div>
    ),
    code: `
import { Input } from 'kalki-ui/input';
import { Label } from 'kalki-ui/label';

<div className="space-y-1.5">
  <Label htmlFor="password">Password</Label>
  <Input id="password" type="password" autoComplete="current-password" />
</div>
`,
  },
  {
    title: 'Validation & Disabled States',
    desc: 'Communicate invalid, disabled, and read-only states clearly.',
    snippet: (
      <div className="grid w-full max-w-sm gap-3">
        <Input invalid defaultValue="not-an-email" aria-label="Invalid email" />
        <Input disabled defaultValue="Disabled value" aria-label="Disabled input" />
        <Input readOnly defaultValue="Read-only API token" aria-label="Read-only input" />
      </div>
    ),
    code: `
<Input invalid defaultValue="not-an-email" />
<Input disabled defaultValue="Disabled value" />
<Input readOnly defaultValue="Read-only API token" />
`,
  },
];

export const columns = ['Name', 'Type', 'Default', 'Description'];
export const rows = [
  ['variant', '"default" | "filled" | "ghost"', '"default"', 'Surface style variant of the input.'],
  ['size', '"sm" | "md" | "lg" | "xl"', '"md"', 'Controls height, padding, and typography size.'],
  ['invalid', 'boolean', 'false', 'Applies danger border/ring styling and sets aria-invalid="true".'],
  ['leftElement', 'ReactNode', 'undefined', 'Leading icon or element positioned inside the input frame.'],
  ['rightElement', 'ReactNode', 'undefined', 'Trailing icon or element positioned inside the input frame.'],
  ['clearable', 'boolean', 'false', 'Renders an accessible clear button whenever the field is non-empty.'],
  ['onClear', '() => void', 'undefined', 'Called after the clear button empties the input.'],
  ['showPasswordToggle', 'boolean', 'true', 'Enables the built-in unmask button when type="password".'],
];
