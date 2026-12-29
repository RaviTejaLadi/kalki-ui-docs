import { useState } from 'react';
import { RadioGroup, RadioGroupItem } from 'kalki-ui';
import PlaygroundShell, { CheckboxGrid, OptionGroup } from './PlaygroundShell';

const VARIANTS = ['default', 'card'] as const;
const ORIENTATIONS = ['vertical', 'horizontal'] as const;
const SIZES = ['sm', 'md', 'lg'] as const;

const RadioGroupPlayground = () => {
  const [variant, setVariant] = useState<(typeof VARIANTS)[number]>('card');
  const [orientation, setOrientation] = useState<(typeof ORIENTATIONS)[number]>('vertical');
  const [size, setSize] = useState<(typeof SIZES)[number]>('md');
  const [value, setValue] = useState('pro');
  const [invalid, setInvalid] = useState(false);
  const [disabled, setDisabled] = useState(false);

  const code = `<RadioGroup
  label="Select a plan"
  variant="${variant}"
  orientation="${orientation}"
  size="${size}"${invalid ? '\n  invalid' : ''}${disabled ? '\n  disabled' : ''}
  value="${value}"
  onValueChange={setValue}
>
  <RadioGroupItem value="starter" label="Starter" description="For personal side projects." />
  <RadioGroupItem value="pro" label="Pro" description="Advanced controls for growing teams." />
</RadioGroup>`;

  return (
    <PlaygroundShell
      preview={
        <div className="w-full max-w-lg">
          <RadioGroup
            label="Select a plan"
            variant={variant}
            orientation={orientation}
            size={size}
            invalid={invalid}
            disabled={disabled}
            value={value}
            onValueChange={setValue}
          >
            <RadioGroupItem value="starter" label="Starter" description="For personal side projects." />
            <RadioGroupItem value="pro" label="Pro" description="Advanced controls for growing teams." />
          </RadioGroup>
        </div>
      }
      controls={
        <>
          <OptionGroup label="Variant" options={VARIANTS} value={variant} onChange={setVariant} />
          <OptionGroup label="Orientation" options={ORIENTATIONS} value={orientation} onChange={setOrientation} />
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

export default RadioGroupPlayground;
