import { useState } from 'react';
import { Checkbox } from 'kalki-ui';
import { docsData } from '@/types/docsData';

function SelectAllDemo() {
  const [items, setItems] = useState([true, false, true]);
  const allChecked = items.every(Boolean);
  const someChecked = items.some(Boolean) && !allChecked;

  return (
    <div className="w-full max-w-xs space-y-2.5 text-left">
      <Checkbox
        label="Select all notifications"
        checked={allChecked}
        indeterminate={someChecked}
        onCheckedChange={(checked) => setItems([checked, checked, checked])}
      />
      <div className="ml-6 space-y-2 border-l border-border/80 pl-3.5">
        {['Email alerts', 'Push notifications', 'Weekly digest'].map((name, idx) => (
          <Checkbox
            key={name}
            label={name}
            checked={items[idx]}
            onCheckedChange={(checked) =>
              setItems((prev) => prev.map((v, i) => (i === idx ? checked : v)))
            }
          />
        ))}
      </div>
    </div>
  );
}

export const docs: docsData[] = [
  {
    title: 'Indeterminate Parent Group',
    desc: 'Sets the native DOM indeterminate property when only a subset of children is checked.',
    snippet: <SelectAllDemo />,
    code: `
import { useState } from 'react';
import { Checkbox } from 'kalki-ui/checkbox';

export function NotificationCheckboxes() {
  const [items, setItems] = useState([true, false, true]);
  const allChecked = items.every(Boolean);
  const someChecked = items.some(Boolean) && !allChecked;

  return (
    <div className="space-y-2.5">
      <Checkbox
        label="Select all notifications"
        checked={allChecked}
        indeterminate={someChecked}
        onCheckedChange={(checked) => setItems([checked, checked, checked])}
      />
      <div className="ml-6 space-y-2 border-l pl-3.5">
        {['Email alerts', 'Push notifications', 'Weekly digest'].map((name, idx) => (
          <Checkbox
            key={name}
            label={name}
            checked={items[idx]}
            onCheckedChange={(checked) =>
              setItems((prev) => prev.map((v, i) => (i === idx ? checked : v)))
            }
          />
        ))}
      </div>
    </div>
  );
}
`,
  },
  {
    title: 'Variants & Sizes',
    desc: 'Semantic checked accents and three balanced dimensions.',
    snippet: (
      <div className="flex flex-wrap items-center gap-6">
        <Checkbox defaultChecked variant="primary" size="sm" label="Primary sm" />
        <Checkbox defaultChecked variant="success" size="md" label="Success md" />
        <Checkbox defaultChecked variant="danger" size="lg" label="Danger lg" />
      </div>
    ),
    code: `
<Checkbox defaultChecked variant="primary" size="sm" label="Primary sm" />
<Checkbox defaultChecked variant="success" size="md" label="Success md" />
<Checkbox defaultChecked variant="danger" size="lg" label="Danger lg" />
`,
  },
  {
    title: 'Descriptions & States',
    desc: 'Accessible helper text linked via aria-describedby, plus invalid and disabled states.',
    snippet: (
      <div className="space-y-3 text-left">
        <Checkbox
          defaultChecked
          label="Remember this device"
          description="Keep me signed in for 30 days on this browser."
        />
        <Checkbox invalid label="I accept the terms of service" />
        <Checkbox disabled defaultChecked label="Required security updates" />
      </div>
    ),
    code: `
<Checkbox
  defaultChecked
  label="Remember this device"
  description="Keep me signed in for 30 days on this browser."
/>
<Checkbox invalid label="I accept the terms of service" />
<Checkbox disabled defaultChecked label="Required security updates" />
`,
  },
];

export const columns = ['Name', 'Type', 'Default', 'Description'];
export const rows = [
  ['size', '"sm" | "md" | "lg"', '"md"', 'Controls checkbox box and label sizing.'],
  ['variant', '"primary" | "success" | "danger"', '"primary"', 'Accent color for checked and indeterminate states.'],
  ['indeterminate', 'boolean', 'false', 'Displays the indeterminate dash via the native DOM property.'],
  ['invalid', 'boolean', 'false', 'Applies danger border and sets aria-invalid="true".'],
  ['label', 'ReactNode', 'undefined', 'Visible label positioned after the checkbox.'],
  ['description', 'ReactNode', 'undefined', 'Helper text automatically wired with aria-describedby.'],
  ['onCheckedChange', '(checked: boolean) => void', 'undefined', 'Convenience callback receiving the next boolean state.'],
];
