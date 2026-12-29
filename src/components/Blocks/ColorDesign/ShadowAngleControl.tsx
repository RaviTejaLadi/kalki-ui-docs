import { useState } from 'react';
import { AngleSlider, CopyButton, SegmentedControl } from 'kalki-ui';

export default function ShadowAngleControl() {
  const [angle, setAngle] = useState(125);
  const [strength, setStrength] = useState('Soft');
  const dist = strength === 'Soft' ? 14 : 24;
  const x = Math.round(Math.cos((angle * Math.PI) / 180) * dist);
  const y = Math.round(Math.sin((angle * Math.PI) / 180) * dist);
  const shadow = `${x}px ${y}px 28px rgba(0, 122, 255, 0.28)`;
  return (
    <div className="mx-auto flex w-full max-w-lg flex-col items-center justify-between gap-5 rounded-2xl border border-border bg-card p-5 sm:flex-row">
      <div className="flex h-28 w-28 items-center justify-center rounded-2xl border border-border bg-card text-xs font-semibold" style={{ boxShadow: shadow }}>Preview</div>
      <div className="flex flex-1 flex-col items-start gap-3">
        <SegmentedControl size="xs" data={['Soft', 'Deep']} value={strength} onChange={setStrength} />
        <div className="flex items-center gap-4">
          <AngleSlider value={angle} onChange={setAngle} size={64} />
          <CopyButton value={shadow} label="Copy Shadow" copiedLabel="Copied!" />
        </div>
      </div>
    </div>
  );
}
