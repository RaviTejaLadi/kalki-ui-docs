import { useState } from 'react';
import { Input, Label } from 'kalki-ui';
import PlaygroundShell, { CheckboxGrid, OptionGroup } from './PlaygroundShell';

const SIZES = ['sm', 'md', 'lg'] as const;

const LabelPlayground = () => {
  const [size, setSize] = useState<(typeof SIZES)[number]>('md');
  const [required, setRequired] = useState(true);
  const [optional, setOptional] = useState(false);
  const [disabled, setDisabled] = useState(false);

  const props = [`htmlFor="demo-label-input"`, `size="${size}"`];
  if (required) props.push('required');
  if (optional && !required) props.push('optional');
  if (disabled) props.push('disabled');

  const code = `<div className="space-y-1.5">
  <Label ${props.join(' ')}>
    Display name
  </Label>
  <Input id="demo-label-input" placeholder="Ada Lovelace"${disabled ? ' disabled' : ''}${required ? ' required' : ''} />
</div>`;

  return (
    <PlaygroundShell
      preview={
        <div className="w-full max-w-xs space-y-1.5">
          <Label htmlFor="demo-label-input" size={size} required={required} optional={optional} disabled={disabled}>
            Display name
          </Label>
          <Input id="demo-label-input" placeholder="Ada Lovelace" disabled={disabled} required={required} />
        </div>
      }
      controls={
        <>
          <OptionGroup label="Size" options={SIZES} value={size} onChange={setSize} />
          <CheckboxGrid
            options={[
              { label: 'Required', checked: required, onChange: setRequired },
              { label: 'Optional', checked: optional, onChange: setOptional },
              { label: 'Disabled', checked: disabled, onChange: setDisabled },
            ]}
          />
        </>
      }
      code={code}
    />
  );
};

export default LabelPlayground;
