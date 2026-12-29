import { Input, Label } from 'kalki-ui';
import { docsData } from '@/types/docsData';

export const docs: docsData[] = [
  {
    level: 'basic',
    title: 'Semantic Label Pairing',
    desc: 'Link every form control cleanly with matching `htmlFor` and `id` attributes.',
    snippet: (
      <div className="grid w-full max-w-xs gap-1.5 text-left">
        <Label htmlFor="lbl-basic">Display name</Label>
        <Input id="lbl-basic" placeholder="Ada Lovelace" />
      </div>
    ),
    code: `import { Label, Input } from 'kalki-ui';\n\n<Label htmlFor="display-name">Display name</Label>\n<Input id="display-name" placeholder="Ada Lovelace" />`,
  },
  {
    level: 'medium',
    title: 'Required & Optional Indicators',
    desc: 'Pair semantic htmlFor/id labels with crisp required or optional cues.',
    snippet: (
      <div className="grid w-full max-w-xs gap-4 text-left">
        <div className="space-y-1.5">
          <Label htmlFor="lbl-name" required>
            Full name
          </Label>
          <Input id="lbl-name" required placeholder="Ada Lovelace" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="lbl-company" optional>
            Company
          </Label>
          <Input id="lbl-company" placeholder="Analytical Engine Labs" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="lbl-disabled" disabled>
            Workspace ID
          </Label>
          <Input id="lbl-disabled" disabled defaultValue="ws_01HQ..." />
        </div>
      </div>
    ),
    code: `
import { Label } from 'kalki-ui/label';
import { Input } from 'kalki-ui/input';

<div className="space-y-1.5">
  <Label htmlFor="full-name" required>Full name</Label>
  <Input id="full-name" required placeholder="Ada Lovelace" />
</div>
`,
  },
  {
    level: 'advanced',
    title: 'Multi-Size Settings Header Labels',
    desc: 'Align label typography scales (`sm`, `md`, `lg`) beside metadata badges and disabled read-only fields.',
    snippet: (
      <div className="w-full max-w-sm space-y-3 rounded-xl border border-border bg-card p-4 text-left">
        <div className="flex items-center justify-between"><Label htmlFor="lbl-api" size="sm" required>API Endpoint</Label><span className="font-mono text-[10px] text-muted-foreground">HTTPS</span></div>
        <Input id="lbl-api" size="sm" defaultValue="https://api.acme.dev/v2" />
        <Label htmlFor="lbl-org" size="lg" optional>Billing Entity</Label>
        <Input id="lbl-org" placeholder="Acme Inc." />
      </div>
    ),
    code: `<div className="flex items-center justify-between">\n  <Label htmlFor="api" size="sm" required>API Endpoint</Label>\n  <span className="text-[10px]">HTTPS</span>\n</div>\n<Input id="api" size="sm" />`,
  },
];

export const columns = ['Name', 'Type', 'Default', 'Description'];
export const rows = [
  ['size', '"sm" | "md" | "lg"', '"md"', 'Typography scale aligned with form controls.'],
  ['required', 'boolean', 'false', 'Displays a semantic red asterisk marked aria-hidden="true".'],
  ['optional', 'boolean', 'false', 'Displays a subtle "(Optional)" suffix when required is false.'],
  ['disabled', 'boolean', 'false', 'Applies disabled cursor and muted opacity.'],
];
