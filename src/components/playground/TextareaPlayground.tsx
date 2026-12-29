import { useState } from 'react';
import { Textarea } from 'kalki-ui';
import PlaygroundShell, { CheckboxGrid, OptionGroup } from './PlaygroundShell';

const VARIANTS = ['default', 'filled', 'ghost'] as const;
const SIZES = ['sm', 'md', 'lg'] as const;

const TextareaPlayground = () => {
  const [variant, setVariant] = useState<(typeof VARIANTS)[number]>('default');
  const [size, setSize] = useState<(typeof SIZES)[number]>('md');
  const [autoResize, setAutoResize] = useState(true);
  const [showCount, setShowCount] = useState(true);
  const [invalid, setInvalid] = useState(false);
  const [disabled, setDisabled] = useState(false);

  const props = [`variant="${variant}"`, `size="${size}"`];
  if (autoResize) props.push('autoResize');
  if (showCount) props.push('showCount', 'maxLength={200}');
  if (invalid) props.push('invalid');
  if (disabled) props.push('disabled');

  const code = `<Textarea\n  ${props.join('\n  ')}\n  placeholder="Share your feedback…"\n/>`;

  return (
    <PlaygroundShell
      preview={
        <div className="w-full max-w-md">
          <Textarea
            variant={variant}
            size={size}
            autoResize={autoResize}
            showCount={showCount}
            maxLength={showCount ? 200 : undefined}
            invalid={invalid}
            disabled={disabled}
            aria-label="Playground textarea"
            placeholder="Share your feedback…"
          />
        </div>
      }
      controls={
        <>
          <OptionGroup label="Variant" options={VARIANTS} value={variant} onChange={setVariant} />
          <OptionGroup label="Size" options={SIZES} value={size} onChange={setSize} />
          <CheckboxGrid
            options={[
              { label: 'Auto Resize', checked: autoResize, onChange: setAutoResize },
              { label: 'Show Count', checked: showCount, onChange: setShowCount },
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

export default TextareaPlayground;
