import { useState } from 'react';
import { Slider } from 'kalki-ui';
import PlaygroundShell, { CheckboxGrid, OptionGroup } from './PlaygroundShell';

const SIZES = ['sm', 'md', 'lg'] as const;
const VARIANTS = ['primary', 'success', 'danger'] as const;

const SliderPlayground = () => {
  const [size, setSize] = useState<(typeof SIZES)[number]>('md');
  const [variant, setVariant] = useState<(typeof VARIANTS)[number]>('primary');
  const [value, setValue] = useState(65);
  const [showValue, setShowValue] = useState(true);
  const [disabled, setDisabled] = useState(false);

  const code = `<Slider
  label="Opacity"
  size="${size}"
  variant="${variant}"
  min={0}
  max={100}
  value={${value}}
  onValueChange={setValue}${showValue ? '\n  showValue\n  formatValue={(v) => `${v}%`}' : ''}${disabled ? '\n  disabled' : ''}
/>`;

  return (
    <PlaygroundShell
      preview={
        <div className="w-full max-w-sm">
          <Slider
            label="Opacity"
            size={size}
            variant={variant}
            min={0}
            max={100}
            value={value}
            onValueChange={setValue}
            showValue={showValue}
            formatValue={(v) => `${v}%`}
            disabled={disabled}
          />
        </div>
      }
      controls={
        <>
          <OptionGroup label="Variant" options={VARIANTS} value={variant} onChange={setVariant} />
          <OptionGroup label="Size" options={SIZES} value={size} onChange={setSize} />
          <CheckboxGrid
            options={[
              { label: 'Show Value', checked: showValue, onChange: setShowValue },
              { label: 'Disabled', checked: disabled, onChange: setDisabled },
            ]}
          />
        </>
      }
      code={code}
    />
  );
};

export default SliderPlayground;
