import { Select } from 'kalki-ui';
import { docsData } from '@/types/docsData';

export const docs: docsData[] = [
  {
    title: 'Options Array & Optgroups',
    desc: 'Pass a concise options prop or compose standard HTML <optgroup> and <option> elements.',
    snippet: (
      <div className="grid w-full max-w-xs gap-3">
        <Select
          aria-label="Framework"
          placeholder="Select framework…"
          defaultValue=""
          options={[
            { value: 'react', label: 'React 19' },
            { value: 'next', label: 'Next.js App Router' },
            { value: 'vite', label: 'Vite + TypeScript' },
          ]}
        />
        <Select aria-label="Timezone" defaultValue="ist">
          <optgroup label="Americas">
            <option value="pst">Pacific Time (PT)</option>
            <option value="est">Eastern Time (ET)</option>
          </optgroup>
          <optgroup label="Asia">
            <option value="ist">India Standard Time (IST)</option>
            <option value="jst">Japan Standard Time (JST)</option>
          </optgroup>
        </Select>
      </div>
    ),
    code: `
import { Select } from 'kalki-ui/select';

<Select
  placeholder="Select framework…"
  options={[
    { value: 'react', label: 'React 19' },
    { value: 'next', label: 'Next.js App Router' },
    { value: 'vite', label: 'Vite + TypeScript' },
  ]}
/>
`,
  },
  {
    title: 'Sizes & Variants',
    desc: 'Aligned precisely with Input and Button dimensions.',
    snippet: (
      <div className="grid w-full max-w-xs gap-3">
        <Select size="sm" defaultValue="a" aria-label="Small select" options={[{ value: 'a', label: 'Small (sm)' }]} />
        <Select size="md" variant="filled" defaultValue="a" aria-label="Filled select" options={[{ value: 'a', label: 'Filled Medium (md)' }]} />
        <Select size="lg" invalid defaultValue="a" aria-label="Invalid select" options={[{ value: 'a', label: 'Invalid Large (lg)' }]} />
      </div>
    ),
    code: `
<Select size="sm" options={[{ value: 'a', label: 'Small (sm)' }]} />
<Select size="md" variant="filled" options={[{ value: 'a', label: 'Filled Medium (md)' }]} />
<Select size="lg" invalid options={[{ value: 'a', label: 'Invalid Large (lg)' }]} />
`,
  },
  {
    level: 'advanced',
    title: 'Deployment Region & Instance Selector Card',
    desc: 'Group related Select fields inside a provisioning panel with clear disabled options.',
    snippet: (
      <div className="grid w-full max-w-md grid-cols-1 gap-3 rounded-xl border border-border bg-card p-4 text-left sm:grid-cols-2">
        <div className="space-y-1">
          <span className="text-xs font-medium">Region</span>
          <Select aria-label="Region" defaultValue="iad1" options={[{ value: 'iad1', label: 'US East (iad1)' }, { value: 'fra1', label: 'EU Central (fra1)' }, { value: 'bom1', label: 'Mumbai (bom1)' }]} />
        </div>
        <div className="space-y-1">
          <span className="text-xs font-medium">Plan</span>
          <Select aria-label="Plan" defaultValue="std" options={[{ value: 'std', label: 'Standard' }, { value: 'ent', label: 'Enterprise (Contact)', disabled: true }]} />
        </div>
      </div>
    ),
    code: `<Select options={[{ value: 'iad1', label: 'US East (iad1)' }, { value: 'ent', label: 'Enterprise', disabled: true }]} />`,
  },
];

export const columns = ['Name', 'Type', 'Default', 'Description'];
export const rows = [
  ['variant', '"default" | "filled"', '"default"', 'Surface style variant of the select control.'],
  ['size', '"sm" | "md" | "lg" | "xl"', '"md"', 'Controls height, padding, and typography size.'],
  ['placeholder', 'string', 'undefined', 'Adds an empty-value placeholder option (disabled when required).'],
  ['options', 'SelectOption[]', 'undefined', 'Array of { value, label, disabled? } rendered as <option> elements.'],
  ['invalid', 'boolean', 'false', 'Applies danger styling and sets aria-invalid="true".'],
];
