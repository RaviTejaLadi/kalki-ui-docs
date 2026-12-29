import React, { useState } from 'react';
import { Bold, Italic, Underline } from 'lucide-react';
import { Collapse, Divider, Marquee, Toolbar } from 'kalki-ui';
import PlaygroundShell, { CheckboxGrid, OptionGroup } from '@/components/playground/PlaygroundShell';
import type { DedicatedSpec } from '../DedicatedDocPage';

const CollapsePlayground: React.FC = () => {
  const [open, setOpen] = useState(true);
  const [animateOpacity, setAnimateOpacity] = useState(true);
  const code = `<Collapse in={${open}} animateOpacity={${animateOpacity}}>\n  <div>Expandable disclosure content</div>\n</Collapse>`;
  return (
    <PlaygroundShell
      preview={
        <div className="w-full max-w-sm space-y-2">
          <button type="button" onClick={() => setOpen((o) => !o)} className="rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium shadow-sm">
            {open ? 'Collapse' : 'Expand'}
          </button>
          <Collapse in={open} animateOpacity={animateOpacity}>
            <div className="rounded-lg border border-border bg-card p-3 text-xs text-muted-foreground">
              Smooth CSS grid-rows disclosure marking hidden content inert.
            </div>
          </Collapse>
        </div>
      }
      controls={
        <CheckboxGrid
          options={[
            { label: 'Expanded (in)', checked: open, onChange: setOpen },
            { label: 'Animate Opacity', checked: animateOpacity, onChange: setAnimateOpacity },
          ]}
        />
      }
      code={code}
    />
  );
};

const DividerPlayground: React.FC = () => {
  const [variant, setVariant] = useState<'solid' | 'dashed' | 'dotted'>('dashed');
  const [labelPos, setLabelPos] = useState<'left' | 'center' | 'right'>('center');
  const [withLabel, setWithLabel] = useState(true);
  const code = `<Divider variant="${variant}"${withLabel ? ` label="Or continue with" labelPosition="${labelPos}"` : ''} />`;
  return (
    <PlaygroundShell
      preview={
        <div className="w-full max-w-md">
          <Divider variant={variant} label={withLabel ? 'Or continue with' : undefined} labelPosition={labelPos} />
        </div>
      }
      controls={
        <>
          <OptionGroup label="Variant" options={['solid', 'dashed', 'dotted'] as const} value={variant} onChange={setVariant} />
          <OptionGroup label="Label Position" options={['left', 'center', 'right'] as const} value={labelPos} onChange={setLabelPos} />
          <CheckboxGrid options={[{ label: 'Show Label', checked: withLabel, onChange: setWithLabel }]} />
        </>
      }
      code={code}
    />
  );
};

const MarqueePlayground: React.FC = () => {
  const [direction, setDirection] = useState<'left' | 'right'>('left');
  const [pauseOnHover, setPauseOnHover] = useState(true);
  const [fadeEdges, setFadeEdges] = useState(true);
  const code = `<Marquee direction="${direction}" pauseOnHover={${pauseOnHover}} fadeEdges={${fadeEdges}} duration={18}>\n  <span>React 19</span>\n  <span>TypeScript</span>\n  <span>Tailwind</span>\n</Marquee>`;
  return (
    <PlaygroundShell
      preview={
        <div className="w-full max-w-lg">
          <Marquee direction={direction} pauseOnHover={pauseOnHover} fadeEdges={fadeEdges} duration={18}>
            {['React 19', 'TypeScript', 'Tailwind v4', 'Zero Deps', 'WCAG AA'].map((tag) => (
              <span key={tag} className="rounded-full border border-border bg-card px-3 py-1 text-xs font-medium shadow-sm">
                {tag}
              </span>
            ))}
          </Marquee>
        </div>
      }
      controls={
        <>
          <OptionGroup label="Direction" options={['left', 'right'] as const} value={direction} onChange={setDirection} />
          <CheckboxGrid
            options={[
              { label: 'Pause on Hover', checked: pauseOnHover, onChange: setPauseOnHover },
              { label: 'Fade Edges', checked: fadeEdges, onChange: setFadeEdges },
            ]}
          />
        </>
      }
      code={code}
    />
  );
};

const ToolbarPlayground: React.FC = () => {
  const code = `<Toolbar>\n  <Toolbar.Group>\n    <button aria-label="Bold"><Bold size={14} /></button>\n    <button aria-label="Italic"><Italic size={14} /></button>\n  </Toolbar.Group>\n  <Toolbar.Separator />\n  <span>Normal text</span>\n</Toolbar>`;
  return (
    <PlaygroundShell
      preview={
        <Toolbar>
          <Toolbar.Group>
            <button type="button" aria-label="Bold" className="rounded p-1.5 hover:bg-muted"><Bold size={14} /></button>
            <button type="button" aria-label="Italic" className="rounded p-1.5 hover:bg-muted"><Italic size={14} /></button>
            <button type="button" aria-label="Underline" className="rounded p-1.5 hover:bg-muted"><Underline size={14} /></button>
          </Toolbar.Group>
          <Toolbar.Separator />
          <span className="px-2 text-xs text-muted-foreground">Body Text</span>
        </Toolbar>
      }
      controls={<p className="text-xs text-muted-foreground">Grouped editor and formatting action bar.</p>}
      code={code}
    />
  );
};

export const miscSpecs: Record<string, DedicatedSpec> = {
  collapse: {
    name: 'Collapse',
    title: 'Collapse',
    entry: 'collapse',
    description: 'Smooth CSS grid-row disclosure container marking hidden content inert.',
    playground: <CollapsePlayground />,
    docs: [
      {
        level: 'basic',
        title: 'Simple Disclosure Panel',
        desc: 'Toggle height smoothly without JS layout measurements.',
        snippet: <Collapse in><div className="rounded-lg border border-border bg-card p-3 text-xs">Expanded panel content</div></Collapse>,
        code: `import { Collapse } from 'kalki-ui/collapse';\n\n<Collapse in={opened}><div>Content</div></Collapse>`,
      },
      {
        level: 'medium',
        title: 'Settings Advanced Options Drawer',
        desc: 'Reveal secondary form settings only when users opt in.',
        snippet: (
          <div className="w-full max-w-sm rounded-xl border border-border bg-card p-4">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span>Webhook Options</span>
              <span className="text-muted-foreground">Expanded</span>
            </div>
            <Collapse in>
              <div className="mt-3 space-y-2 border-t border-border/70 pt-3 text-xs text-muted-foreground">
                <p>Retry policy: Exponential backoff (3 attempts)</p>
                <p>Signing header: <code className="docs-inline-code">X-Kalki-Signature</code></p>
              </div>
            </Collapse>
          </div>
        ),
        code: `<Collapse in={showAdvanced}>\n  <div className="mt-3 space-y-2 border-t pt-3 text-xs">\n    <p>Retry policy: Exponential backoff</p>\n  </div>\n</Collapse>`,
      },
      {
        level: 'advanced',
        title: 'Invoice Line-Item Details Expansion',
        desc: 'Expand tax breakdowns and transaction metadata smoothly beneath a billing summary row.',
        snippet: (
          <div className="w-full max-w-md rounded-xl border border-border bg-card p-4 text-xs">
            <div className="flex items-center justify-between font-semibold">
              <span>Invoice #INV-2048</span>
              <span className="font-mono">$288.00</span>
            </div>
            <Collapse in animateOpacity>
              <div className="mt-3 grid grid-cols-2 gap-1.5 rounded-lg bg-muted/40 p-3 text-[11px] text-muted-foreground">
                <span>Pro Team (6 seats)</span><span className="text-right font-mono text-foreground">$240.00</span>
                <span>Estimated Tax (20%)</span><span className="text-right font-mono text-foreground">$48.00</span>
              </div>
            </Collapse>
          </div>
        ),
        code: `<Collapse in={expandedId === invoice.id} animateOpacity>\n  <TaxBreakdown items={invoice.lines} />\n</Collapse>`,
      },
    ],
  },
  divider: {
    name: 'Divider',
    title: 'Divider',
    entry: 'divider',
    description: 'Hairline separator supporting solid, dashed, dotted strokes, orientations, and labels.',
    playground: <DividerPlayground />,
    docs: [
      {
        level: 'basic',
        title: 'Strokes & Section Labels',
        desc: 'Use left, center, or right label alignments across solid, dashed, or dotted strokes.',
        snippet: <div className="w-full max-w-md space-y-4"><Divider /><Divider variant="dashed" label="Section" /><Divider variant="dotted" label="End" labelPosition="right" /></div>,
        code: `import { Divider } from 'kalki-ui/divider';\n\n<Divider variant="dashed" label="Section" />`,
      },
      {
        level: 'medium',
        title: 'Authentication Form Separator',
        desc: 'Separate OAuth providers cleanly from email/password login fields.',
        snippet: (
          <div className="w-full max-w-xs space-y-3 rounded-xl border border-border bg-card p-4 text-center text-xs">
            <div className="rounded-lg border border-border py-1.5 font-medium">Continue with GitHub</div>
            <Divider label="or continue with email" />
            <div className="rounded-lg border border-border bg-muted/35 py-1.5 text-muted-foreground">name@company.com</div>
          </div>
        ),
        code: `<button>Continue with GitHub</button>\n<Divider label="or continue with email" />\n<input type="email" placeholder="name@company.com" />`,
      },
      {
        level: 'advanced',
        title: 'Timeline Day Grouping Headers',
        desc: 'Insert crisp left-aligned date dividers inside activity feeds and chat transcripts.',
        snippet: (
          <div className="w-full max-w-md space-y-3 text-xs">
            <Divider label="Today · Dec 29" labelPosition="left" />
            <p className="text-muted-foreground">Deployed v3.3.0 to production edge nodes.</p>
            <Divider variant="dashed" label="Yesterday" labelPosition="left" />
            <p className="text-muted-foreground">Completed visual QA across 15 components.</p>
          </div>
        ),
        code: `<Divider label="Today · Dec 29" labelPosition="left" />\n{todayEvents.map((ev) => <EventRow key={ev.id} {...ev} />)}`,
      },
    ],
  },
  marquee: {
    name: 'Marquee',
    title: 'Marquee',
    entry: 'marquee',
    description: 'Continuous horizontal/vertical ticker with WCAG 2.2.2 Pause/Play toggle and reduced-motion safety.',
    playground: <MarqueePlayground />,
    docs: [
      {
        level: 'basic',
        title: 'Partner Badge Strip',
        desc: 'Scroll badges smoothly with edge fade masks.',
        snippet: <div className="w-full max-w-md"><Marquee duration={20}>{['Acme', 'Globex', 'Initech', 'Soylent'].map((x) => <span key={x} className="rounded-md border border-border bg-card px-3 py-1 text-xs">{x}</span>)}</Marquee></div>,
        code: `import { Marquee } from 'kalki-ui/marquee';\n\n<Marquee duration={20}>{items}</Marquee>`,
      },
      {
        level: 'medium',
        title: 'Reverse Direction Capability Ticker',
        desc: 'Stack dual opposite-direction tracks for landing page social proof.',
        snippet: (
          <div className="w-full max-w-md space-y-2">
            <Marquee direction="left" duration={22} pauseOnHover fadeEdges>{['TypeScript', 'Vite', 'Tailwind', 'WCAG AA'].map((x) => <span key={x} className="rounded-full border border-border bg-card px-3 py-1 text-xs font-medium">{x}</span>)}</Marquee>
            <Marquee direction="right" duration={26} pauseOnHover fadeEdges>{['Dark Mode', 'Tree-Shaken', 'Compound API', 'SSR Safe'].map((x) => <span key={x} className="rounded-full border border-border bg-muted/60 px-3 py-1 text-xs font-medium">{x}</span>)}</Marquee>
          </div>
        ),
        code: `<Marquee direction="left" duration={22} pauseOnHover fadeEdges>{rowOne}</Marquee>\n<Marquee direction="right" duration={26} pauseOnHover fadeEdges>{rowTwo}</Marquee>`,
      },
      {
        level: 'advanced',
        title: 'Live Market / Status Headline Ribbon',
        desc: 'Pair monospace metric chips inside a compact ticker ribbon honoring reduced-motion settings.',
        snippet: (
          <div className="w-full max-w-lg rounded-xl border border-border bg-card py-2">
            <Marquee duration={24} pauseOnHover fadeEdges>
              {['API 99.99%', 'CDN 14ms', 'Builds 1,240/hr', 'Regions 34'].map((stat) => (
                <span key={stat} className="rounded-md border border-border/70 bg-muted/40 px-2.5 py-1 font-mono text-[11px] font-semibold text-foreground">{stat}</span>
              ))}
            </Marquee>
          </div>
        ),
        code: `<Marquee duration={24} pauseOnHover fadeEdges>\n  {metrics.map((m) => <span key={m.id} className="font-mono">{m.label}</span>)}\n</Marquee>`,
      },
    ],
  },
  toolbar: {
    name: 'Toolbar',
    title: 'Toolbar',
    entry: 'toolbar',
    description: 'Grouped editor and canvas toolbar container with hairline separators.',
    playground: <ToolbarPlayground />,
    docs: [
      {
        level: 'basic',
        title: 'Rich Text Controls',
        desc: 'Pair Toolbar.Group and Toolbar.Separator for clean action clusters.',
        snippet: <Toolbar><Toolbar.Group><span className="px-2 text-xs">B</span><span className="px-2 text-xs">I</span></Toolbar.Group><Toolbar.Separator /><span className="px-2 text-xs">H1</span></Toolbar>,
        code: `import { Toolbar } from 'kalki-ui/toolbar';\n\n<Toolbar>\n  <Toolbar.Group><button>B</button><button>I</button></Toolbar.Group>\n  <Toolbar.Separator />\n  <span>H1</span>\n</Toolbar>`,
      },
      {
        level: 'medium',
        title: 'Document Formatting Strip',
        desc: 'Combine icon triggers with semantic separators inside a writing surface.',
        snippet: (
          <Toolbar>
            <Toolbar.Group>
              <button type="button" aria-label="Bold" className="cursor-pointer rounded p-1.5 hover:bg-muted"><Bold size={14} /></button>
              <button type="button" aria-label="Italic" className="cursor-pointer rounded p-1.5 hover:bg-muted"><Italic size={14} /></button>
              <button type="button" aria-label="Underline" className="cursor-pointer rounded p-1.5 hover:bg-muted"><Underline size={14} /></button>
            </Toolbar.Group>
            <Toolbar.Separator />
            <span className="px-2 text-xs font-medium text-muted-foreground">Normal text</span>
          </Toolbar>
        ),
        code: `<Toolbar>\n  <Toolbar.Group>\n    <button aria-label="Bold"><Bold size={14} /></button>\n    <button aria-label="Italic"><Italic size={14} /></button>\n  </Toolbar.Group>\n  <Toolbar.Separator />\n  <span>Normal text</span>\n</Toolbar>`,
      },
      {
        level: 'advanced',
        title: 'Canvas Studio Floating Bar',
        desc: 'Anchor a translucent editor toolbar above a preview canvas with zoom and save status.',
        snippet: (
          <div className="flex w-full max-w-lg flex-col items-center gap-3 rounded-xl border border-dashed border-border bg-muted/20 p-4">
            <Toolbar>
              <Toolbar.Group>
                <span className="px-2 text-xs font-semibold">Frame 01</span>
              </Toolbar.Group>
              <Toolbar.Separator />
              <Toolbar.Group>
                <span className="px-2 font-mono text-[11px] text-muted-foreground">100%</span>
              </Toolbar.Group>
              <Toolbar.Separator />
              <span className="px-2 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">Saved</span>
            </Toolbar>
          </div>
        ),
        code: `<div className="relative rounded-xl border bg-muted/20 p-4">\n  <Toolbar>\n    <Toolbar.Group><button>Select</button><button>Text</button></Toolbar.Group>\n    <Toolbar.Separator />\n    <span className="font-mono text-xs">{zoom}%</span>\n  </Toolbar>\n</div>`,
      },
    ],
  },
};
