import { useState } from 'react';
import { Checkbox } from 'kalki-ui';
import PlaygroundShell, { CheckboxGrid, OptionGroup } from './PlaygroundShell';

const SIZES = ['sm', 'md', 'lg'] as const;
const VARIANTS = ['primary', 'success', 'danger'] as const;

const CheckboxPlayground = () => {
  const [size, setSize] = useState<(typeof SIZES)[number]>('md');
  const [variant, setVariant] = useState<(typeof VARIANTS)[number]>('primary');
  const [indeterminate, setIndeterminate] = useState(false);
  const [invalid, setInvalid] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [withDescription, setWithDescription] = useState(true);

  const props = [`size="${size}"`, `variant="${variant}"`, 'label="Send product updates"'];
  if (withDescription) props.push('description="Occasional release notes and tips."');
  if (indeterminate) props.push('indeterminate');
  if (invalid) props.push('invalid');
  if (disabled) props.push('disabled');

  const code = `<Checkbox\n  ${props.join('\n  ')}\n/>`;

  return (
    <PlaygroundShell
      preview={
        <Checkbox
          size={size}
          variant={variant}
          indeterminate={indeterminate}
          invalid={invalid}
          disabled={disabled}
          defaultChecked={!indeterminate}
          label="Send product updates"
          description={withDescription ? 'Occasional release notes and tips.' : undefined}
        />
      }
      controls={
        <>
          <OptionGroup label="Variant" options={VARIANTS} value={variant} onChange={setVariant} />
          <OptionGroup label="Size" options={SIZES} value={size} onChange={setSize} />
          <CheckboxGrid
            options={[
              { label: 'Indeterminate', checked: indeterminate, onChange: setIndeterminate },
              { label: 'Description', checked: withDescription, onChange: setWithDescription },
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

export default CheckboxPlayground;
