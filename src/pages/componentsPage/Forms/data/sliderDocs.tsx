import { Slider } from 'kalki-ui';
import { docsData } from '@/types/docsData';

export const docs: docsData[] = [
  {
    title: 'Variants & Formatted Readout',
    desc: 'Format both the visual value readout and the aria-valuetext exposed to screen readers.',
    snippet: (
      <div className="grid w-full max-w-sm gap-4">
        <Slider label="Master volume" defaultValue={72} showValue formatValue={(v) => `${v}%`} />
        <Slider label="Quality" variant="success" defaultValue={90} showValue formatValue={(v) => `${v}p`} />
        <Slider label="Thermal limit" variant="danger" min={40} max={100} step={5} defaultValue={80} showValue formatValue={(v) => `${v}°C`} />
      </div>
    ),
    code: `
import { Slider } from 'kalki-ui/slider';

<div className="grid gap-4">
  <Slider label="Master volume" defaultValue={72} showValue formatValue={(v) => \`\${v}%\`} />
  <Slider label="Quality" variant="success" defaultValue={90} showValue formatValue={(v) => \`\${v}p\`} />
  <Slider label="Thermal limit" variant="danger" min={40} max={100} step={5} defaultValue={80} showValue formatValue={(v) => \`\${v}°C\`} />
</div>
`,
  },
  {
    title: 'Sizes & Disabled',
    desc: 'Three track/thumb presets plus disabled styling.',
    snippet: (
      <div className="grid w-full max-w-sm gap-4">
        <Slider label="Small" size="sm" defaultValue={30} />
        <Slider label="Medium" size="md" defaultValue={55} />
        <Slider label="Large" size="lg" defaultValue={80} />
        <Slider label="Disabled" disabled defaultValue={45} showValue />
      </div>
    ),
    code: `
<Slider label="Small" size="sm" defaultValue={30} />
<Slider label="Medium" size="md" defaultValue={55} />
<Slider label="Large" size="lg" defaultValue={80} />
<Slider label="Disabled" disabled defaultValue={45} showValue />
`,
  },
  {
    level: 'advanced',
    title: 'Audio Mixer Console Strip',
    desc: 'Combine multiple formatted sliders inside a dark/light calibrated studio card.',
    snippet: (
      <div className="w-full max-w-sm space-y-3 rounded-xl border border-border bg-card p-4 text-left">
        <p className="text-xs font-semibold">Output Levels</p>
        <Slider label="Vocals" size="sm" defaultValue={78} showValue formatValue={(v) => `${v - 100} dB`} />
        <Slider label="Instruments" size="sm" variant="success" defaultValue={64} showValue formatValue={(v) => `${v - 100} dB`} />
        <Slider label="Limiter" size="sm" variant="danger" defaultValue={92} showValue formatValue={(v) => `${v}%`} />
      </div>
    ),
    code: `<Slider label="Vocals" size="sm" value={vocals} onValueChange={setVocals} showValue formatValue={(v) => \`\${v - 100} dB\`} />`,
  },
];

export const columns = ['Name', 'Type', 'Default', 'Description'];
export const rows = [
  ['size', '"sm" | "md" | "lg"', '"md"', 'Controls track thickness and thumb diameter.'],
  ['variant', '"primary" | "success" | "danger"', '"primary"', 'Active track fill color.'],
  ['label', 'ReactNode', 'undefined', 'Visible label positioned above the slider track.'],
  ['showValue', 'boolean', 'false', 'Displays the formatted current value next to the label.'],
  ['formatValue', '(value: number) => string', 'String', 'Formats both the visible readout and aria-valuetext.'],
  ['onValueChange', '(value: number) => void', 'undefined', 'Convenience callback emitting the numeric value.'],
];
