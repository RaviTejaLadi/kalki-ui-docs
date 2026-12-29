import { Switch } from 'kalki-ui';
import { docsData } from '@/types/docsData';

export const docs: docsData[] = [
  {
    title: 'Settings Panel Pattern',
    desc: 'Use labelPosition="start" inside grouped surfaces for authentic macOS System Settings rows.',
    snippet: (
      <div className="w-full max-w-md rounded-xl border border-border/80 bg-card px-4 shadow-sm">
        <div className="py-3">
          <Switch
            labelPosition="start"
            defaultChecked
            label="Automatic updates"
            description="Download and install minor releases automatically."
          />
        </div>
        <hr className="border-0 border-t border-border/75" />
        <div className="py-3">
          <Switch
            labelPosition="start"
            defaultChecked
            variant="success"
            label="Two-factor authentication"
            description="Require an authenticator code on sign-in."
          />
        </div>
        <hr className="border-0 border-t border-border/75" />
        <div className="py-3">
          <Switch
            labelPosition="start"
            variant="danger"
            label="Maintenance mode"
            description="Temporarily pause incoming API traffic."
          />
        </div>
      </div>
    ),
    code: `
import { Switch } from 'kalki-ui/switch';

<div className="divide-y rounded-xl border bg-card px-4">
  <div className="py-3">
    <Switch labelPosition="start" defaultChecked label="Automatic updates" description="Download minor releases automatically." />
  </div>
  <div className="py-3">
    <Switch labelPosition="start" defaultChecked variant="success" label="Two-factor authentication" />
  </div>
  <div className="py-3">
    <Switch labelPosition="start" variant="danger" label="Maintenance mode" />
  </div>
</div>
`,
  },
  {
    title: 'Sizes & States',
    desc: 'Three pill track sizes plus disabled state.',
    snippet: (
      <div className="flex flex-wrap items-center gap-6">
        <Switch size="sm" defaultChecked label="Small" />
        <Switch size="md" defaultChecked label="Medium" />
        <Switch size="lg" defaultChecked label="Large" />
        <Switch size="md" disabled label="Disabled" />
      </div>
    ),
    code: `
<Switch size="sm" defaultChecked label="Small" />
<Switch size="md" defaultChecked label="Medium" />
<Switch size="lg" defaultChecked label="Large" />
<Switch size="md" disabled label="Disabled" />
`,
  },
  {
    level: 'advanced',
    title: 'Feature Flag Release Controls',
    desc: 'Group switches inside an engineering console with semantic danger/success feedback.',
    snippet: (
      <div className="w-full max-w-md space-y-2 rounded-xl border border-border bg-card p-4 text-left">
        <div className="flex items-center justify-between text-xs font-semibold">
          <span>Production Flags</span>
          <span className="font-mono text-[10px] text-muted-foreground">ENV: prod</span>
        </div>
        <Switch labelPosition="start" variant="success" defaultChecked label="Edge Caching" description="Cache HTML at 34 global PoPs." />
        <Switch labelPosition="start" variant="danger" label="Strict Rate Limit" description="Cap unauthenticated calls at 60 req/min." />
      </div>
    ),
    code: `<Switch labelPosition="start" variant="success" checked={flags.edgeCache} onCheckedChange={toggle('edgeCache')} label="Edge Caching" />`,
  },
];

export const columns = ['Name', 'Type', 'Default', 'Description'];
export const rows = [
  ['size', '"sm" | "md" | "lg"', '"md"', 'Controls pill track and thumb dimensions.'],
  ['variant', '"primary" | "success" | "danger"', '"primary"', 'Track accent color when switched on.'],
  ['labelPosition', '"end" | "start"', '"end"', 'Places label after or before the switch (full-width justified when "start").'],
  ['label', 'ReactNode', 'undefined', 'Visible label paired with the switch input.'],
  ['description', 'ReactNode', 'undefined', 'Helper description linked with aria-describedby.'],
  ['invalid', 'boolean', 'false', 'Applies danger border and sets aria-invalid="true".'],
  ['onCheckedChange', '(checked: boolean) => void', 'undefined', 'Convenience callback receiving the next boolean state.'],
];
