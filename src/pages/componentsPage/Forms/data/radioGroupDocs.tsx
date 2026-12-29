import { RadioGroup, RadioGroupItem } from 'kalki-ui';
import { docsData } from '@/types/docsData';

export const docs: docsData[] = [
  {
    title: 'Card Selection Layout',
    desc: 'Use variant="card" for rich, scannable plan or configuration choices.',
    snippet: (
      <div className="w-full max-w-lg">
        <RadioGroup label="Deployment region" variant="card" defaultValue="us-east">
          <RadioGroupItem value="us-east" label="US East (Virginia)" description="Lowest latency for North America." />
          <RadioGroupItem value="eu-west" label="EU West (Frankfurt)" description="GDPR-compliant European region." />
          <RadioGroupItem value="ap-south" label="AP South (Mumbai)" description="Optimized for India & APAC traffic." />
        </RadioGroup>
      </div>
    ),
    code: `
import { RadioGroup, RadioGroupItem } from 'kalki-ui/radio-group';

<RadioGroup label="Deployment region" variant="card" defaultValue="us-east">
  <RadioGroupItem value="us-east" label="US East (Virginia)" description="Lowest latency for North America." />
  <RadioGroupItem value="eu-west" label="EU West (Frankfurt)" description="GDPR-compliant European region." />
  <RadioGroupItem value="ap-south" label="AP South (Mumbai)" description="Optimized for India & APAC traffic." />
</RadioGroup>
`,
  },
  {
    title: 'Horizontal Orientation',
    desc: 'Compact row layout for 2–4 concise mutually exclusive options.',
    snippet: (
      <RadioGroup label="Theme preference" orientation="horizontal" defaultValue="system">
        <RadioGroupItem value="light" label="Light" />
        <RadioGroupItem value="dark" label="Dark" />
        <RadioGroupItem value="system" label="System" />
      </RadioGroup>
    ),
    code: `
<RadioGroup label="Theme preference" orientation="horizontal" defaultValue="system">
  <RadioGroupItem value="light" label="Light" />
  <RadioGroupItem value="dark" label="Dark" />
  <RadioGroupItem value="system" label="System" />
</RadioGroup>
`,
  },
  {
    title: 'Disabled & Invalid',
    desc: 'Disable individual items or the entire fieldset, and communicate validation errors.',
    snippet: (
      <div className="flex flex-wrap gap-8 text-left">
        <RadioGroup label="Support tier" defaultValue="standard">
          <RadioGroupItem value="standard" label="Standard" />
          <RadioGroupItem value="priority" label="Priority (unavailable)" disabled />
        </RadioGroup>
        <RadioGroup label="Billing option" invalid required>
          <RadioGroupItem value="monthly" label="Monthly" />
          <RadioGroupItem value="annual" label="Annual" />
        </RadioGroup>
      </div>
    ),
    code: `
<RadioGroup label="Support tier" defaultValue="standard">
  <RadioGroupItem value="standard" label="Standard" />
  <RadioGroupItem value="priority" label="Priority (unavailable)" disabled />
</RadioGroup>
`,
  },
];

export const columns = ['Name', 'Type', 'Default', 'Description'];
export const groupRows = [
  ['label', 'ReactNode', 'undefined', 'Visible <legend> rendered as the first child of <fieldset>.'],
  ['name', 'string', 'auto-id', 'Shared HTML name attribute across nested radio inputs.'],
  ['value', 'string', 'undefined', 'Controlled selected value.'],
  ['defaultValue', 'string', 'undefined', 'Initial selected value for uncontrolled usage.'],
  ['onValueChange', '(value: string) => void', 'undefined', 'Called when selection changes.'],
  ['orientation', '"vertical" | "horizontal"', '"vertical"', 'Layout direction of the radio items.'],
  ['variant', '"default" | "card"', '"default"', 'Standard inline radios or elevated selectable cards.'],
  ['size', '"sm" | "md" | "lg"', '"md"', 'Radio control and label size preset.'],
  ['invalid', 'boolean', 'false', 'Marks all nested radios invalid with aria-invalid="true".'],
  ['required', 'boolean', 'false', 'Requires selecting one option on native submit.'],
];
export const itemRows = [
  ['value', 'string', '—', 'Unique value contributed to the parent RadioGroup.'],
  ['label', 'ReactNode', 'undefined', 'Visible option label placed immediately after the input.'],
  ['description', 'ReactNode', 'undefined', 'Optional secondary description wired via aria-describedby.'],
  ['disabled', 'boolean', 'false', 'Disables this individual option.'],
];
