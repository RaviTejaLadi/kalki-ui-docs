import { useState } from 'react';
import { Mail } from 'lucide-react';
import { Input } from 'kalki-ui';
import PlaygroundShell, { CheckboxGrid, OptionGroup } from './PlaygroundShell';

const INPUT_VARIANTS = ['default', 'filled', 'ghost'] as const;
const INPUT_SIZES = ['sm', 'md', 'lg', 'xl'] as const;
const INPUT_TYPES = ['text', 'email', 'password', 'search'] as const;

const InputPlayground = () => {
  const [variant, setVariant] = useState<(typeof INPUT_VARIANTS)[number]>('default');
  const [size, setSize] = useState<(typeof INPUT_SIZES)[number]>('md');
  const [type, setType] = useState<(typeof INPUT_TYPES)[number]>('text');
  const [invalid, setInvalid] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [clearable, setClearable] = useState(true);
  const [withIcon, setWithIcon] = useState(true);

  const props = [`variant="${variant}"`, `size="${size}"`];
  if (type !== 'text') props.push(`type="${type}"`);
  if (withIcon) props.push('leftElement={<Mail className="size-3.5" />}');
  if (clearable) props.push('clearable');
  if (invalid) props.push('invalid');
  if (disabled) props.push('disabled');

  const code = `<Input\n  ${props.join('\n  ')}\n  placeholder="${type === 'email' ? 'you@example.com' : type === 'password' ? 'Enter password…' : 'Type something…'}"\n/>`;

  return (
    <PlaygroundShell
      preview={
        <div className="w-full max-w-sm">
          <Input
            variant={variant}
            size={size}
            type={type}
            invalid={invalid}
            disabled={disabled}
            clearable={clearable}
            leftElement={withIcon ? <Mail className="size-3.5" /> : undefined}
            aria-label="Playground input"
            placeholder={
              type === 'email'
                ? 'you@example.com'
                : type === 'password'
                  ? 'Enter password…'
                  : 'Type something…'
            }
          />
        </div>
      }
      controls={
        <>
          <OptionGroup label="Variant" options={INPUT_VARIANTS} value={variant} onChange={setVariant} />
          <OptionGroup label="Size" options={INPUT_SIZES} value={size} onChange={setSize} />
          <OptionGroup label="Type" options={INPUT_TYPES} value={type} onChange={setType} />
          <CheckboxGrid
            options={[
              { label: 'With Icon', checked: withIcon, onChange: setWithIcon },
              { label: 'Clearable', checked: clearable, onChange: setClearable },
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

export default InputPlayground;
