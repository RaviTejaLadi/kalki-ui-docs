import React, { useState } from 'react';
import {
  AlphaSlider,
  AngleSlider,
  Chip,
  ChipGroup,
  ColorInput,
  ColorPicker,
  ColorWheel,
  FileInput,
  HueSlider,
  JsonInput,
  MaskInput,
  NumberInput,
  PasswordInput,
  PhoneInput,
  PinInput,
  RangeSlider,
  Rating,
  SegmentedControl,
} from 'kalki-ui';
import PlaygroundShell, { CheckboxGrid, OptionGroup } from '@/components/playground/PlaygroundShell';
import type { DedicatedSpec } from '../DedicatedDocPage';

const PasswordInputPlayground: React.FC = () => {
  const [withStrengthMeter, setWithStrengthMeter] = useState(true);
  const [disabled, setDisabled] = useState(false);
  const code = `<PasswordInput label="New password"${withStrengthMeter ? ' withStrengthMeter' : ''}${disabled ? ' disabled' : ''} defaultValue="Kalki@2026!" />`;
  return (
    <PlaygroundShell
      preview={<div className="w-full max-w-sm"><PasswordInput label="New password" withStrengthMeter={withStrengthMeter} disabled={disabled} defaultValue="Kalki@2026!" /></div>}
      controls={<CheckboxGrid options={[{ label: 'Strength Meter', checked: withStrengthMeter, onChange: setWithStrengthMeter }, { label: 'Disabled', checked: disabled, onChange: setDisabled }]} />}
      code={code}
    />
  );
};

const NumberInputPlayground: React.FC = () => {
  const [hideControls, setHideControls] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const code = `<NumberInput label="Unit price" prefix="$" decimalScale={2} defaultValue={49.5} min={0}${hideControls ? ' hideControls' : ''}${disabled ? ' disabled' : ''} />`;
  return (
    <PlaygroundShell
      preview={<div className="w-full max-w-sm"><NumberInput label="Unit price" prefix="$" decimalScale={2} defaultValue={49.5} min={0} step={0.5} hideControls={hideControls} disabled={disabled} /></div>}
      controls={<CheckboxGrid options={[{ label: 'Hide Controls', checked: hideControls, onChange: setHideControls }, { label: 'Disabled', checked: disabled, onChange: setDisabled }]} />}
      code={code}
    />
  );
};

const PhoneInputPlayground: React.FC = () => {
  const [disabled, setDisabled] = useState(false);
  const code = `<PhoneInput label="Mobile number" defaultDialCode="+1"${disabled ? ' disabled' : ''} />`;
  return (
    <PlaygroundShell
      preview={<div className="w-full max-w-sm"><PhoneInput label="Mobile number" defaultDialCode="+1" disabled={disabled} /></div>}
      controls={<CheckboxGrid options={[{ label: 'Disabled', checked: disabled, onChange: setDisabled }]} />}
      code={code}
    />
  );
};

const PinInputPlayground: React.FC = () => {
  const [len, setLen] = useState<'4' | '6'>('6');
  const [mask, setMask] = useState(false);
  const [val, setVal] = useState('');
  const code = `<PinInput label="Verification code" length={${len}}${mask ? ' mask' : ''} value="${val}" onChange={setVal} />`;
  return (
    <PlaygroundShell
      preview={<PinInput label="Verification code" length={Number(len)} mask={mask} value={val} onChange={setVal} />}
      controls={<><OptionGroup label="Length" options={['4', '6'] as const} value={len} onChange={setLen} /><CheckboxGrid options={[{ label: 'Mask', checked: mask, onChange: setMask }]} /></>}
      code={code}
    />
  );
};

const MaskInputPlayground: React.FC = () => {
  const [mask, setMask] = useState<'(999) 999-9999' | 'aaaa-9999-****'>('aaaa-9999-****');
  const code = `<MaskInput label="Formatted input" mask="${mask}" />`;
  return (
    <PlaygroundShell
      preview={<div className="w-full max-w-sm"><MaskInput label="Formatted input" mask={mask} /></div>}
      controls={<OptionGroup label="Mask" options={['(999) 999-9999', 'aaaa-9999-****'] as const} value={mask} onChange={setMask} />}
      code={code}
    />
  );
};

const JsonInputPlayground: React.FC = () => {
  const [disabled, setDisabled] = useState(false);
  const code = `<JsonInput label="Webhook payload" rows={4}${disabled ? ' disabled' : ''} defaultValue='{"event":"invoice.paid","amount":129}' />`;
  return (
    <PlaygroundShell
      preview={<div className="w-full max-w-md"><JsonInput label="Webhook payload" rows={4} disabled={disabled} defaultValue='{"event":"invoice.paid","amount":129}' /></div>}
      controls={<CheckboxGrid options={[{ label: 'Disabled', checked: disabled, onChange: setDisabled }]} />}
      code={code}
    />
  );
};

const FileInputPlayground: React.FC = () => {
  const [multiple, setMultiple] = useState(false);
  const [clearable, setClearable] = useState(true);
  const code = `<FileInput label="Attachment"${multiple ? ' multiple' : ''}${clearable ? ' clearable' : ''} accept="image/*,.pdf" />`;
  return (
    <PlaygroundShell
      preview={<div className="w-full max-w-sm"><FileInput label="Attachment" multiple={multiple} clearable={clearable} accept="image/*,.pdf" /></div>}
      controls={<CheckboxGrid options={[{ label: 'Multiple', checked: multiple, onChange: setMultiple }, { label: 'Clearable', checked: clearable, onChange: setClearable }]} />}
      code={code}
    />
  );
};

const ChipPlayground: React.FC = () => {
  const [variant, setVariant] = useState<'filled' | 'outline' | 'subtle'>('filled');
  const [size, setSize] = useState<'xs' | 'sm' | 'md' | 'lg'>('md');
  const code = `<ChipGroup multiple defaultValue={['design', 'a11y']} size="${size}">\n  <Chip value="design" variant="${variant}">Design</Chip>\n  <Chip value="a11y" variant="${variant}">Accessibility</Chip>\n</ChipGroup>`;
  return (
    <PlaygroundShell
      preview={
        <ChipGroup multiple defaultValue={['design', 'a11y']} size={size}>
          <Chip value="design" variant={variant}>Design</Chip>
          <Chip value="a11y" variant={variant}>Accessibility</Chip>
          <Chip value="motion" variant={variant}>Motion</Chip>
        </ChipGroup>
      }
      controls={<><OptionGroup label="Variant" options={['filled', 'outline', 'subtle'] as const} value={variant} onChange={setVariant} /><OptionGroup label="Size" options={['xs', 'sm', 'md', 'lg'] as const} value={size} onChange={setSize} /></>}
      code={code}
    />
  );
};

const SegmentedControlPlayground: React.FC = () => {
  const [size, setSize] = useState<'xs' | 'sm' | 'md' | 'lg'>('md');
  const [fullWidth, setFullWidth] = useState(false);
  const [val, setVal] = useState('Week');
  const code = `<SegmentedControl size="${size}"${fullWidth ? ' fullWidth' : ''} value="${val}" data={['Day', 'Week', 'Month', 'Year']} onChange={setVal} />`;
  return (
    <PlaygroundShell
      preview={<div className={fullWidth ? 'w-full max-w-md' : ''}><SegmentedControl size={size} fullWidth={fullWidth} value={val} onChange={setVal} data={['Day', 'Week', 'Month', 'Year']} /></div>}
      controls={<><OptionGroup label="Size" options={['xs', 'sm', 'md', 'lg'] as const} value={size} onChange={setSize} /><CheckboxGrid options={[{ label: 'Full Width', checked: fullWidth, onChange: setFullWidth }]} /></>}
      code={code}
    />
  );
};

const RatingPlayground: React.FC = () => {
  const [size, setSize] = useState<'sm' | 'md' | 'lg'>('lg');
  const [half, setHalf] = useState(true);
  const [readOnly, setReadOnly] = useState(false);
  const [val, setVal] = useState(4);
  const code = `<Rating value={${val}} size="${size}" fractions={${half ? 2 : 1}}${readOnly ? ' readOnly' : ''} onChange={setVal} />`;
  return (
    <PlaygroundShell
      preview={<Rating value={val} size={size} fractions={half ? 2 : 1} readOnly={readOnly} onChange={setVal} />}
      controls={<><OptionGroup label="Size" options={['sm', 'md', 'lg'] as const} value={size} onChange={setSize} /><CheckboxGrid options={[{ label: 'Half Stars', checked: half, onChange: setHalf }, { label: 'Read Only', checked: readOnly, onChange: setReadOnly }]} /></>}
      code={code}
    />
  );
};

const RangeSliderPlayground: React.FC = () => {
  const [range, setRange] = useState<[number, number]>([20, 75]);
  const [disabled, setDisabled] = useState(false);
  const code = `<RangeSlider label="Price range" showValue value={[${range[0]}, ${range[1]}]} disabled={${disabled}} formatValue={(v) => \`$\${v}\`} />`;
  return (
    <PlaygroundShell
      preview={<div className="w-full max-w-sm"><RangeSlider label="Price range" showValue value={range} onChange={setRange} disabled={disabled} minRange={10} formatValue={(v) => `$${v}`} /></div>}
      controls={<CheckboxGrid options={[{ label: 'Disabled', checked: disabled, onChange: setDisabled }]} />}
      code={code}
    />
  );
};

const HueSliderPlayground: React.FC = () => {
  const [hue, setHue] = useState(212);
  const code = `<HueSlider value={${hue}} onChange={setHue} />`;
  return (
    <PlaygroundShell
      preview={
        <div className="w-full max-w-sm space-y-2.5">
          <HueSlider value={hue} onChange={setHue} />
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="font-mono">hsl({hue}° 90% 55%)</span>
            <span className="h-5 w-10 rounded-md border border-border" style={{ backgroundColor: `hsl(${hue} 90% 55%)` }} />
          </div>
        </div>
      }
      controls={<p className="text-xs text-muted-foreground">Drag thumb or use ArrowLeft/ArrowRight.</p>}
      code={code}
    />
  );
};

const AlphaSliderPlayground: React.FC = () => {
  const [alpha, setAlpha] = useState(0.5);
  const code = `<AlphaSlider color="#007aff" value={${alpha}} onChange={setAlpha} />`;
  return (
    <PlaygroundShell
      preview={
        <div className="w-full max-w-sm space-y-2.5">
          <AlphaSlider color="#007aff" value={alpha} onChange={setAlpha} />
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-muted-foreground">Alpha: {Math.round(alpha * 100)}%</span>
            <span className="h-5 w-10 rounded-md border border-border" style={{ backgroundImage: 'repeating-conic-gradient(#d1d5db 0% 25%, #ffffff 0% 50%)', backgroundSize: '8px 8px' }}>
              <span className="block h-full w-full rounded-[5px]" style={{ backgroundColor: `rgba(0,122,255,${alpha})` }} />
            </span>
          </div>
        </div>
      }
      controls={<p className="text-xs text-muted-foreground">Continuous checkerboard-to-color opacity gradient.</p>}
      code={code}
    />
  );
};

const AngleSliderPlayground: React.FC = () => {
  const [angle, setAngle] = useState(135);
  const code = `<AngleSlider value={${angle}} onChange={setAngle} size={88} />`;
  return (
    <PlaygroundShell
      preview={<AngleSlider value={angle} onChange={setAngle} size={88} />}
      controls={<p className="text-xs text-muted-foreground">Drag circular dial or use Arrow keys (+Shift for 15° steps).</p>}
      code={code}
    />
  );
};

const ColorWheelPlayground: React.FC = () => {
  const [wheel, setWheel] = useState({ h: 210, s: 80 });
  const code = `<ColorWheel value={{ h: ${wheel.h}, s: ${wheel.s} }} size={160} onChange={setWheel} />`;
  return (
    <PlaygroundShell
      preview={<div className="flex flex-col items-center gap-2"><ColorWheel value={wheel} onChange={setWheel} size={160} /><span className="font-mono text-xs text-muted-foreground">H: {wheel.h}° · S: {wheel.s}%</span></div>}
      controls={<p className="text-xs text-muted-foreground">Pointer drag or focus + Arrow keys to adjust hue &amp; saturation.</p>}
      code={code}
    />
  );
};

const ColorPickerPlayground: React.FC = () => {
  const [color, setColor] = useState('#007aff');
  const [withAlpha, setWithAlpha] = useState(true);
  const code = `<ColorPicker value="${color}"${withAlpha ? ' withAlpha' : ''} onChange={setColor} />`;
  return (
    <PlaygroundShell
      preview={<ColorPicker value={color} onChange={setColor} withAlpha={withAlpha} />}
      controls={<CheckboxGrid options={[{ label: 'With Alpha Slider', checked: withAlpha, onChange: setWithAlpha }]} />}
      code={code}
    />
  );
};

const ColorInputPlayground: React.FC = () => {
  const [color, setColor] = useState('#007aff');
  const [disabled, setDisabled] = useState(false);
  const code = `<ColorInput label="Brand accent" value="${color}"${disabled ? ' disabled' : ''} onChange={setColor} />`;
  return (
    <PlaygroundShell
      previewClassName="overflow-visible"
      preview={<div className="w-full max-w-sm"><ColorInput label="Brand accent" value={color} onChange={setColor} disabled={disabled} /></div>}
      controls={<CheckboxGrid options={[{ label: 'Disabled', checked: disabled, onChange: setDisabled }]} />}
      code={code}
    />
  );
};

export const inputSpecs: Record<string, DedicatedSpec> = {
  'password-input': {
    name: 'PasswordInput', title: 'PasswordInput', entry: 'password-input', description: 'Password input with accessible reveal toggle and live 4-segment strength meter.', playground: <PasswordInputPlayground />,
    docs: [
      { level: 'basic', title: 'Login Password Field', desc: 'Clean reveal/hide toggle synced with ARIA state.', snippet: <div className="w-full max-w-xs"><PasswordInput label="Password" placeholder="Enter password…" /></div>, code: `import { PasswordInput } from 'kalki-ui/password-input';\n\n<PasswordInput label="Password" placeholder="Enter password…" />` },
      { level: 'medium', title: 'Account Creation with Strength Meter', desc: 'Communicates password strength live via aria-live.', snippet: <div className="w-full max-w-xs"><PasswordInput label="New password" withStrengthMeter defaultValue="Strong!Pass9" /></div>, code: `<PasswordInput label="New password" withStrengthMeter />` },
      { level: 'advanced', title: 'Reset Password Validation Form', desc: 'Pair error messaging and descriptions for strict security policies.', snippet: <div className="w-full max-w-sm space-y-3 rounded-xl border border-border bg-card p-4"><PasswordInput label="Current password" defaultValue="oldpass" /><PasswordInput label="New password" withStrengthMeter error="Must be at least 12 characters" defaultValue="Short1!" /></div>, code: `<PasswordInput label="New password" withStrengthMeter error={err} value={pw} onChange={setPw} />` },
    ],
  },
  'number-input': {
    name: 'NumberInput', title: 'NumberInput', entry: 'number-input', description: 'Numeric spinbutton with steppers, ArrowUp/Down support, clamping, and adornments.', playground: <NumberInputPlayground />,
    docs: [
      { level: 'basic', title: 'Quantity Stepper', desc: 'Clamp positive integer quantities easily.', snippet: <div className="w-full max-w-xs"><NumberInput label="Quantity" min={1} max={99} defaultValue={2} /></div>, code: `import { NumberInput } from 'kalki-ui/number-input';\n\n<NumberInput label="Quantity" min={1} max={99} defaultValue={2} />` },
      { level: 'medium', title: 'Percentage & Currency Adornments', desc: 'Add prefix and suffix markers neatly inside the input frame.', snippet: <div className="grid w-full max-w-sm grid-cols-2 gap-3"><NumberInput label="Price" prefix="$" decimalScale={2} defaultValue={49.5} /><NumberInput label="Discount" suffix="%" min={0} max={100} defaultValue={15} /></div>, code: `<NumberInput label="Price" prefix="$" decimalScale={2} />\n<NumberInput label="Discount" suffix="%" min={0} max={100} />` },
      { level: 'advanced', title: 'Invoice Line-Item Budget Control', desc: 'Hide stepper arrows when compact tabular alignment is preferred.', snippet: <div className="w-full max-w-sm rounded-xl border border-border bg-card p-4"><NumberInput label="Monthly Cap" prefix="$" hideControls step={50} min={0} max={50000} defaultValue={2500} description="Alerts trigger at 80% utilization." /></div>, code: `<NumberInput label="Monthly Cap" prefix="$" hideControls min={0} max={50000} />` },
    ],
  },
  'phone-input': {
    name: 'PhoneInput', title: 'PhoneInput', entry: 'phone-input', description: 'Country dial-code selector paired with accessible type="tel" input.', playground: <PhoneInputPlayground />,
    docs: [
      { level: 'basic', title: 'International Support Line', desc: 'Emits both local number and selected dial code.', snippet: <div className="w-full max-w-xs"><PhoneInput label="Support line" defaultDialCode="+91" /></div>, code: `import { PhoneInput } from 'kalki-ui/phone-input';\n\n<PhoneInput label="Support line" defaultDialCode="+91" />` },
      { level: 'medium', title: 'Checkout Contact Card', desc: 'Collect SMS delivery alerts with clear helper copy.', snippet: <div className="w-full max-w-sm rounded-xl border border-border bg-card p-4"><PhoneInput label="Mobile for SMS updates" defaultDialCode="+1" description="Carrier rates may apply." /></div>, code: `<PhoneInput label="Mobile for SMS updates" defaultDialCode="+1" description="Carrier rates may apply." />` },
      { level: 'advanced', title: '2FA Phone Verification Form', desc: 'Surface inline validation errors when formatting fails.', snippet: <div className="w-full max-w-sm rounded-xl border border-border bg-card p-4"><PhoneInput label="Recovery number" defaultDialCode="+44" error="Enter a valid phone number" /></div>, code: `<PhoneInput label="Recovery number" defaultDialCode="+44" error={phoneError} />` },
    ],
  },
  'pin-input': {
    name: 'PinInput', title: 'PinInput', entry: 'pin-input', description: 'Single-input OTP/PIN field visually styled as slots for flawless SMS autofill and paste.', playground: <PinInputPlayground />,
    docs: [
      { level: 'basic', title: '4-Digit Security PIN', desc: 'Mask sensitive digits visually while keeping native autofill.', snippet: <PinInput length={4} mask label="Security PIN" />, code: `import { PinInput } from 'kalki-ui/pin-input';\n\n<PinInput length={4} mask label="Security PIN" />` },
      { level: 'medium', title: '6-Digit SMS Verification', desc: 'Accept full pasted codes effortlessly across slots.', snippet: <PinInput length={6} label="Enter 6-digit code" defaultValue="482" />, code: `<PinInput length={6} label="Enter 6-digit code" onComplete={verifyCode} />` },
      { level: 'advanced', title: 'Two-Factor Login Challenge Card', desc: 'Pair PinInput with inline error messaging and resend note.', snippet: <div className="w-full max-w-sm rounded-xl border border-border bg-card p-5 text-center"><p className="mb-3 text-xs font-semibold">Verify your login</p><PinInput length={6} error="Code expired. Request a new code." /></div>, code: `<PinInput length={6} error={otpError} onComplete={submitOtp} />` },
    ],
  },
  'mask-input': {
    name: 'MaskInput', title: 'MaskInput', entry: 'mask-input', description: 'Pattern-masked input supporting digits (9), letters (a), and alphanumeric (*) tokens.', playground: <MaskInputPlayground />,
    docs: [
      { level: 'basic', title: 'US Phone Pattern', desc: 'Formats digits live as users type.', snippet: <div className="w-full max-w-xs"><MaskInput label="Phone" mask="(999) 999-9999" defaultValue="5551234567" /></div>, code: `import { MaskInput } from 'kalki-ui/mask-input';\n\n<MaskInput label="Phone" mask="(999) 999-9999" />` },
      { level: 'medium', title: 'License Key Entry', desc: 'Mix letters, digits, and wildcards for product activation keys.', snippet: <div className="w-full max-w-xs"><MaskInput label="License key" mask="aaaa-9999-****" defaultValue="KLKI2026AB12" /></div>, code: `<MaskInput label="License key" mask="aaaa-9999-****" />` },
      { level: 'advanced', title: 'Postal & Date Formatting Form', desc: 'Emit both masked display text and clean unmasked values.', snippet: <div className="grid w-full max-w-sm grid-cols-2 gap-3 rounded-xl border border-border bg-card p-4"><MaskInput label="Expiry" mask="99/99" defaultValue="1229" /><MaskInput label="ZIP Code" mask="99999" defaultValue="94107" /></div>, code: `<MaskInput label="Expiry" mask="99/99" onChange={(masked, raw) => setExpiry(raw)} />` },
    ],
  },
  'json-input': {
    name: 'JsonInput', title: 'JsonInput', entry: 'json-input', description: 'Monospaced JSON textarea with live syntax validation and one-click pretty formatter.', playground: <JsonInputPlayground />,
    docs: [
      { level: 'basic', title: 'Live JSON Syntax Validation', desc: 'Flags invalid JSON inline with role="alert".', snippet: <div className="w-full max-w-md"><JsonInput label="Config" rows={3} defaultValue='{ "ok": true }' /></div>, code: `import { JsonInput } from 'kalki-ui/json-input';\n\n<JsonInput label="Config" rows={3} defaultValue='{ "ok": true }' />` },
      { level: 'medium', title: 'Webhook Payload Editor', desc: 'Inspect and format nested event bodies cleanly.', snippet: <div className="w-full max-w-md"><JsonInput label="Webhook event" rows={4} defaultValue='{"event":"deploy.ready","region":"us-east"}' /></div>, code: `<JsonInput label="Webhook event" rows={4} value={payload} onChange={setPayload} />` },
      { level: 'advanced', title: 'Feature Flag Rule Config Card', desc: 'Combine helper text and formatted schema snippets for admin tools.', snippet: <div className="w-full max-w-md rounded-xl border border-border bg-card p-4"><JsonInput label="Targeting JSON" description="Must contain valid JSON object keys." rows={4} defaultValue='{"rollout":25,"plans":["pro","team"]}' /></div>, code: `<JsonInput label="Targeting JSON" description="Must contain valid JSON." value={rules} onChange={setRules} />` },
    ],
  },
  'file-input': {
    name: 'FileInput', title: 'FileInput', entry: 'file-input', description: 'Native file picker field showing selected filenames and a clear button.', playground: <FileInputPlayground />,
    docs: [
      { level: 'basic', title: 'Resume PDF Picker', desc: 'Restrict uploads via standard MIME/extension accept attributes.', snippet: <div className="w-full max-w-xs"><FileInput label="Resume" accept=".pdf,.docx" /></div>, code: `import { FileInput } from 'kalki-ui/file-input';\n\n<FileInput label="Resume" accept=".pdf,.docx" />` },
      { level: 'medium', title: 'Clearable Multi-File Field', desc: 'Let users pick multiple receipts and clear selections in one click.', snippet: <div className="w-full max-w-sm"><FileInput label="Receipts" multiple clearable accept="image/*,.pdf" placeholder="Choose files…" /></div>, code: `<FileInput label="Receipts" multiple clearable accept="image/*,.pdf" />` },
      { level: 'advanced', title: 'Job Application Upload Section', desc: 'Pair FileInput with descriptions and inline validation errors.', snippet: <div className="w-full max-w-sm rounded-xl border border-border bg-card p-4"><FileInput label="Portfolio Deck" description="PDF up to 25 MB" error="Please attach your portfolio" accept=".pdf" /></div>, code: `<FileInput label="Portfolio Deck" description="PDF up to 25 MB" error={fileErr} />` },
    ],
  },
  chip: {
    name: 'Chip', title: 'Chip', entry: 'chip', description: 'Selectable checkbox/radio pill chips supporting standalone and ChipGroup modes.', playground: <ChipPlayground />,
    docs: [
      { level: 'basic', title: 'Single Selection Filter Bar', desc: 'Switch ChipGroup to single-choice mode for filter bars.', snippet: <ChipGroup defaultValue="all"><Chip value="all">All</Chip><Chip value="open">Open</Chip><Chip value="closed">Closed</Chip></ChipGroup>, code: `import { Chip, ChipGroup } from 'kalki-ui/chip';\n\n<ChipGroup defaultValue="all"><Chip value="all">All</Chip><Chip value="open">Open</Chip></ChipGroup>` },
      { level: 'medium', title: 'Multi-Select Interest Picker', desc: 'Allow users to toggle several outline chips during onboarding.', snippet: <ChipGroup multiple defaultValue={['react', 'design']}><Chip value="react" variant="outline">React</Chip><Chip value="design" variant="outline">Design</Chip><Chip value="ai" variant="outline">AI</Chip></ChipGroup>, code: `<ChipGroup multiple value={topics} onChange={setTopics}><Chip value="react" variant="outline">React</Chip></ChipGroup>` },
      { level: 'advanced', title: 'Table Facet Toolbar Card', desc: 'Embed subtle compact chips neatly inside dashboard search headers.', snippet: <div className="flex w-full max-w-md flex-wrap items-center gap-2 rounded-xl border border-border bg-card p-3"><span className="text-xs font-medium text-muted-foreground">Status:</span><ChipGroup multiple size="sm" defaultValue={['live']}><Chip value="live" variant="subtle">Live</Chip><Chip value="draft" variant="subtle">Draft</Chip><Chip value="archived" variant="subtle">Archived</Chip></ChipGroup></div>, code: `<ChipGroup multiple size="sm" value={statuses} onChange={setStatuses}>...</ChipGroup>` },
    ],
  },
  'segmented-control': {
    name: 'SegmentedControl', title: 'SegmentedControl', entry: 'segmented-control', description: 'macOS segmented control implementing accessible radiogroup with Arrow keys.', playground: <SegmentedControlPlayground />,
    docs: [
      { level: 'basic', title: 'Layout View Switcher', desc: 'Switch cleanly between List, Grid, and Board modes.', snippet: <SegmentedControl data={['List', 'Grid', 'Board']} defaultValue="Grid" />, code: `import { SegmentedControl } from 'kalki-ui/segmented-control';\n\n<SegmentedControl data={['List', 'Grid', 'Board']} defaultValue="Grid" />` },
      { level: 'medium', title: 'Billing Interval Toggle', desc: 'Stretch full width inside pricing cards.', snippet: <div className="w-full max-w-xs"><SegmentedControl fullWidth data={['Monthly', 'Annual (Save 20%)']} defaultValue="Annual (Save 20%)" /></div>, code: `<SegmentedControl fullWidth data={['Monthly', 'Annual (Save 20%)']} value={billing} onChange={setBilling} />` },
      { level: 'advanced', title: 'Analytics Range Header Bar', desc: 'Align compact segmented controls cleanly opposite dashboard titles.', snippet: <div className="flex w-full max-w-md items-center justify-between rounded-xl border border-border bg-card px-4 py-2.5"><span className="text-xs font-semibold">Traffic</span><SegmentedControl size="xs" data={['24H', '7D', '30D', '1Y']} defaultValue="7D" /></div>, code: `<div className="flex items-center justify-between"><h3>Traffic</h3><SegmentedControl size="xs" data={['24H', '7D', '30D', '1Y']} /></div>` },
    ],
  },
  rating: {
    name: 'Rating', title: 'Rating', entry: 'rating', description: 'Accessible star rating slider with hover preview and optional half-star fractions.', playground: <RatingPlayground />,
    docs: [
      { level: 'basic', title: 'Read-Only Score Display', desc: 'Show half-star ratings safely on product listings.', snippet: <Rating value={4.5} fractions={2} readOnly />, code: `import { Rating } from 'kalki-ui/rating';\n\n<Rating value={4.5} fractions={2} readOnly />` },
      { level: 'medium', title: 'Interactive Review Input', desc: 'Let customers submit whole or half-star feedback.', snippet: <div className="flex flex-col items-center gap-1"><Rating defaultValue={4} size="lg" /><span className="text-[11px] text-muted-foreground">Tap or use Arrow keys</span></div>, code: `<Rating value={rating} onChange={setRating} size="lg" />` },
      { level: 'advanced', title: 'Customer Summary Rating Card', desc: 'Pair aggregate read-only stars with numerical score metadata.', snippet: <div className="flex w-full max-w-xs items-center justify-between rounded-xl border border-border bg-card px-4 py-3"><div><p className="font-mono text-xl font-bold">4.8</p><p className="text-[10px] text-muted-foreground">1,284 reviews</p></div><Rating value={4.8} fractions={2} readOnly size="sm" /></div>, code: `<Rating value={4.8} fractions={2} readOnly size="sm" />` },
    ],
  },
  'range-slider': {
    name: 'RangeSlider', title: 'RangeSlider', entry: 'range-slider', description: 'Dual-thumb numeric slider backed by two accessible native range inputs.', playground: <RangeSliderPlayground />,
    docs: [
      { level: 'basic', title: 'Budget Range Filter', desc: 'Enforce minimum gap between handles via `minRange`.', snippet: <div className="w-full max-w-xs"><RangeSlider label="Budget" showValue minRange={15} defaultValue={[15, 65]} /></div>, code: `import { RangeSlider } from 'kalki-ui/range-slider';\n\n<RangeSlider label="Budget" showValue minRange={15} defaultValue={[15, 65]} />` },
      { level: 'medium', title: 'Currency Price Window', desc: 'Format thumbs cleanly with `formatValue`.', snippet: <div className="w-full max-w-xs"><RangeSlider label="Price" showValue min={0} max={500} defaultValue={[80, 320]} formatValue={(v) => `$${v}`} /></div>, code: `<RangeSlider label="Price" showValue min={0} max={500} formatValue={(v) => \`$\${v}\`} />` },
      { level: 'advanced', title: 'E-Commerce Facet Sidebar Card', desc: 'Integrate RangeSlider inside a collapsible filter drawer.', snippet: <div className="w-full max-w-xs space-y-2 rounded-xl border border-border bg-card p-4"><p className="text-xs font-semibold">Filter Results</p><RangeSlider label="Latency (ms)" showValue min={10} max={250} defaultValue={[20, 120]} formatValue={(v) => `${v}ms`} /></div>, code: `<RangeSlider label="Latency" min={10} max={250} value={range} onChange={setRange} />` },
    ],
  },
  'hue-slider': {
    name: 'HueSlider', title: 'HueSlider', entry: 'hue-slider', description: '360° rainbow spectrum slider for color pickers and design tools.', playground: <HueSliderPlayground />,
    docs: [
      { level: 'basic', title: 'Standalone Hue Bar', desc: 'Smooth full-spectrum hue scrubbing.', snippet: <div className="w-full max-w-xs"><HueSlider defaultValue={145} /></div>, code: `import { HueSlider } from 'kalki-ui/hue-slider';\n\n<HueSlider defaultValue={145} />` },
      { level: 'medium', title: 'Accent Color Preview Row', desc: 'Bind live hue degree values to HSL swatches.', snippet: <div className="flex w-full max-w-xs items-center gap-3"><div className="flex-1"><HueSlider defaultValue={220} /></div><span className="h-6 w-6 rounded-md border border-border" style={{ backgroundColor: 'hsl(220 90% 55%)' }} /></div>, code: `<HueSlider value={hue} onChange={setHue} />` },
      { level: 'advanced', title: 'Gradient Stop Editor Control', desc: 'Pair HueSlider with AlphaSlider to compose lightweight theme builders.', snippet: <div className="w-full max-w-xs space-y-2 rounded-xl border border-border bg-card p-4"><p className="text-xs font-semibold">Brand Tint</p><HueSlider defaultValue={275} /><AlphaSlider color="#a855f7" defaultValue={0.75} /></div>, code: `<HueSlider value={h} onChange={setH} />\n<AlphaSlider color={\`hsl(\${h} 90% 55%)\`} value={a} onChange={setA} />` },
    ],
  },
  'alpha-slider': {
    name: 'AlphaSlider', title: 'AlphaSlider', entry: 'alpha-slider', description: 'Opacity slider rendered over a crisp transparency checkerboard.', playground: <AlphaSliderPlayground />,
    docs: [
      { level: 'basic', title: 'Custom Base Color Ramp', desc: 'Tint the checkerboard ramp with any CSS color string.', snippet: <div className="w-full max-w-xs"><AlphaSlider color="#af52de" defaultValue={0.6} /></div>, code: `import { AlphaSlider } from 'kalki-ui/alpha-slider';\n\n<AlphaSlider color="#af52de" defaultValue={0.6} />` },
      { level: 'medium', title: 'Glass Surface Backdrop Opacity', desc: 'Tune translucent overlay density live.', snippet: <div className="w-full max-w-xs space-y-2 rounded-xl border border-border bg-card p-4"><p className="text-xs font-semibold">Scrim Opacity</p><AlphaSlider color="#000000" defaultValue={0.42} /></div>, code: `<AlphaSlider color="#000000" value={scrimOpacity} onChange={setScrimOpacity} />` },
      { level: 'advanced', title: 'Design Inspector Layer Opacity Row', desc: 'Display percentage labels alongside transparent swatch previews.', snippet: <div className="flex w-full max-w-xs items-center gap-3 rounded-xl border border-border bg-card p-3"><div className="flex-1"><AlphaSlider color="#007aff" defaultValue={0.8} /></div><span className="font-mono text-xs text-muted-foreground">80%</span></div>, code: `<div className="flex items-center gap-3"><AlphaSlider color={hex} value={alpha} onChange={setAlpha} /><span>{Math.round(alpha * 100)}%</span></div>` },
    ],
  },
  'angle-slider': {
    name: 'AngleSlider', title: 'AngleSlider', entry: 'angle-slider', description: 'Interactive circular 0–359° dial with pointer drag and keyboard stepping.', playground: <AngleSliderPlayground />,
    docs: [
      { level: 'basic', title: 'Compact Degree Dial', desc: 'Use Shift + Arrow for 15° increments.', snippet: <AngleSlider defaultValue={45} size={76} />, code: `import { AngleSlider } from 'kalki-ui/angle-slider';\n\n<AngleSlider defaultValue={45} size={76} />` },
      { level: 'medium', title: 'Linear Gradient Direction Control', desc: 'Visualize angle output live next to a gradient preview tile.', snippet: <div className="flex items-center gap-4"><AngleSlider defaultValue={135} size={72} /><div className="h-14 w-24 rounded-xl border border-border" style={{ background: 'linear-gradient(135deg, #007aff, #af52de)' }} /></div>, code: `<AngleSlider value={angle} onChange={setAngle} />` },
      { level: 'advanced', title: 'Vector Rotation Inspector Panel', desc: 'Embed AngleSlider inside canvas transform panels with degree readouts.', snippet: <div className="flex w-full max-w-xs items-center justify-between rounded-xl border border-border bg-card p-4"><div><p className="text-xs font-semibold">Shadow Direction</p><p className="font-mono text-[11px] text-muted-foreground">215°</p></div><AngleSlider defaultValue={215} size={64} /></div>, code: `<AngleSlider value={shadowAngle} onChange={setShadowAngle} size={64} />` },
    ],
  },
  'color-wheel': {
    name: 'ColorWheel', title: 'ColorWheel', entry: 'color-wheel', description: 'Interactive conic/radial HSL wheel supporting pointer drag and Arrow keys.', playground: <ColorWheelPlayground />,
    docs: [
      { level: 'basic', title: 'Compact HSL Wheel', desc: 'Scale wheel diameter cleanly via `size`.', snippet: <ColorWheel defaultValue={{ h: 320, s: 75 }} size={120} />, code: `import { ColorWheel } from 'kalki-ui/color-wheel';\n\n<ColorWheel defaultValue={{ h: 320, s: 75 }} size={120} />` },
      { level: 'medium', title: 'Color Wheel with Live Coordinates', desc: 'Read out Hue and Saturation values beside the picker.', snippet: <div className="flex items-center gap-4"><ColorWheel defaultValue={{ h: 205, s: 82 }} size={110} /><div className="space-y-1 font-mono text-xs text-muted-foreground"><p>H: 205°</p><p>S: 82%</p></div></div>, code: `<ColorWheel value={hsl} onChange={setHsl} size={110} />` },
      { level: 'advanced', title: 'Studio Lighting Control Card', desc: 'Embed ColorWheel inside smart-home or grading control widgets.', snippet: <div className="flex flex-col items-center gap-2 rounded-xl border border-border bg-card p-4"><p className="text-xs font-semibold">Key Light Hue</p><ColorWheel defaultValue={{ h: 38, s: 90 }} size={128} /></div>, code: `<ColorWheel value={lightHsl} onChange={syncLightBulb} size={128} />` },
    ],
  },
  'color-picker': {
    name: 'ColorPicker', title: 'ColorPicker', entry: 'color-picker', description: 'HSV saturation/value field with HueSlider, optional AlphaSlider, and preset swatches.', playground: <ColorPickerPlayground />,
    docs: [
      { level: 'basic', title: 'Brand Swatch Palette', desc: 'Supply your product palette directly via `swatches`.', snippet: <ColorPicker swatches={['#007aff', '#34c759', '#ff9500', '#ff3b30']} />, code: `import { ColorPicker } from 'kalki-ui/color-picker';\n\n<ColorPicker swatches={['#007aff', '#34c759', '#ff9500', '#ff3b30']} />` },
      { level: 'medium', title: 'Alpha-Enabled Surface Picker', desc: 'Toggle `withAlpha` for translucent overlay and border colors.', snippet: <ColorPicker withAlpha defaultValue="#007aff" />, code: `<ColorPicker withAlpha value={color} onChange={setColor} />` },
      { level: 'advanced', title: 'Theme Customizer Card', desc: 'Embed ColorPicker inside settings panels for live CSS variable preview.', snippet: <div className="rounded-xl border border-border bg-card p-4"><p className="mb-3 text-xs font-semibold">Primary Accent Token</p><ColorPicker swatches={['#007aff', '#5856d6', '#af52de', '#ff2d55', '#34c759']} /></div>, code: `<ColorPicker value={accent} onChange={(hex) => root.style.setProperty('--primary', hex)} />` },
    ],
  },
  'color-input': {
    name: 'ColorInput', title: 'ColorInput', entry: 'color-input', description: 'Hex input paired with popover ColorPicker and progressive EyeDropper API support.', playground: <ColorInputPlayground />,
    docs: [
      { level: 'basic', title: 'Inline Swatch Trigger', desc: 'Click the color tile to open the inline picker popover.', snippet: <div className="w-full max-w-xs"><ColorInput label="Accent" defaultValue="#34c759" /></div>, code: `import { ColorInput } from 'kalki-ui/color-input';\n\n<ColorInput label="Accent" defaultValue="#34c759" />` },
      { level: 'medium', title: 'Dual Light/Dark Brand Token Form', desc: 'Configure theme colors cleanly side by side.', snippet: <div className="grid w-full max-w-sm grid-cols-2 gap-3"><ColorInput label="Light accent" defaultValue="#007aff" /><ColorInput label="Dark accent" defaultValue="#0a84ff" /></div>, code: `<ColorInput label="Light accent" defaultValue="#007aff" />\n<ColorInput label="Dark accent" defaultValue="#0a84ff" />` },
      { level: 'advanced', title: 'Design System Settings Panel', desc: 'Combine descriptions and controlled hex validation inside editor sidebars.', snippet: <div className="w-full max-w-sm rounded-xl border border-border bg-card p-4"><ColorInput label="Button Background" description="Accepts 6-digit hex codes or EyeDropper picks." defaultValue="#5856d6" /></div>, code: `<ColorInput label="Button Background" value={hex} onChange={setHex} />` },
    ],
  },
};
