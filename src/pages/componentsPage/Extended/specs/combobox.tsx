import React, { useState } from 'react';
import {
  Autocomplete,
  Cascader,
  Combobox,
  ComboboxDropdown,
  ComboboxInput,
  ComboboxOption,
  ComboboxOptions,
  ComboboxTarget,
  Mentions,
  MultiSelect,
  TagsInput,
  TreeSelect,
} from 'kalki-ui';
import PlaygroundShell, { CheckboxGrid, OptionGroup } from '@/components/playground/PlaygroundShell';
import type { DedicatedSpec } from '../DedicatedDocPage';

const AutocompletePlayground: React.FC = () => {
  const [size, setSize] = useState<'sm' | 'md' | 'lg'>('md');
  const [disabled, setDisabled] = useState(false);
  const [val, setVal] = useState('');
  const code = `<Autocomplete\n  label="Framework"\n  size="${size}"${disabled ? '\n  disabled' : ''}\n  data={['React', 'Next.js', 'Remix', 'Vite', 'Vue', 'Svelte']}\n  value="${val}"\n  onChange={setValue}\n/>`;
  return (
    <PlaygroundShell
      previewClassName="overflow-visible"
      preview={
        <div className="w-full max-w-sm">
          <Autocomplete
            label="Framework"
            size={size}
            disabled={disabled}
            placeholder="Search frameworks…"
            data={['React', 'Next.js', 'Remix', 'Vite', 'Vue', 'Svelte', 'Astro']}
            value={val}
            onChange={setVal}
          />
        </div>
      }
      controls={
        <>
          <OptionGroup label="Size" options={['sm', 'md', 'lg'] as const} value={size} onChange={setSize} />
          <CheckboxGrid options={[{ label: 'Disabled', checked: disabled, onChange: setDisabled }]} />
        </>
      }
      code={code}
    />
  );
};

const MultiSelectPlayground: React.FC = () => {
  const [size, setSize] = useState<'sm' | 'md' | 'lg'>('md');
  const [searchable, setSearchable] = useState(true);
  const [disabled, setDisabled] = useState(false);
  const [val, setVal] = useState<string[]>(['React', 'TypeScript']);
  const code = `<MultiSelect\n  label="Tech stack"\n  size="${size}"${!searchable ? '\n  searchable={false}' : ''}${disabled ? '\n  disabled' : ''}\n  data={['React', 'TypeScript', 'Vite', 'Tailwind', 'Vitest']}\n  value={${JSON.stringify(val)}}\n  onChange={setValue}\n/>`;
  return (
    <PlaygroundShell
      previewClassName="overflow-visible"
      preview={
        <div className="w-full max-w-sm">
          <MultiSelect
            label="Tech stack"
            size={size}
            searchable={searchable}
            disabled={disabled}
            data={['React', 'TypeScript', 'Vite', 'Tailwind', 'Vitest']}
            value={val}
            onChange={setVal}
          />
        </div>
      }
      controls={
        <>
          <OptionGroup label="Size" options={['sm', 'md', 'lg'] as const} value={size} onChange={setSize} />
          <CheckboxGrid
            options={[
              { label: 'Searchable', checked: searchable, onChange: setSearchable },
              { label: 'Disabled', checked: disabled, onChange: setDisabled },
            ]}
          />
        </>
      }
      code={code}
    />
  );
};

const ComboboxPlayground: React.FC = () => {
  const [selected, setSelected] = useState('');
  const code = `<Combobox value="${selected}" onValueChange={setSelected}>\n  <ComboboxTarget>\n    <ComboboxInput placeholder="Search commands…" />\n  </ComboboxTarget>\n  <ComboboxDropdown>\n    <ComboboxOptions>\n      <ComboboxOption value="new">New File</ComboboxOption>\n      <ComboboxOption value="open">Open Project</ComboboxOption>\n    </ComboboxOptions>\n  </ComboboxDropdown>\n</Combobox>`;
  return (
    <PlaygroundShell
      previewClassName="overflow-visible"
      preview={
        <div className="w-full max-w-sm">
          <Combobox value={selected} onValueChange={setSelected}>
            <ComboboxTarget>
              <ComboboxInput placeholder="Search commands…" />
            </ComboboxTarget>
            <ComboboxDropdown>
              <ComboboxOptions>
                <ComboboxOption value="new">New File</ComboboxOption>
                <ComboboxOption value="open">Open Project</ComboboxOption>
                <ComboboxOption value="settings">Preferences</ComboboxOption>
              </ComboboxOptions>
            </ComboboxDropdown>
          </Combobox>
        </div>
      }
      controls={<p className="text-xs text-muted-foreground">Selected value: <code className="docs-inline-code">{selected || 'none'}</code></p>}
      code={code}
    />
  );
};

const CascaderPlayground: React.FC = () => {
  const [disabled, setDisabled] = useState(false);
  const [path, setPath] = useState<string[]>([]);
  const code = `<Cascader\n  label="Location"${disabled ? '\n  disabled' : ''}\n  options={locationTree}\n  value={${JSON.stringify(path)}}\n  onChange={(p) => setPath(p)}\n/>`;
  return (
    <PlaygroundShell
      previewClassName="overflow-visible"
      preview={
        <div className="w-full max-w-sm">
          <Cascader
            label="Location"
            disabled={disabled}
            value={path}
            onChange={(p) => setPath(p)}
            options={[
              { value: 'us', label: 'United States', children: [{ value: 'ca', label: 'California' }, { value: 'ny', label: 'New York' }] },
              { value: 'in', label: 'India', children: [{ value: 'ka', label: 'Karnataka' }, { value: 'mh', label: 'Maharashtra' }] },
            ]}
          />
        </div>
      }
      controls={<CheckboxGrid options={[{ label: 'Disabled', checked: disabled, onChange: setDisabled }]} />}
      code={code}
    />
  );
};

const TreeSelectPlayground: React.FC = () => {
  const [disabled, setDisabled] = useState(false);
  const [val, setVal] = useState<string | null>(null);
  const code = `<TreeSelect\n  label="Target folder"${disabled ? '\n  disabled' : ''}\n  data={folderTree}\n  value={${JSON.stringify(val)}}\n  onChange={setVal}\n/>`;
  return (
    <PlaygroundShell
      previewClassName="overflow-visible"
      preview={
        <div className="w-full max-w-sm">
          <TreeSelect
            label="Target folder"
            disabled={disabled}
            value={val}
            onChange={setVal}
            data={[
              { value: 'src', label: 'src', children: [{ value: 'components', label: 'components' }, { value: 'hooks', label: 'hooks' }] },
              { value: 'docs', label: 'docs' },
            ]}
          />
        </div>
      }
      controls={<CheckboxGrid options={[{ label: 'Disabled', checked: disabled, onChange: setDisabled }]} />}
      code={code}
    />
  );
};

const MentionsPlayground: React.FC = () => {
  const [val, setVal] = useState('Cc @alice on #');
  const [disabled, setDisabled] = useState(false);
  const code = `<Mentions\n  label="Comment"\n  prefix={['@', '#']}${disabled ? '\n  disabled' : ''}\n  data={['alice', 'bob', 'maya', 'design-team']}\n  value="${val}"\n  onChange={setVal}\n/>`;
  return (
    <PlaygroundShell
      previewClassName="overflow-visible"
      preview={
        <div className="w-full max-w-sm">
          <Mentions
            label="Comment"
            prefix={['@', '#']}
            disabled={disabled}
            data={['alice', 'bob', 'maya', 'design-team']}
            value={val}
            onChange={setVal}
          />
        </div>
      }
      controls={<CheckboxGrid options={[{ label: 'Disabled', checked: disabled, onChange: setDisabled }]} />}
      code={code}
    />
  );
};

const TagsInputPlayground: React.FC = () => {
  const [tags, setTags] = useState<string[]>(['macos', 'design-system']);
  const [disabled, setDisabled] = useState(false);
  const code = `<TagsInput\n  value={${JSON.stringify(tags)}}${disabled ? '\n  disabled' : ''}\n  onChange={setTags}\n  placeholder="Add tag…"\n/>`;
  return (
    <PlaygroundShell
      preview={
        <div className="w-full max-w-sm">
          <TagsInput value={tags} onChange={setTags} disabled={disabled} placeholder="Add tag and press Enter…" />
        </div>
      }
      controls={<CheckboxGrid options={[{ label: 'Disabled', checked: disabled, onChange: setDisabled }]} />}
      code={code}
    />
  );
};

export const comboboxSpecs: Record<string, DedicatedSpec> = {
  autocomplete: {
    name: 'Autocomplete',
    title: 'Autocomplete',
    entry: 'autocomplete',
    description: 'Accessible filtering combobox with Arrow/Enter/Escape keyboard navigation.',
    playground: <AutocompletePlayground />,
    docs: [
      { level: 'basic', title: 'City Search Field', desc: 'Limit displayed suggestions cleanly with live substring filtering.', snippet: <div className="w-full max-w-xs"><Autocomplete label="City" data={['San Francisco', 'Tokyo', 'Berlin', 'Bengaluru']} limit={4} /></div>, code: `import { Autocomplete } from 'kalki-ui/autocomplete';\n\n<Autocomplete label="City" data={['San Francisco', 'Tokyo', 'Berlin', 'Bengaluru']} limit={4} />` },
      { level: 'medium', title: 'Package Registry Lookup with Helper', desc: 'Provide description text and sensible defaults for developer tooling forms.', snippet: <div className="w-full max-w-xs"><Autocomplete label="Package" description="Type a framework or plugin name" defaultValue="kalki-ui" data={['kalki-ui', 'kalki-ui-hooks', 'kalki-ui-toast', 'react-creative-text']} /></div>, code: `<Autocomplete label="Package" description="Type a package name" data={packages} value={pkg} onChange={setPkg} />` },
      { level: 'advanced', title: 'Global Command Jump Bar', desc: 'Pair validation feedback and controlled state inside a toolbar jump input.', snippet: <div className="w-full max-w-sm rounded-xl border border-border bg-card p-4"><Autocomplete label="Quick Navigate" placeholder="Jump to /components/…" error={undefined} data={['/components/button', '/components/app-shell', '/blocks', '/ecosystem']} /></div>, code: `<Autocomplete label="Quick Navigate" data={routes} onChange={(route) => navigate(route)} />` },
    ],
  },
  'multi-select': {
    name: 'MultiSelect',
    title: 'MultiSelect',
    entry: 'multi-select',
    description: 'Searchable multi-value selector composed from PillsInput and removable Pill tokens.',
    playground: <MultiSelectPlayground />,
    docs: [
      { level: 'basic', title: 'Tag Assignment Input', desc: 'Pick multiple values with removable pill chips.', snippet: <div className="w-full max-w-xs"><MultiSelect label="Labels" data={['Bug', 'UI', 'Docs', 'A11y']} defaultValue={['UI', 'Docs']} /></div>, code: `import { MultiSelect } from 'kalki-ui/multi-select';\n\n<MultiSelect label="Labels" data={['Bug', 'UI', 'Docs', 'A11y']} defaultValue={['UI', 'Docs']} />` },
      { level: 'medium', title: 'Max Values Enforcement', desc: 'Cap selections gracefully while keeping backspace removal intuitive.', snippet: <div className="w-full max-w-xs"><MultiSelect label="Pick up to 2 reviewers" maxValues={2} data={['Alice', 'Bob', 'Maya', 'Dev']} defaultValue={['Alice']} /></div>, code: `<MultiSelect label="Pick up to 2 reviewers" maxValues={2} data={members} />` },
      { level: 'advanced', title: 'Issue Triage Filter Card', desc: 'Combine MultiSelect inside a structured search filter bar.', snippet: <div className="w-full max-w-sm rounded-xl border border-border bg-card p-4"><MultiSelect label="Filter Environments" searchable data={['production', 'staging', 'preview', 'local']} defaultValue={['production', 'staging']} /></div>, code: `<MultiSelect label="Filter Environments" searchable value={envs} onChange={setEnvs} data={envList} />` },
    ],
  },
  combobox: {
    name: 'Combobox',
    title: 'Combobox',
    entry: 'combobox',
    description: 'Composable low-level combobox primitives for custom pickers and command palettes.',
    playground: <ComboboxPlayground />,
    docs: [
      { level: 'basic', title: 'Compound Options API', desc: 'Compose Combobox.Target, Input, Dropdown, Options, and Option freely.', snippet: <div className="w-full max-w-xs"><Combobox><Combobox.Target><Combobox.Input placeholder="Filter actions…" /></Combobox.Target><Combobox.Dropdown><Combobox.Options><Combobox.Option value="a">Option A</Combobox.Option><Combobox.Option value="b">Option B</Combobox.Option></Combobox.Options></Combobox.Dropdown></Combobox></div>, code: `import { Combobox } from 'kalki-ui/combobox';\n\n<Combobox>\n  <Combobox.Target><Combobox.Input placeholder="Filter actions…" /></Combobox.Target>\n  <Combobox.Dropdown>\n    <Combobox.Options>\n      <Combobox.Option value="a">Option A</Combobox.Option>\n      <Combobox.Option value="b">Option B</Combobox.Option>\n    </Combobox.Options>\n  </Combobox.Dropdown>\n</Combobox>` },
      { level: 'medium', title: 'Environment Switcher Picker', desc: 'Select deployment targets cleanly inside header toolbars.', snippet: <div className="w-full max-w-xs"><Combobox defaultValue="prod"><Combobox.Target><Combobox.Input placeholder="Switch environment…" /></Combobox.Target><Combobox.Dropdown><Combobox.Options><Combobox.Option value="prod">Production</Combobox.Option><Combobox.Option value="stage">Staging</Combobox.Option><Combobox.Option value="dev">Development</Combobox.Option></Combobox.Options></Combobox.Dropdown></Combobox></div>, code: `<Combobox value={env} onValueChange={setEnv}>...</Combobox>` },
      { level: 'advanced', title: 'Keyboard-Driven Command Launcher', desc: 'Wrap Combobox inside a modal panel to build custom Cmd+K palettes.', snippet: <div className="w-full max-w-sm rounded-xl border border-border bg-card p-3 shadow-sm"><Combobox><Combobox.Target><Combobox.Input placeholder="Type a command…" /></Combobox.Target><Combobox.Dropdown><Combobox.Options><Combobox.Option value="theme">Toggle Dark Mode</Combobox.Option><Combobox.Option value="deploy">Trigger Deploy</Combobox.Option><Combobox.Option value="docs">Open API Docs</Combobox.Option></Combobox.Options></Combobox.Dropdown></Combobox></div>, code: `<CommandDialog>\n  <Combobox onValueChange={runCommand}>...</Combobox>\n</CommandDialog>` },
    ],
  },
  cascader: {
    name: 'Cascader',
    title: 'Cascader',
    entry: 'cascader',
    description: 'Multi-column hierarchical selector for nested categories and geographic trees.',
    playground: <CascaderPlayground />,
    docs: [
      { level: 'basic', title: 'Nested Category Tree', desc: 'Drill across columns and emit the full selected value path.', snippet: <div className="w-full max-w-xs"><Cascader options={[{ value: 'fe', label: 'Frontend', children: [{ value: 'react', label: 'React' }, { value: 'vue', label: 'Vue' }] }]} placeholder="Choose stack…" /></div>, code: `import { Cascader } from 'kalki-ui/cascader';\n\n<Cascader options={options} onChange={(path) => console.log(path)} />` },
      { level: 'medium', title: 'Country / State Shipping Selector', desc: 'Collect multi-level address metadata inside a compact checkout field.', snippet: <div className="w-full max-w-xs"><Cascader label="Region" options={[{ value: 'us', label: 'USA', children: [{ value: 'ca', label: 'California' }, { value: 'ny', label: 'New York' }] }, { value: 'in', label: 'India', children: [{ value: 'ka', label: 'Karnataka' }] }]} placeholder="Select country / state…" /></div>, code: `<Cascader label="Region" options={regions} onChange={setRegionPath} />` },
      { level: 'advanced', title: 'E-Commerce Taxonomy Picker', desc: 'Map deeply nested storefront departments inside product creation forms.', snippet: <div className="w-full max-w-sm rounded-xl border border-border bg-card p-4"><Cascader label="Department" options={[{ value: 'hw', label: 'Hardware', children: [{ value: 'audio', label: 'Audio', children: [{ value: 'anc', label: 'Headphones' }] }] }]} placeholder="Assign taxonomy…" /></div>, code: `<Cascader label="Department" options={taxonomy} value={deptPath} onChange={setDeptPath} />` },
    ],
  },
  'tree-select': {
    name: 'TreeSelect',
    title: 'TreeSelect',
    entry: 'tree-select',
    description: 'Expandable tree dropdown for choosing a node from hierarchical datasets.',
    playground: <TreeSelectPlayground />,
    docs: [
      { level: 'basic', title: 'Hierarchical Picker', desc: 'Expand branches inline without leaving the dropdown.', snippet: <div className="w-full max-w-xs"><TreeSelect data={[{ value: 'root', label: 'Workspace', children: [{ value: 'pkg', label: 'kalki-ui' }] }]} placeholder="Select node…" /></div>, code: `import { TreeSelect } from 'kalki-ui/tree-select';\n\n<TreeSelect data={treeData} placeholder="Select node…" />` },
      { level: 'medium', title: 'Save-To Folder Destination', desc: 'Select target upload folders inside document editors.', snippet: <div className="w-full max-w-xs"><TreeSelect label="Destination" defaultValue="design" data={[{ value: 'shared', label: 'Shared Drive', children: [{ value: 'design', label: 'Design Assets' }, { value: 'legal', label: 'Legal' }] }]} /></div>, code: `<TreeSelect label="Destination" value={folder} onChange={setFolder} data={drives} />` },
      { level: 'advanced', title: 'Organization Unit Permission Scope', desc: 'Assign IAM roles cleanly to teams or nested sub-departments.', snippet: <div className="w-full max-w-sm rounded-xl border border-border bg-card p-4"><TreeSelect label="Access Scope" data={[{ value: 'org', label: 'Acme Corp', children: [{ value: 'eng', label: 'Engineering', children: [{ value: 'ui', label: 'Design Systems' }] }] }]} placeholder="Choose scope…" /></div>, code: `<TreeSelect label="Access Scope" value={scope} onChange={setScope} data={orgTree} />` },
    ],
  },
  mentions: {
    name: 'Mentions',
    title: 'Mentions',
    entry: 'mentions',
    description: 'Textarea with @ and # trigger-activated suggestion popovers and keyboard insertion.',
    playground: <MentionsPlayground />,
    docs: [
      { level: 'basic', title: 'Simple @User Mention Box', desc: 'Trigger teammate lookup as soon as the user types `@`.', snippet: <div className="w-full max-w-xs"><Mentions data={['alice', 'bob', 'maya']} placeholder="Type @ to tag…" /></div>, code: `import { Mentions } from 'kalki-ui/mentions';\n\n<Mentions data={['alice', 'bob', 'maya']} placeholder="Type @ to tag…" />` },
      { level: 'medium', title: 'Multi-Prefix Users & Channels', desc: 'Support `@` people and `#` channels inside one comment composer.', snippet: <div className="w-full max-w-xs"><Mentions prefix={['@', '#']} data={['alice', 'bob', 'design-ops', 'release']} defaultValue="Cc @alice on #" /></div>, code: `<Mentions prefix={['@', '#']} data={['alice', 'bob', 'design-ops']} defaultValue="Cc @alice on #" />` },
      { level: 'advanced', title: 'Pull Request Review Comment Composer', desc: 'Embed Mentions with label, helper copy, and submit bar for collaborative threads.', snippet: <div className="w-full max-w-sm space-y-2 rounded-xl border border-border bg-card p-4"><Mentions label="Review comment" description="Use @ for reviewers or # for issue tags" prefix={['@', '#']} rows={3} data={['ravi', 'maya', 'qa-team', 'a11y']} placeholder="Leave a review note…" /></div>, code: `<Mentions label="Review comment" prefix={['@', '#']} value={body} onChange={setBody} data={handles} />` },
    ],
  },
  'tags-input': {
    name: 'TagsInput',
    title: 'TagsInput',
    entry: 'tags-input',
    description: 'Free-form tag entry input with Enter submission, deduplication, and backspace removal.',
    playground: <TagsInputPlayground />,
    docs: [
      { level: 'basic', title: 'Keyword Tag Input', desc: 'Manage keyword lists with removable Pill badges.', snippet: <div className="w-full max-w-xs"><TagsInput defaultValue={['react', 'vite']} placeholder="Add tag…" /></div>, code: `import { TagsInput } from 'kalki-ui/tags-input';\n\n<TagsInput defaultValue={['react', 'vite']} placeholder="Add tag…" />` },
      { level: 'medium', title: 'Email Recipients Field', desc: 'Collect comma or Enter separated invitees cleanly.', snippet: <div className="w-full max-w-sm space-y-1.5"><span className="block text-xs font-medium text-foreground">Invitees</span><TagsInput defaultValue={['alice@acme.dev', 'maya@acme.dev']} placeholder="Add email…" /></div>, code: `<TagsInput value={emails} onChange={setEmails} placeholder="Add email…" />` },
      { level: 'advanced', title: 'Blog Post SEO Metadata Editor', desc: 'Combine TagsInput inside a publishing sidebar with helper constraints.', snippet: <div className="w-full max-w-sm space-y-1.5 rounded-xl border border-border bg-card p-4"><span className="block text-xs font-medium text-foreground">SEO Keywords</span><TagsInput maxTags={6} defaultValue={['design-system', 'macos-ui', 'typescript']} placeholder="Add up to 6 keywords…" /></div>, code: `<TagsInput maxTags={6} value={keywords} onChange={setKeywords} />` },
    ],
  },
};
