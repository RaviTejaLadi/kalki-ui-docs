import { useState } from 'react';
import { Select } from 'kalki-ui';
import PlaygroundShell, { CheckboxGrid, OptionGroup } from './PlaygroundShell';

const VARIANTS = ['default', 'filled'] as const;
const SIZES = ['sm', 'md', 'lg', 'xl'] as const;

const SelectPlayground = () => {
  const [variant, setVariant] = useState<(typeof VARIANTS)[number]>('default');
  const [size, setSize] = useState<(typeof SIZES)[number]>('md');
  const [invalid, setInvalid] = useState(false);
  const [disabled, setDisabled] = useState(false);

  const code = `<Select
  variant="${variant}"
  size="${size}"${invalid ? '\n  invalid' : ''}${disabled ? '\n  disabled' : ''}
  placeholder="Choose framework…"
  options={[
    { value: 'react', label: 'React 19' },
    { value: 'next', label: 'Next.js App Router' },
    { value: 'vite', label: 'Vite + TypeScript' },
  ]}
/>`;

  return (
    <PlaygroundShell
      preview={
        <div className="w-full max-w-xs">
          <Select
            variant={variant}
            size={size}
            invalid={invalid}
            disabled={disabled}
            aria-label="Choose framework"
            defaultValue=""
            placeholder="Choose framework…"
            options={[
              { value: 'react', label: 'React 19' },
              { value: 'next', label: 'Next.js App Router' },
              { value: 'vite', label: 'Vite + TypeScript' },
            ]}
          />
        </div>
      }
      controls={
        <>
          <OptionGroup label="Variant" options={VARIANTS} value={variant} onChange={setVariant} />
          <OptionGroup label="Size" options={SIZES} value={size} onChange={setSize} />
          <CheckboxGrid
            options={[
              { label: 'Invalid', checked: invalid, onChange: setInvalid },
              { label: 'Disabled', checked: disabled, onChange: setDisabled },
            ]}
          />
        </>
      }
      code={code}
    />
  );
};

export default SelectPlayground;
