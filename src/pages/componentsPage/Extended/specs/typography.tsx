import React, { useState } from 'react';
import { Blockquote, Mark } from 'kalki-ui';
import PlaygroundShell, { CheckboxGrid, OptionGroup } from '@/components/playground/PlaygroundShell';
import type { DedicatedSpec } from '../DedicatedDocPage';

const BlockquotePlayground: React.FC = () => {
  const [variant, setVariant] = useState<'default' | 'neutral' | 'success' | 'warning' | 'danger'>('default');
  const [withCite, setWithCite] = useState(true);
  const code = `<Blockquote variant="${variant}"${withCite ? ' cite="Dieter Rams"' : ''}>\n  Good design is as little design as possible. Less, but better.\n</Blockquote>`;
  return (
    <PlaygroundShell
      preview={
        <div className="w-full max-w-md">
          <Blockquote variant={variant} cite={withCite ? 'Dieter Rams' : undefined}>
            Good design is as little design as possible. Less, but better.
          </Blockquote>
        </div>
      }
      controls={
        <>
          <OptionGroup label="Variant" options={['default', 'neutral', 'success', 'warning', 'danger'] as const} value={variant} onChange={setVariant} />
          <CheckboxGrid options={[{ label: 'Show Citation', checked: withCite, onChange: setWithCite }]} />
        </>
      }
      code={code}
    />
  );
};

const MarkPlayground: React.FC = () => {
  const [variant, setVariant] = useState<'warning' | 'primary' | 'success' | 'danger' | 'neutral'>('warning');
  const code = `<p>\n  Highlight <Mark variant="${variant}">important tokens</Mark> inline inside prose.\n</p>`;
  return (
    <PlaygroundShell
      preview={
        <p className="text-sm text-foreground">
          Highlight <Mark variant={variant}>important tokens</Mark> inline inside prose.
        </p>
      }
      controls={<OptionGroup label="Variant" options={['warning', 'primary', 'success', 'danger', 'neutral'] as const} value={variant} onChange={setVariant} />}
      code={code}
    />
  );
};

export const typographySpecs: Record<string, DedicatedSpec> = {
  blockquote: {
    name: 'Blockquote',
    title: 'Blockquote',
    entry: 'blockquote',
    description: 'Editorial callout quote featuring an accent rule, optional citation line, and semantic variants.',
    playground: <BlockquotePlayground />,
    docs: [
      {
        level: 'basic',
        title: 'Cited Editorial Quote',
        desc: 'Highlight a pull quote or principle inside articles and landing pages.',
        snippet: (
          <div className="w-full max-w-md">
            <Blockquote cite="Dieter Rams">Good design is as little design as possible.</Blockquote>
          </div>
        ),
        code: `import { Blockquote } from 'kalki-ui/blockquote';

<Blockquote cite="Dieter Rams">Good design is as little design as possible.</Blockquote>`,
      },
      {
        level: 'medium',
        title: 'Semantic Documentation Callouts',
        desc: 'Use neutral, success, warning, or danger quotes to differentiate editorial notes and alerts.',
        snippet: (
          <div className="grid w-full max-w-lg gap-3">
            <Blockquote variant="default" cite="Design Team">Keep visual hierarchy effortless.</Blockquote>
            <Blockquote variant="success" cite="QA Report">All accessibility checks passed.</Blockquote>
            <Blockquote variant="warning" cite="Migration Note">Publish package before independent docs deploy.</Blockquote>
          </div>
        ),
        code: `<Blockquote variant="success" cite="QA Report">All accessibility checks passed.</Blockquote>
<Blockquote variant="warning" cite="Migration Note">Verify CSS tokens after upgrade.</Blockquote>`,
      },
      {
        level: 'advanced',
        title: 'Case Study Customer Testimonial Card',
        desc: 'Embed a quote inside a structured editorial card with key outcome metrics.',
        snippet: (
          <div className="w-full max-w-lg rounded-2xl border border-border bg-card p-5">
            <Blockquote variant="default" cite="Elena Rostova · VP Engineering, Northstar">
              Adopting Kalki UI cut our design-system maintenance time in half while unifying light and dark surfaces across six internal tools.
            </Blockquote>
            <div className="mt-4 grid grid-cols-3 gap-2 border-t border-border/70 pt-3 text-center">
              <div><p className="text-sm font-bold text-foreground">52%</p><p className="text-[10px] text-muted-foreground">Faster ship</p></div>
              <div><p className="text-sm font-bold text-foreground">149</p><p className="text-[10px] text-muted-foreground">Components</p></div>
              <div><p className="text-sm font-bold text-foreground">AA</p><p className="text-[10px] text-muted-foreground">WCAG level</p></div>
            </div>
          </div>
        ),
        code: `<div className="rounded-2xl border border-border bg-card p-5">
  <Blockquote cite="Elena Rostova · VP Engineering">
    Adopting Kalki UI cut our maintenance time in half across six internal tools.
  </Blockquote>
  {/* Outcome KPI row */}
</div>`,
      },
    ],
  },
  mark: {
    name: 'Mark',
    title: 'Mark',
    entry: 'mark',
    description: 'Inline semantic <mark> element supporting soft tonal highlight palettes.',
    playground: <MarkPlayground />,
    docs: [
      {
        level: 'basic',
        title: 'Inline Search Term Highlight',
        desc: 'Draw attention to a single matching keyword inside body text.',
        snippet: (
          <p className="text-sm text-foreground">
            Found 4 results matching <Mark>macOS tokens</Mark> in your workspace.
          </p>
        ),
        code: `import { Mark } from 'kalki-ui/mark';

<p>Found 4 results matching <Mark>macOS tokens</Mark> in your workspace.</p>`,
      },
      {
        level: 'medium',
        title: 'Semantic Highlight Palette',
        desc: 'Highlight statuses, categories, and key terms cleanly across light and dark mode.',
        snippet: (
          <p className="max-w-md text-center text-sm leading-relaxed text-foreground">
            Supports <Mark>warning</Mark>, <Mark variant="primary">primary</Mark>,{' '}
            <Mark variant="success">success</Mark>, <Mark variant="danger">danger</Mark>, and{' '}
            <Mark variant="neutral">neutral</Mark> marks.
          </p>
        ),
        code: `<Mark>warning</Mark>
<Mark variant="primary">primary</Mark>
<Mark variant="success">success</Mark>
<Mark variant="danger">danger</Mark>`,
      },
      {
        level: 'advanced',
        title: 'Changelog Diff Summary Annotations',
        desc: 'Combine semantic marks inside release notes to emphasize breaking changes and additions.',
        snippet: (
          <div className="w-full max-w-md space-y-2 rounded-xl border border-border bg-card p-4 text-xs leading-relaxed text-foreground">
            <p><Mark variant="success">Added</Mark> 8-position placement to Tooltip and Popover.</p>
            <p><Mark variant="primary">Improved</Mark> hover-only scrollbars on ContentScrollable.</p>
            <p><Mark variant="danger">Removed</Mark> deprecated arrow prop from Popover.</p>
          </div>
        ),
        code: `<ul className="space-y-2 text-xs">
  <li><Mark variant="success">Added</Mark> 8-position placement to Tooltip & Popover.</li>
  <li><Mark variant="primary">Improved</Mark> hover-only scrollbars on ContentScrollable.</li>
  <li><Mark variant="danger">Removed</Mark> deprecated arrow prop from Popover.</li>
</ul>`,
      },
    ],
  },
};
