import { useState } from 'react';
import { Lock, Mail, User } from 'lucide-react';
import {
  Alert,
  AlertBody,
  AlertHeader,
  Button,
  Checkbox,
  FieldLegend,
  FieldSet,
  Form,
  FormField,
  Input,
  JsonViewer,
  RadioGroup,
  RadioGroupItem,
  Select,
  Slider,
  Switch,
  Textarea,
} from 'kalki-ui';
import { docsData } from '@/types/docsData';

function CompleteProfileForm() {
  const [errors, setErrors] = useState<{ email?: string; password?: string; terms?: string }>({});
  const [submitted, setSubmitted] = useState<Record<string, string> | null>(null);
  const [plan, setPlan] = useState('pro');
  const [seatLimit, setSeatLimit] = useState(12);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const email = String(data.get('email') ?? '').trim();
    const password = String(data.get('password') ?? '');
    const terms = data.get('terms') === 'accepted';

    const nextErrors: typeof errors = {};
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Enter an email address in the format you@example.com.';
    }
    if (password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters long.';
    }
    if (!terms) {
      nextErrors.terms = 'Please accept the terms of service to continue.';
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const firstKey = Object.keys(nextErrors)[0];
      form.querySelector<HTMLElement>(`[name="${firstKey}"]`)?.focus();
      setSubmitted(null);
      return;
    }

    const payload: Record<string, string> = {};
    data.forEach((value, key) => {
      payload[key] = key === 'password' ? '••••••••' : String(value);
    });
    payload.seatLimit = String(seatLimit);
    setSubmitted(payload);
  };

  return (
    <div className="w-full max-w-2xl space-y-5 text-left">
      <Form
        noValidate
        onSubmit={handleSubmit}
        onReset={() => {
          setErrors({});
          setSubmitted(null);
          setPlan('pro');
          setSeatLimit(12);
        }}
        className="rounded-2xl border border-border/85 bg-card p-5 shadow-sm sm:p-6"
      >
        <FieldSet>
          <FieldLegend>Account details</FieldLegend>
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField required>
              <FormField.Label>Full name</FormField.Label>
              <Input
                name="fullName"
                autoComplete="name"
                placeholder="Ada Lovelace"
                leftElement={<User className="size-3.5" />}
                clearable
              />
            </FormField>

            <FormField required invalid={Boolean(errors.email)}>
              <FormField.Label>Work email</FormField.Label>
              <FormField.Description>Format: you@company.com</FormField.Description>
              <Input
                name="email"
                type="email"
                autoComplete="email"
                placeholder="ada@company.com"
                leftElement={<Mail className="size-3.5" />}
                onChange={() => {
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
              />
              <FormField.Error>{errors.email}</FormField.Error>
            </FormField>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField required invalid={Boolean(errors.password)}>
              <FormField.Label>Password</FormField.Label>
              <FormField.Description>Minimum 8 characters.</FormField.Description>
              <Input
                name="password"
                type="password"
                autoComplete="new-password"
                placeholder="Create a strong password"
                leftElement={<Lock className="size-3.5" />}
                onChange={() => {
                  if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
                }}
              />
              <FormField.Error>{errors.password}</FormField.Error>
            </FormField>

            <FormField>
              <FormField.Label>Primary role</FormField.Label>
              <FormField.Description>Used to tailor workspace defaults.</FormField.Description>
              <Select
                name="role"
                defaultValue="engineering"
                options={[
                  { value: 'engineering', label: 'Engineering' },
                  { value: 'design', label: 'Product Design' },
                  { value: 'product', label: 'Product Management' },
                  { value: 'founder', label: 'Founder / Exec' },
                ]}
              />
            </FormField>
          </div>

          <FormField>
            <FormField.Label optional>Short bio</FormField.Label>
            <Textarea
              name="bio"
              autoResize
              showCount
              maxLength={160}
              placeholder="Tell your team what you are working on…"
            />
          </FormField>
        </FieldSet>

        <RadioGroup
          name="plan"
          label="Workspace plan"
          variant="card"
          orientation="horizontal"
          value={plan}
          onValueChange={setPlan}
          className="[&>div]:grid [&>div]:sm:grid-cols-2"
        >
          <RadioGroupItem value="starter" label="Starter · Free" description="Up to 5 seats & core components." />
          <RadioGroupItem value="pro" label="Pro · $29/mo" description="Unlimited blocks, SSO & audit logs." />
        </RadioGroup>

        <Slider
          name="seatLimit"
          label="Team seats"
          min={1}
          max={50}
          value={seatLimit}
          onValueChange={setSeatLimit}
          showValue
          formatValue={(v) => `${v} seats`}
        />

        <div className="space-y-0 rounded-xl border border-border/80 bg-muted/20 px-4">
          <div className="py-3">
            <Switch
              name="weeklyDigest"
              value="on"
              defaultChecked
              labelPosition="start"
              label="Weekly digest"
              description="Get a Monday summary of team activity."
            />
          </div>
          <hr className="border-0 border-t border-border/75" />
          <div className="py-3">
            <Switch
              name="autoDeploy"
              value="on"
              variant="success"
              labelPosition="start"
              label="Automatic preview builds"
              description="Deploy every pull request automatically."
            />
          </div>
        </div>

        <FormField invalid={Boolean(errors.terms)}>
          <Checkbox
            name="terms"
            value="accepted"
            label="I agree to the terms of service and privacy policy"
            onCheckedChange={() => {
              if (errors.terms) setErrors((prev) => ({ ...prev, terms: undefined }));
            }}
          />
          <FormField.Error>{errors.terms}</FormField.Error>
        </FormField>

        <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-border/75 pt-4">
          <Button type="reset" variant="outline" size="md">
            Reset
          </Button>
          <Button type="submit" variant="primary" size="md">
            Save workspace settings
          </Button>
        </div>
      </Form>

      {submitted ? (
        <Alert variant="success">
          <AlertHeader>Settings validated &amp; submitted</AlertHeader>
          <AlertBody className="mt-2">
            <div className="overflow-x-auto rounded-lg border border-border/70 bg-card p-3 text-xs">
              <JsonViewer data={submitted} indentation={2} />
            </div>
          </AlertBody>
        </Alert>
      ) : null}
    </div>
  );
}

export const docs: docsData[] = [
  {
    level: 'basic',
    title: 'Quick Newsletter Subscribe Form',
    desc: 'Minimal Form with semantic FormField label, native email input, and submit action.',
    snippet: (
      <Form onSubmit={(e) => e.preventDefault()} className="flex w-full max-w-sm flex-col gap-3 rounded-xl border border-border bg-card p-4 text-left">
        <FormField required>
          <FormField.Label>Email address</FormField.Label>
          <Input name="newsletter" type="email" placeholder="you@company.com" leftElement={<Mail className="size-3.5" />} />
        </FormField>
        <Button type="submit" variant="primary" size="sm">Subscribe</Button>
      </Form>
    ),
    code: `import { Button, Form, FormField, Input } from 'kalki-ui';\n\n<Form onSubmit={handleSubscribe}>\n  <FormField required>\n    <FormField.Label>Email address</FormField.Label>\n    <Input name="newsletter" type="email" placeholder="you@company.com" />\n  </FormField>\n  <Button type="submit" variant="primary">Subscribe</Button>\n</Form>`,
  },
  {
    level: 'medium',
    title: 'Support Contact Card with Role Select',
    desc: 'Pair inputs, select menus, and auto-resizing textareas for structured user inquiries.',
    snippet: (
      <Form onSubmit={(e) => e.preventDefault()} className="w-full max-w-md space-y-3 rounded-xl border border-border bg-card p-4 text-left">
        <FormField required>
          <FormField.Label>Topic</FormField.Label>
          <Select name="topic" defaultValue="billing" options={[{ value: 'billing', label: 'Billing' }, { value: 'tech', label: 'Technical Support' }]} />
        </FormField>
        <FormField required>
          <FormField.Label>Message</FormField.Label>
          <Textarea name="msg" autoResize placeholder="Describe how we can help…" />
        </FormField>
        <Button type="submit" variant="primary" size="sm">Send request</Button>
      </Form>
    ),
    code: `<Form onSubmit={handleSupport}>\n  <FormField required><FormField.Label>Topic</FormField.Label><Select name="topic" options={topics} /></FormField>\n  <FormField required><FormField.Label>Message</FormField.Label><Textarea name="msg" autoResize /></FormField>\n  <Button type="submit">Send request</Button>\n</Form>`,
  },
  {
    level: 'advanced',
    title: 'Complete Workspace Settings Form',
    desc: 'Combines Form, FieldSet, FormField, Input, Select, Textarea, RadioGroup cards, Slider, Switch, and Checkbox with accessible validation, focus-on-first-error, and reset handling.',
    snippet: <CompleteProfileForm />,
    code: `
import {
  Button, Checkbox, FieldLegend, FieldSet, Form, FormField,
  Input, RadioGroup, RadioGroupItem, Select, Slider, Switch, Textarea,
} from 'kalki-ui';

<Form onSubmit={handleSubmit}>
  <FieldSet>
    <FieldLegend>Account details</FieldLegend>
    <FormField required invalid={Boolean(errors.email)}>
      <FormField.Label>Work email</FormField.Label>
      <FormField.Description>Format: you@company.com</FormField.Description>
      <Input name="email" type="email" autoComplete="email" />
      <FormField.Error>{errors.email}</FormField.Error>
    </FormField>
    <FormField>
      <FormField.Label>Primary role</FormField.Label>
      <Select name="role" options={[{ value: 'engineering', label: 'Engineering' }]} />
    </FormField>
    <FormField>
      <FormField.Label optional>Short bio</FormField.Label>
      <Textarea name="bio" autoResize showCount maxLength={160} />
    </FormField>
  </FieldSet>
  <RadioGroup name="plan" label="Workspace plan" variant="card" defaultValue="pro">
    <RadioGroupItem value="starter" label="Starter" description="Up to 5 seats." />
    <RadioGroupItem value="pro" label="Pro" description="Unlimited seats & SSO." />
  </RadioGroup>
  <Slider name="seatLimit" label="Team seats" min={1} max={50} showValue formatValue={(v) => \`\${v} seats\`} />
  <Switch name="weeklyDigest" defaultChecked labelPosition="start" label="Weekly digest" />
  <Checkbox name="terms" label="I agree to the terms of service" />
  <Button type="reset" variant="outline">Reset</Button>
  <Button type="submit" variant="primary">Save workspace settings</Button>
</Form>
`,
  },
];

export const columns = ['Name', 'Type', 'Default', 'Description'];
export const formRows = [
  ['syncAriaValidation', 'boolean', 'true', 'Syncs aria-invalid, dynamic error descriptions, live announcements, and reset cleanup automatically.'],
];
export const fieldRows = [
  ['id', 'string', 'auto-id', 'Explicit ID forwarded to the nested control and FormField.Label htmlFor.'],
  ['invalid', 'boolean', 'false', 'Marks field invalid, renders FormField.Error, and sets aria-invalid="true".'],
  ['required', 'boolean', 'false', 'Marks field required and adds a semantic asterisk to FormField.Label.'],
  ['disabled', 'boolean', 'false', 'Disables label styling and forwards disabled to the direct control child.'],
];
export const errorRows = [
  ['forceMount', 'boolean', 'false', 'Renders error markup even when FormField invalid is false (e.g. CSS :user-invalid workflows).'],
];
