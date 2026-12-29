import React, { useState } from 'react';
import { Check, Copy, Download, Heart, Plus, Settings, Trash2, Upload } from 'lucide-react';
import {
  ActionIcon,
  CopyButton,
  DownloadTrigger,
  FileButton,
} from 'kalki-ui';
import PlaygroundShell, { CheckboxGrid, OptionGroup } from '@/components/playground/PlaygroundShell';
import type { DedicatedSpec } from '../DedicatedDocPage';

const ActionIconPlayground: React.FC = () => {
  const [variant, setVariant] = useState<'default' | 'primary' | 'danger' | 'ghost' | 'outline'>('primary');
  const [size, setSize] = useState<'sm' | 'md' | 'lg'>('md');
  const [disabled, setDisabled] = useState(false);

  const code = `<ActionIcon aria-label="Add item" variant="${variant}" size="${size}"${disabled ? ' disabled' : ''}>\n  <Plus size={16} />\n</ActionIcon>`;
  return (
    <PlaygroundShell
      preview={
        <ActionIcon aria-label="Add item" variant={variant} size={size} disabled={disabled}>
          <Plus size={16} />
        </ActionIcon>
      }
      controls={
        <>
          <OptionGroup label="Variant" options={['default', 'primary', 'outline', 'ghost', 'danger'] as const} value={variant} onChange={setVariant} />
          <OptionGroup label="Size" options={['sm', 'md', 'lg'] as const} value={size} onChange={setSize} />
          <CheckboxGrid options={[{ label: 'Disabled', checked: disabled, onChange: setDisabled }]} />
        </>
      }
      code={code}
    />
  );
};

const CopyButtonPlayground: React.FC = () => {
  const [timeout, setTimeoutVal] = useState<'1000' | '1800' | '3000'>('1800');
  const [disabled, setDisabled] = useState(false);
  const code = `<CopyButton value="npm install kalki-ui" timeout={${timeout}} label="Copy command" copiedLabel="Copied!"${disabled ? ' disabled' : ''} />`;
  return (
    <PlaygroundShell
      preview={<CopyButton value="npm install kalki-ui" timeout={Number(timeout)} label="Copy command" copiedLabel="Copied!" disabled={disabled} />}
      controls={
        <>
          <OptionGroup label="Timeout (ms)" options={['1000', '1800', '3000'] as const} value={timeout} onChange={setTimeoutVal} />
          <CheckboxGrid options={[{ label: 'Disabled', checked: disabled, onChange: setDisabled }]} />
        </>
      }
      code={code}
    />
  );
};

const DownloadTriggerPlayground: React.FC = () => {
  const [mime, setMime] = useState<'application/json' | 'text/plain' | 'text/csv'>('application/json');
  const filename = mime === 'application/json' ? 'kalki.json' : mime === 'text/csv' ? 'metrics.csv' : 'notes.txt';
  const payload = mime === 'application/json' ? '{"library":"kalki-ui"}' : mime === 'text/csv' ? 'name,count\ncomponents,149' : 'Kalki UI notes';
  const code = `<DownloadTrigger\n  data='${payload}'\n  filename="${filename}"\n  mimeType="${mime}"\n>\n  <Download size={14} /> Download ${filename}\n</DownloadTrigger>`;
  return (
    <PlaygroundShell
      preview={
        <DownloadTrigger data={payload} filename={filename} mimeType={mime}>
          <Download size={14} aria-hidden="true" />
          Download {filename}
        </DownloadTrigger>
      }
      controls={<OptionGroup label="Format" options={['application/json', 'text/plain', 'text/csv'] as const} value={mime} onChange={setMime} />}
      code={code}
    />
  );
};

const FileButtonPlayground: React.FC = () => {
  const [multiple, setMultiple] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [selected, setSelected] = useState<string>('No file selected');
  const code = `<FileButton${multiple ? ' multiple' : ''} accept="image/*,.pdf"${disabled ? ' disabled' : ''} onChange={handleFiles}>\n  {({ onClick }) => (\n    <button type="button" onClick={onClick}>Choose ${multiple ? 'files' : 'file'}</button>\n  )}\n</FileButton>`;
  return (
    <PlaygroundShell
      preview={
        <div className="flex flex-col items-center gap-2">
          <FileButton
            multiple={multiple}
            disabled={disabled}
            accept="image/*,.pdf"
            onChange={(res) => {
              if (!res) setSelected('No file selected');
              else if (Array.isArray(res)) setSelected(`${res.length} file(s) chosen`);
              else setSelected(res.name);
            }}
          >
            {({ onClick }) => (
              <button
                type="button"
                onClick={onClick}
                disabled={disabled}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-card px-3.5 py-2 text-xs font-medium text-foreground shadow-sm hover:bg-muted disabled:opacity-45"
              >
                <Upload size={14} aria-hidden="true" />
                Choose {multiple ? 'files' : 'file'}
              </button>
            )}
          </FileButton>
          <span className="text-xs text-muted-foreground">{selected}</span>
        </div>
      }
      controls={
        <CheckboxGrid
          options={[
            { label: 'Multiple', checked: multiple, onChange: setMultiple },
            { label: 'Disabled', checked: disabled, onChange: setDisabled },
          ]}
        />
      }
      code={code}
    />
  );
};

export const buttonSpecs: Record<string, DedicatedSpec> = {
  'action-icon': {
    name: 'ActionIcon',
    title: 'ActionIcon',
    entry: 'action-icon',
    description: 'Square icon-only action button with semantic variants, sizes, and accessible focus rings.',
    playground: <ActionIconPlayground />,
    docs: [
      {
        level: 'basic',
        title: 'Semantic Icon Variants',
        desc: 'Quick row or card actions using default, primary, outline, ghost, and danger tones.',
        snippet: (
          <div className="flex flex-wrap items-center gap-3">
            <ActionIcon aria-label="Settings" variant="default"><Settings size={16} /></ActionIcon>
            <ActionIcon aria-label="Add" variant="primary"><Plus size={16} /></ActionIcon>
            <ActionIcon aria-label="Favorite" variant="outline"><Heart size={16} /></ActionIcon>
            <ActionIcon aria-label="Configure" variant="ghost"><Settings size={16} /></ActionIcon>
            <ActionIcon aria-label="Delete" variant="danger"><Trash2 size={16} /></ActionIcon>
          </div>
        ),
        code: `import { ActionIcon } from 'kalki-ui/action-icon';
import { Plus, Heart, Settings, Trash2 } from 'lucide-react';

<div className="flex items-center gap-3">
  <ActionIcon aria-label="Settings" variant="default"><Settings size={16} /></ActionIcon>
  <ActionIcon aria-label="Add" variant="primary"><Plus size={16} /></ActionIcon>
  <ActionIcon aria-label="Favorite" variant="outline"><Heart size={16} /></ActionIcon>
  <ActionIcon aria-label="Configure" variant="ghost"><Settings size={16} /></ActionIcon>
  <ActionIcon aria-label="Delete" variant="danger"><Trash2 size={16} /></ActionIcon>
</div>`,
      },
      {
        level: 'medium',
        title: 'Message Card Action Bar',
        desc: 'Group multiple sized icon actions cleanly beside a comment or document row header.',
        snippet: (
          <div className="flex w-full max-w-md items-center justify-between rounded-xl border border-border bg-card px-4 py-3">
            <div>
              <p className="text-xs font-semibold text-foreground">Q4 Launch Deck.pdf</p>
              <p className="text-[11px] text-muted-foreground">Updated 12 minutes ago · 4.2 MB</p>
            </div>
            <div className="flex items-center gap-1.5">
              <ActionIcon aria-label="Favorite file" size="sm" variant="ghost"><Heart size={14} /></ActionIcon>
              <ActionIcon aria-label="Download file" size="sm" variant="outline"><Download size={14} /></ActionIcon>
              <ActionIcon aria-label="Delete file" size="sm" variant="danger"><Trash2 size={14} /></ActionIcon>
            </div>
          </div>
        ),
        code: `<div className="flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3">
  <div>
    <p className="text-xs font-semibold">Q4 Launch Deck.pdf</p>
    <p className="text-[11px] text-muted-foreground">Updated 12 minutes ago · 4.2 MB</p>
  </div>
  <div className="flex items-center gap-1.5">
    <ActionIcon aria-label="Favorite file" size="sm" variant="ghost"><Heart size={14} /></ActionIcon>
    <ActionIcon aria-label="Download file" size="sm" variant="outline"><Download size={14} /></ActionIcon>
    <ActionIcon aria-label="Delete file" size="sm" variant="danger"><Trash2 size={14} /></ActionIcon>
  </div>
</div>`,
      },
      {
        level: 'advanced',
        title: 'Editor Toolbar with Disabled & Destructive Guard',
        desc: 'Align compact icon buttons with document titles while disabling unsafe actions dynamically.',
        snippet: (
          <div className="flex w-full max-w-md items-center gap-2 rounded-xl border border-border bg-muted/40 p-2">
            <ActionIcon aria-label="New section" size="md" variant="primary"><Plus size={16} /></ActionIcon>
            <div className="h-5 w-px bg-border" />
            <ActionIcon aria-label="Duplicate selection" size="md" variant="default"><Copy size={15} /></ActionIcon>
            <ActionIcon aria-label="Export selection" size="md" variant="default"><Download size={15} /></ActionIcon>
            <ActionIcon aria-label="Settings" size="md" variant="ghost"><Settings size={15} /></ActionIcon>
            <div className="ml-auto flex items-center gap-1.5">
              <span className="text-[11px] text-muted-foreground">Protected</span>
              <ActionIcon aria-label="Delete locked item" size="md" variant="danger" disabled><Trash2 size={15} /></ActionIcon>
            </div>
          </div>
        ),
        code: `<div className="flex items-center gap-2 rounded-xl border border-border bg-muted/40 p-2">
  <ActionIcon aria-label="New section" variant="primary"><Plus size={16} /></ActionIcon>
  <ActionIcon aria-label="Duplicate selection" variant="default"><Copy size={15} /></ActionIcon>
  <ActionIcon aria-label="Export selection" variant="default"><Download size={15} /></ActionIcon>
  <ActionIcon aria-label="Delete locked item" variant="danger" disabled={isLocked}>
    <Trash2 size={15} />
  </ActionIcon>
</div>`,
      },
    ],
  },
  'copy-button': {
    name: 'CopyButton',
    title: 'CopyButton',
    entry: 'copy-button',
    description: 'Clipboard trigger with live copied state, accessible status announcement, and render-prop mode.',
    playground: <CopyButtonPlayground />,
    docs: [
      {
        level: 'basic',
        title: 'CLI Install Command',
        desc: 'Ready-to-use macOS copy button with automatic checkmark transition.',
        snippet: <CopyButton value="npm install kalki-ui" label="Copy install" copiedLabel="Copied!" />,
        code: `import { CopyButton } from 'kalki-ui/copy-button';

<CopyButton value="npm install kalki-ui" label="Copy install" copiedLabel="Copied!" />`,
      },
      {
        level: 'medium',
        title: 'Inline API Snippet Header',
        desc: 'Pair the render-prop API with a custom button embedded inside a code block header.',
        snippet: (
          <div className="w-full max-w-md overflow-hidden rounded-xl border border-border bg-card">
            <div className="flex items-center justify-between border-b border-border bg-muted/45 px-3 py-2">
              <span className="font-mono text-[11px] text-muted-foreground">bash</span>
              <CopyButton value="npx kalki-ui@latest init">
                {({ copied, copy }) => (
                  <button
                    type="button"
                    onClick={copy}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-border bg-card px-2 py-1 text-[11px] font-medium text-foreground"
                  >
                    {copied ? <Check size={12} /> : <Copy size={12} />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                )}
              </CopyButton>
            </div>
            <pre className="p-3 font-mono text-xs text-foreground">npx kalki-ui@latest init</pre>
          </div>
        ),
        code: `<div className="overflow-hidden rounded-xl border border-border bg-card">
  <div className="flex items-center justify-between border-b border-border bg-muted/45 px-3 py-2">
    <span className="font-mono text-[11px] text-muted-foreground">bash</span>
    <CopyButton value="npx kalki-ui@latest init">
      {({ copied, copy }) => (
        <button type="button" onClick={copy}>
          {copied ? <Check size={12} /> : <Copy size={12} />} {copied ? 'Copied' : 'Copy'}
        </button>
      )}
    </CopyButton>
  </div>
  <pre className="p-3 font-mono text-xs">npx kalki-ui@latest init</pre>
</div>`,
      },
      {
        level: 'advanced',
        title: 'Secret Token Copy Row with Visual Feedback',
        desc: 'Copy a masked API key without exposing the full credential on screen.',
        snippet: (
          <div className="flex w-full max-w-md items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-foreground">Production API Key</p>
              <p className="truncate font-mono text-[11px] text-muted-foreground">pk_live_••••••••••••••••9a2f</p>
            </div>
            <CopyButton value="pk_live_84k29fjs9a2f" timeout={2500}>
              {({ copied, copy }) => (
                <button
                  type="button"
                  onClick={copy}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-muted/60 px-3 py-1.5 text-xs font-medium text-foreground hover:bg-muted"
                >
                  {copied ? <Check size={13} className="text-emerald-500" /> : <Copy size={13} />}
                  {copied ? 'Copied key' : 'Copy key'}
                </button>
              )}
            </CopyButton>
          </div>
        ),
        code: `<CopyButton value={apiKey} timeout={2500}>
  {({ copied, copy }) => (
    <button type="button" onClick={copy}>
      {copied ? <Check size={13} className="text-emerald-500" /> : <Copy size={13} />}
      {copied ? 'Copied key' : 'Copy key'}
    </button>
  )}
</CopyButton>`,
      },
    ],
  },
  'download-trigger': {
    name: 'DownloadTrigger',
    title: 'DownloadTrigger',
    entry: 'download-trigger',
    description: 'Client-side file download button accepting strings, Blobs, URLs, or async generator functions.',
    playground: <DownloadTriggerPlayground />,
    docs: [
      {
        level: 'basic',
        title: 'Export JSON Snapshot',
        desc: 'Serialize in-memory state and trigger a safe download with automatic ObjectURL cleanup.',
        snippet: (
          <DownloadTrigger data={JSON.stringify({ library: 'kalki-ui', entries: 149 }, null, 2)} filename="manifest.json" mimeType="application/json">
            <Download size={14} aria-hidden="true" />
            Export manifest.json
          </DownloadTrigger>
        ),
        code: `import { DownloadTrigger } from 'kalki-ui/download-trigger';

<DownloadTrigger
  data={JSON.stringify({ library: 'kalki-ui', entries: 149 }, null, 2)}
  filename="manifest.json"
  mimeType="application/json"
>
  Export manifest.json
</DownloadTrigger>`,
      },
      {
        level: 'medium',
        title: 'Billing CSV Export Card',
        desc: 'Generate a CSV spreadsheet export directly from structured table rows.',
        snippet: (
          <div className="flex w-full max-w-md items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3">
            <div>
              <p className="text-xs font-semibold text-foreground">Monthly Invoices</p>
              <p className="text-[11px] text-muted-foreground">12 rows · UTF-8 CSV</p>
            </div>
            <DownloadTrigger
              data={'invoice,amount,status\nINV-101,$49.00,Paid\nINV-102,$99.00,Paid'}
              filename="invoices-2026.csv"
              mimeType="text/csv"
            >
              <Download size={13} aria-hidden="true" /> Download CSV
            </DownloadTrigger>
          </div>
        ),
        code: `<DownloadTrigger
  data={rowsToCsv(invoices)}
  filename="invoices-2026.csv"
  mimeType="text/csv"
>
  <Download size={13} /> Download CSV
</DownloadTrigger>`,
      },
      {
        level: 'advanced',
        title: 'Async On-Demand Report Bundle',
        desc: 'Defer heavy data assembly or remote Blob fetching until the user clicks download.',
        snippet: (
          <div className="flex w-full max-w-md flex-col gap-2 rounded-xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold text-foreground">Audit Log Archive</p>
              <p className="text-[11px] text-muted-foreground">Compiled lazily on click with automatic URL revocation.</p>
            </div>
            <DownloadTrigger
              data={async () => {
                await new Promise((r) => setTimeout(r, 150));
                return JSON.stringify({ generatedAt: new Date().toISOString(), events: 1420 }, null, 2);
              }}
              filename="audit-log.json"
              mimeType="application/json"
            >
              <Download size={13} aria-hidden="true" /> Compile &amp; Export
            </DownloadTrigger>
          </div>
        ),
        code: `<DownloadTrigger
  data={async () => {
    const res = await fetch('/api/audit-logs');
    return JSON.stringify(await res.json(), null, 2);
  }}
  filename="audit-log.json"
  mimeType="application/json"
>
  Compile & Export
</DownloadTrigger>`,
      },
    ],
  },
  'file-button': {
    name: 'FileButton',
    title: 'FileButton',
    entry: 'file-button',
    description: 'Headless render-prop wrapper connecting any custom button to a hidden native file input.',
    playground: <FileButtonPlayground />,
    docs: [
      {
        level: 'basic',
        title: 'Single Avatar Picker',
        desc: 'Trigger native OS file selection from any styled button element.',
        snippet: (
          <FileButton accept="image/*" onChange={() => {}}>
            {({ onClick }) => (
              <button
                type="button"
                onClick={onClick}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground shadow-sm"
              >
                <Upload size={14} /> Upload avatar
              </button>
            )}
          </FileButton>
        ),
        code: `import { FileButton } from 'kalki-ui/file-button';

<FileButton accept="image/*" onChange={(file) => setAvatar(file)}>
  {({ onClick }) => <button type="button" onClick={onClick}>Upload avatar</button>}
</FileButton>`,
      },
      {
        level: 'medium',
        title: 'Profile Header Photo Replacement',
        desc: 'Attach FileButton cleanly beside user profile details with MIME restriction.',
        snippet: (
          <div className="flex w-full max-w-md items-center justify-between gap-3 rounded-xl border border-border bg-card p-3.5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-xs font-bold text-primary">RT</div>
              <div>
                <p className="text-xs font-semibold text-foreground">Workspace Avatar</p>
                <p className="text-[11px] text-muted-foreground">PNG or JPG up to 2 MB</p>
              </div>
            </div>
            <FileButton accept="image/png,image/jpeg" onChange={() => {}}>
              {({ onClick }) => (
                <button type="button" onClick={onClick} className="cursor-pointer rounded-lg border border-border bg-muted/60 px-3 py-1.5 text-xs font-medium hover:bg-muted">
                  Replace
                </button>
              )}
            </FileButton>
          </div>
        ),
        code: `<FileButton accept="image/png,image/jpeg" onChange={handleAvatarChange}>
  {({ onClick }) => <button type="button" onClick={onClick}>Replace</button>}
</FileButton>`,
      },
      {
        level: 'advanced',
        title: 'Multi-Document Batch Importer',
        desc: 'Select multiple PDFs or CSV files in one dialog and queue them for validation.',
        snippet: (
          <div className="flex w-full max-w-md flex-col gap-3 rounded-xl border border-dashed border-border bg-muted/25 p-4 text-center">
            <p className="text-xs font-medium text-foreground">Import Expense Receipts</p>
            <p className="text-[11px] text-muted-foreground">Supports multi-file selection (.pdf, .png, .csv)</p>
            <div>
              <FileButton multiple accept=".pdf,.png,.csv" onChange={() => {}}>
                {({ onClick }) => (
                  <button
                    type="button"
                    onClick={onClick}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground"
                  >
                    <Upload size={13} /> Select batch files
                  </button>
                )}
              </FileButton>
            </div>
          </div>
        ),
        code: `<FileButton
  multiple
  accept=".pdf,.png,.csv"
  onChange={(files) => {
    const list = Array.isArray(files) ? files : files ? [files] : [];
    setQueue((prev) => [...prev, ...list]);
  }}
>
  {({ onClick }) => <button type="button" onClick={onClick}>Select batch files</button>}
</FileButton>`,
      },
    ],
  },
};
