import { Mail } from 'lucide-react';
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

export const FormPreviews = {
  input: (
    <div className="w-full max-w-xs space-y-2">
      <Input leftElement={<Mail className="size-3.5" />} placeholder="you@example.com" clearable aria-label="Email" />
      <Input type="password" defaultValue="secret123" aria-label="Password" />
    </div>
  ),
  textarea: (
    <div className="w-full max-w-xs">
      <Textarea showCount maxLength={120} placeholder="Write feedback…" aria-label="Feedback" />
    </div>
  ),
  checkbox: (
    <div className="space-y-2 text-left">
      <Checkbox defaultChecked label="Email notifications" />
      <Checkbox indeterminate label="Partial selection" />
    </div>
  ),
  radioGroup: (
    <RadioGroup label="Billing" orientation="horizontal" defaultValue="annual">
      <RadioGroupItem value="monthly" label="Monthly" />
      <RadioGroupItem value="annual" label="Annual" />
    </RadioGroup>
  ),
  switch: (
    <div className="flex flex-wrap items-center gap-4">
      <Switch defaultChecked label="Enabled" />
      <Switch variant="success" defaultChecked label="Synced" />
    </div>
  ),
  select: (
    <div className="w-full max-w-xs">
      <Select
        aria-label="Select stack"
        defaultValue="react"
        options={[
          { value: 'react', label: 'React 19' },
          { value: 'next', label: 'Next.js' },
          { value: 'vite', label: 'Vite' },
        ]}
      />
    </div>
  ),
  slider: (
    <div className="w-full max-w-xs">
      <Slider label="Opacity" defaultValue={70} showValue formatValue={(v) => `${v}%`} />
    </div>
  ),
  label: (
    <div className="flex flex-col items-start gap-2">
      <Label required>Full name</Label>
      <Label optional>Middle name</Label>
    </div>
  ),
  form: (
    <div className="w-full max-w-xs space-y-2 text-left">
      <Label htmlFor="showcase-form-name" required>
        Workspace name
      </Label>
      <Input id="showcase-form-name" placeholder="Acme Studio" />
      <Checkbox defaultChecked label="Enable SSO" />
    </div>
  ),
};
