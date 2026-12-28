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
    <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
      {label}
    </span>
    <div
      role="group"
      aria-label={label}
      className="inline-flex flex-wrap gap-1 rounded-lg border border-border/75 bg-muted/65 p-1"
    >
      {options.map((option) => {
        const isActive = value === option;
        return (
          <button
            key={option}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(option)}
            className={`min-h-7 rounded-md px-2.5 text-xs font-medium transition-all duration-150 ${
              isActive ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {option}
          </button>
        );
      })}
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
  <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,8.5rem),1fr))] gap-x-3 gap-y-1 text-xs">
    {options.map((option) => (
      <label key={option.label} className="flex min-h-8 cursor-pointer items-center gap-2 text-foreground">
        <input
          type="checkbox"
          checked={option.checked}
          onChange={(e) => option.onChange(e.target.checked)}
          className="h-3.5 w-3.5 rounded border-input accent-[var(--primary)]"
        />
        <span>{option.label}</span>
      </label>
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
  <div className="my-4 w-full min-w-0 space-y-3.5">
    <Card className="w-full min-w-0 overflow-hidden">
      <CardContent className="flex flex-col gap-4 !p-4">
        <div className="w-full min-w-0">
          <h3 className="mb-2 text-[11px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">Preview</h3>
          <div
            className={`docs-demo-stage flex min-h-[112px] min-w-0 flex-wrap items-center overflow-x-auto rounded-xl border border-border/80 p-4 [justify-content:safe_center] sm:p-6 ${
              previewClassName ?? ''
            }`}
          >
            {preview}
          </div>
        </div>
        <hr className="border-border/75" />
        <div className="flex min-w-0 flex-col gap-3.5">{controls}</div>
      </CardContent>
    </Card>

    <SyntaxHighlighter code={code} language="tsx" />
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
