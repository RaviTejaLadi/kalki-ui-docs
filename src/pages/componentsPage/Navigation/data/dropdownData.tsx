import { useState } from 'react';
import { Dropdown } from 'kalki-ui';
import { docsData } from '@/types/docsData';

export const docs: docsData[] = [
  {
    title: 'Basic Dropdown',
    desc: 'A customizable dropdown for selecting one option from a menu.',
    code: `
import React, { useState } from 'react';
import { Dropdown } from "kalki-ui";
export default function DropdownExample() {
  const [value, setValue] = useState<string | undefined>(undefined);

  return (
    <Dropdown value={value} onValueChange={setValue} placeholder="Choose a framework">
      <Dropdown.Trigger>
        <Dropdown.Value />
      </Dropdown.Trigger>
      <Dropdown.Content>
        <Dropdown.Item value="react">React</Dropdown.Item>
        <Dropdown.Item value="vue">Vue</Dropdown.Item>
        <Dropdown.Item value="svelte">Svelte</Dropdown.Item>
      </Dropdown.Content>
    </Dropdown>
  );
}
    `,
    snippet: (() => {
      const DropdownExample = () => {
        const [value, setValue] = useState<string | undefined>(undefined);

        return (
          <Dropdown value={value} onValueChange={setValue} placeholder="Choose a framework">
            <Dropdown.Trigger>
              <Dropdown.Value />
            </Dropdown.Trigger>
            <Dropdown.Content>
              <Dropdown.Item value="react">React</Dropdown.Item>
              <Dropdown.Item value="vue">Vue</Dropdown.Item>
              <Dropdown.Item value="svelte">Svelte</Dropdown.Item>
            </Dropdown.Content>
          </Dropdown>
        );
      };

      return <DropdownExample />;
    })(),
  },
  {
    level: 'medium',
    title: 'Workspace Role Switcher',
    desc: 'Use controlled `defaultValue` and clear role labels inside team invitation panels.',
    code: `<Dropdown defaultValue="editor" placeholder="Assign role">\n  <Dropdown.Trigger><Dropdown.Value /></Dropdown.Trigger>\n  <Dropdown.Content>\n    <Dropdown.Item value="owner">Owner</Dropdown.Item>\n    <Dropdown.Item value="editor">Editor</Dropdown.Item>\n    <Dropdown.Item value="viewer">Viewer</Dropdown.Item>\n  </Dropdown.Content>\n</Dropdown>`,
    snippet: (
      <div className="w-full max-w-xs">
        <Dropdown defaultValue="editor" placeholder="Assign role">
          <Dropdown.Trigger><Dropdown.Value /></Dropdown.Trigger>
          <Dropdown.Content>
            <Dropdown.Item value="owner">Owner</Dropdown.Item>
            <Dropdown.Item value="editor">Editor</Dropdown.Item>
            <Dropdown.Item value="viewer">Viewer</Dropdown.Item>
          </Dropdown.Content>
        </Dropdown>
      </div>
    ),
  },
  {
    level: 'advanced',
    title: 'Environment Selector in Settings Header',
    desc: 'Combine Dropdown with status metadata to switch staging and production views safely.',
    code: `<div className="flex items-center justify-between rounded-xl border bg-card px-4 py-3">\n  <span className="text-xs font-semibold">Active Environment</span>\n  <Dropdown value={env} onValueChange={setEnv}>\n    <Dropdown.Trigger><Dropdown.Value /></Dropdown.Trigger>\n    <Dropdown.Content>\n      <Dropdown.Item value="prod">Production</Dropdown.Item>\n      <Dropdown.Item value="stage">Staging</Dropdown.Item>\n      <Dropdown.Item value="dev">Development</Dropdown.Item>\n    </Dropdown.Content>\n  </Dropdown>\n</div>`,
    snippet: (
      <div className="flex w-full max-w-sm items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3">
        <span className="text-xs font-semibold text-foreground">Environment</span>
        <div className="w-40">
          <Dropdown defaultValue="prod" placeholder="Select env">
            <Dropdown.Trigger><Dropdown.Value /></Dropdown.Trigger>
            <Dropdown.Content>
              <Dropdown.Item value="prod">Production</Dropdown.Item>
              <Dropdown.Item value="stage">Staging</Dropdown.Item>
              <Dropdown.Item value="dev">Development</Dropdown.Item>
            </Dropdown.Content>
          </Dropdown>
        </div>
      </div>
    ),
  },
];

export const columns = ['Name', 'Type', 'Default', 'Description'];

export const rows = [
  ['value', 'string', 'undefined', 'Controlled selected value.'],
  ['defaultValue', 'string', 'undefined', 'Initial selected value for uncontrolled usage.'],
  ['onValueChange', '(value: string) => void', '—', 'Callback fired when a new option is selected.'],
  ['placeholder', 'string', '"Select an option"', 'Placeholder text shown when no item is selected.'],
  ['disabled', 'boolean', 'false', 'Disables interaction with the dropdown.'],
];
