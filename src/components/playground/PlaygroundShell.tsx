import { ReactNode } from 'react';
import { Card, CardContent } from 'kalki-ui';
import { SyntaxHighlighter } from '../shared/SyntaxHighLighter/SyntaxHighLighter';

type OptionGroupProps<T extends string> = {
  label: string;
  options: readonly T[] | T[];
  value: T;
  onChange: (value: T) => void;
};

export const OptionGroup = <T extends string>({ label, options, value, onChange }: OptionGroupProps<T>) => (
  <div>
    <span className="mb-1.5 block text-xs font-semibold">{label}</span>
    <div role="group" aria-label={label} className="flex flex-wrap gap-1.5">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={value === option}
          onClick={() => onChange(option)}
          className={`min-h-8 rounded-md px-2.5 text-xs ${
            value === option
              ? 'border border-transparent bg-[var(--docs-wash)] text-[var(--docs-accent)]'
              : 'border border-border text-muted-foreground hover:bg-muted'
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  </div>
);

type CheckboxOption = {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

type CheckboxGridProps = {
  options: CheckboxOption[];
};

export const CheckboxGrid = ({ options }: CheckboxGridProps) => (
  <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,8rem),1fr))] gap-x-3 gap-y-1 text-xs">
    {options.map((option) => (
      <div key={option.label}>
        <label className="flex min-h-8 items-center gap-2">
          <input
            type="checkbox"
            checked={option.checked}
            onChange={(e) => option.onChange(e.target.checked)}
            className="rounded"
          />
          <span>{option.label}</span>
        </label>
      </div>
    ))}
  </div>
);

type PlaygroundShellProps = {
  preview: ReactNode;
  controls: ReactNode;
  code: string;
  previewClassName?: string;
};

const PlaygroundShell = ({ preview, controls, code, previewClassName }: PlaygroundShellProps) => (
  <div className="my-3 w-full min-w-0">
    <Card className="mb-3 w-full min-w-0">
      <CardContent className="flex flex-col gap-3 !p-3">
        <div className="w-full min-w-0">
          <h3 className="mb-2 text-xs font-semibold">Preview</h3>
          <div
            className={`flex min-w-0 flex-wrap items-center [justify-content:safe_center] overflow-x-auto rounded-lg border border-border bg-muted/30 p-2.5 sm:p-3 ${
              previewClassName ?? ''
            }`}
          >
            {preview}
          </div>
        </div>
        <hr className="dark:border-gray-200/10" />
        <div className="flex min-w-0 flex-col gap-3">{controls}</div>
      </CardContent>
    </Card>

    <Card className="w-full min-w-0">
      <CardContent className="!p-3">
        <SyntaxHighlighter code={code} language="jsx" />
      </CardContent>
    </Card>
  </div>
);

export default PlaygroundShell;

export const COLOR_VARIANTS = [
  'primary',
  'secondary',
  'success',
  'danger',
  'warning',
  'info',
  'help',
  'light',
  'dark',
] as const;

export const BUTTON_VARIANTS = [...COLOR_VARIANTS, 'outline', 'ghost', 'link'] as const;

export const SIZES_XS_3XL = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'] as const;
export const SIZES_SM_LG = ['sm', 'md', 'lg'] as const;
export const SIZES_SM_XL = ['sm', 'md', 'lg', 'xl'] as const;
export const SIZES_SM_2XL = ['sm', 'md', 'lg', 'xl', '2xl'] as const;
