import { useState } from 'react';
import { Switch } from 'kalki-ui';
import PlaygroundShell, { CheckboxGrid, OptionGroup } from './PlaygroundShell';

const SIZES = ['sm', 'md', 'lg'] as const;
const VARIANTS = ['primary', 'success', 'danger'] as const;
const POSITIONS = ['end', 'start'] as const;

const SwitchPlayground = () => {
  const [size, setSize] = useState<(typeof SIZES)[number]>('md');
  const [variant, setVariant] = useState<(typeof VARIANTS)[number]>('primary');
  const [labelPosition, setLabelPosition] = useState<(typeof POSITIONS)[number]>('end');
  const [checked, setChecked] = useState(true);
  const [withDescription, setWithDescription] = useState(true);
  const [disabled, setDisabled] = useState(false);

  const code = `<Switch
  size="${size}"
  variant="${variant}"
  labelPosition="${labelPosition}"
  checked={${checked}}
  onCheckedChange={setChecked}
  label="Auto-save drafts"${withDescription ? '\n  description="Persist changes locally every few seconds."' : ''}${disabled ? '\n  disabled' : ''}
/>`;

  return (
    <PlaygroundShell
      preview={
        <div className={labelPosition === 'start' ? 'w-full max-w-sm' : undefined}>
          <Switch
            size={size}
            variant={variant}
            labelPosition={labelPosition}
            checked={checked}
            onCheckedChange={setChecked}
            disabled={disabled}
            label="Auto-save drafts"
            description={withDescription ? 'Persist changes locally every few seconds.' : undefined}
          />
        </div>
      }
      controls={
        <>
          <OptionGroup label="Variant" options={VARIANTS} value={variant} onChange={setVariant} />
          <OptionGroup label="Size" options={SIZES} value={size} onChange={setSize} />
          <OptionGroup label="Label Position" options={POSITIONS} value={labelPosition} onChange={setLabelPosition} />
          <CheckboxGrid
            options={[
              { label: 'Description', checked: withDescription, onChange: setWithDescription },
              { label: 'Disabled', checked: disabled, onChange: setDisabled },
            ]}
          />
        </>
      }
      code={code}
    />
  );
};

export default SwitchPlayground;
