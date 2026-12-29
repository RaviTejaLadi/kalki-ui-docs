import { ReactNode, useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { SyntaxHighlighter } from '../shared/SyntaxHighLighter/SyntaxHighLighter';
import { cn } from '@/utils';

type OptionGroupProps<T extends string> = {
  label: string;
  options: readonly T[] | T[];
  value: T;
  onChange: (value: T) => void;
};

export const OptionGroup = <T extends string>({ label, options, value, onChange }: OptionGroupProps<T>) => (
  <div>
    <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-foreground">
      {label}
    </span>
    <div
      role="group"
      aria-label={label}
      className="inline-flex flex-wrap gap-1 rounded-xl border border-border/80 bg-muted/60 p-1"
    >
      {options.map((option) => {
        const isActive = value === option;
        return (
          <button
            key={option}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(option)}
            className={cn(
              'min-h-7 rounded-lg px-2.5 text-xs font-medium transition-all duration-150',
              isActive
                ? 'bg-card text-foreground shadow-sm ring-1 ring-border/70'
                : 'text-muted-foreground hover:bg-card/50 hover:text-foreground'
            )}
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
  <div>
    <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-foreground">
      Flags
    </span>
    <div className="flex flex-wrap gap-2 text-xs">
      {options.map((option) => (
        <label
          key={option.label}
          className={cn(
            'inline-flex min-h-8 cursor-pointer select-none items-center gap-2 rounded-lg border px-3 py-1 font-medium transition-colors',
            option.checked
              ? 'border-[var(--docs-accent)]/45 bg-[var(--docs-wash)] text-[var(--docs-accent)]'
              : 'border-border/80 bg-card text-foreground hover:bg-muted/60'
          )}
        >
          <input
            type="checkbox"
            checked={option.checked}
            onChange={(e) => option.onChange(e.target.checked)}
            className="h-3.5 w-3.5 rounded border-input accent-[var(--docs-solid)]"
          />
          <span>{option.label}</span>
        </label>
      ))}
    </div>
  </div>
);

type StageSurface = 'dots' | 'ambient' | 'plain';

type PlaygroundShellProps = {
  preview: ReactNode;
  controls: ReactNode;
  code: string;
  previewClassName?: string;
};

const PlaygroundShell = ({ preview, controls, code, previewClassName }: PlaygroundShellProps) => {
  const [surface, setSurface] = useState<StageSurface>('dots');

  return (
    <section id="playground" aria-label="Interactive playground" className="my-6 w-full min-w-0 scroll-mt-24 space-y-4">
      <div className={cn('docs-demo', previewClassName?.includes('overflow-visible') ? 'overflow-visible' : 'overflow-hidden')}>
        {/* macOS Playground Window Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-t-[15px] border-b border-border/80 bg-card/95 px-4 py-2.5 sm:px-5">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="docs-window-dot bg-[#ff5f57]/90" />
              <span className="docs-window-dot bg-[#febc2e]/90" />
              <span className="docs-window-dot bg-[#28c840]/90" />
            </div>
            <span className="text-xs font-semibold tracking-[-0.01em] text-foreground">
              Interactive Playground
            </span>
          </div>

          <div
            role="group"
            aria-label="Preview backdrop"
            className="inline-flex items-center gap-0.5 rounded-lg border border-border/75 bg-muted/60 p-0.5 text-[11px]"
          >
            {(['dots', 'ambient', 'plain'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                aria-pressed={surface === mode}
                onClick={() => setSurface(mode)}
                className={cn(
                  'rounded-md px-2 py-0.5 font-medium capitalize transition-colors',
                  surface === mode
                    ? 'bg-card text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        {/* Live Preview Stage */}
        <div
          data-playground-stage=""
          className={cn(
            'flex min-h-[140px] w-full min-w-0 flex-wrap items-center justify-center p-6 sm:p-8',
            !previewClassName?.includes('overflow-visible') && 'overflow-x-auto',
            surface === 'dots' && 'docs-demo-stage-dots',
            surface === 'ambient' && 'docs-demo-stage',
            surface === 'plain' && 'bg-card',
            previewClassName
          )}
        >
          {preview}
        </div>

        {/* Controls Panel */}
        <div className="border-t border-border/80 bg-card/90 p-4 sm:p-5">
          <div className="mb-3.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
            <SlidersHorizontal className="size-3.5 text-[var(--docs-accent)]" aria-hidden="true" />
            <span>Controls</span>
          </div>
          <div className="flex min-w-0 flex-col gap-4">{controls}</div>
        </div>
      </div>

      <SyntaxHighlighter code={code} language="tsx" title="Live TSX" />
    </section>
  );
};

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
