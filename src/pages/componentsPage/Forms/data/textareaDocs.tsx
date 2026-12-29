import { Textarea } from 'kalki-ui';
import { docsData } from '@/types/docsData';

export const docs: docsData[] = [
  {
    title: 'Variants & Sizes',
    desc: 'Consistent surface variants matching Input and Select.',
    snippet: (
      <div className="grid w-full max-w-md gap-3">
        <Textarea variant="default" size="sm" placeholder="Default small textarea…" aria-label="Default textarea" />
        <Textarea variant="filled" size="md" placeholder="Filled medium textarea…" aria-label="Filled textarea" />
        <Textarea variant="ghost" size="lg" placeholder="Ghost large textarea…" aria-label="Ghost textarea" />
      </div>
    ),
    code: `
import { Textarea } from 'kalki-ui/textarea';

<div className="grid gap-3">
  <Textarea variant="default" size="sm" placeholder="Default small…" />
  <Textarea variant="filled" size="md" placeholder="Filled medium…" />
  <Textarea variant="ghost" size="lg" placeholder="Ghost large…" />
</div>
`,
  },
  {
    title: 'Character Count & Auto-Resize',
    desc: 'Grows vertically with content while keeping native resize-y available.',
    snippet: (
      <div className="w-full max-w-md">
        <Textarea
          autoResize
          showCount
          maxLength={160}
          defaultValue="Built with native textarea semantics, macOS surface tokens, and live character counting."
          aria-label="Release summary"
        />
      </div>
    ),
    code: `
import { Textarea } from 'kalki-ui/textarea';

<Textarea
  autoResize
  showCount
  maxLength={160}
  placeholder="Write a concise summary…"
/>
`,
  },
  {
    title: 'Invalid & Disabled',
    desc: 'Error styling and non-interactive states.',
    snippet: (
      <div className="grid w-full max-w-md gap-3">
        <Textarea invalid defaultValue="Too short" aria-label="Invalid textarea" />
        <Textarea disabled defaultValue="Disabled notes field." aria-label="Disabled textarea" />
      </div>
    ),
    code: `
<Textarea invalid defaultValue="Too short" />
<Textarea disabled defaultValue="Disabled notes field." />
`,
  },
];

export const columns = ['Name', 'Type', 'Default', 'Description'];
export const rows = [
  ['variant', '"default" | "filled" | "ghost"', '"default"', 'Surface style variant of the textarea.'],
  ['size', '"sm" | "md" | "lg"', '"md"', 'Controls minimum height, padding, and font size.'],
  ['invalid', 'boolean', 'false', 'Applies danger styling and sets aria-invalid="true".'],
  ['autoResize', 'boolean', 'false', 'Automatically adjusts height to match content while staying resizable.'],
  ['showCount', 'boolean', 'false', 'Displays a live character counter below the field (with maxLength cap when set).'],
];
