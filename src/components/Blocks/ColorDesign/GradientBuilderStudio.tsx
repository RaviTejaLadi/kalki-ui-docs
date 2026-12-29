import { useState } from 'react';
import { AlphaSlider, AngleSlider, CopyButton, HueSlider } from 'kalki-ui';

export default function GradientBuilderStudio() {
  const [hue, setHue] = useState(215);
  const [alpha, setAlpha] = useState(0.85);
  const [angle, setAngle] = useState(135);
  const css = `linear-gradient(${angle}deg, hsla(${hue}, 90%, 58%, ${alpha}), #5856d6)`;
  return (
    <div className="mx-auto grid w-full max-w-2xl gap-5 rounded-2xl border border-border bg-card p-5 sm:grid-cols-2">
      <div className="flex flex-col justify-between gap-3">
        <div className="h-32 w-full rounded-xl border border-border" style={{ background: css }} />
        <CopyButton value={css} label="Copy CSS" copiedLabel="Copied!" />
      </div>
      <div className="space-y-4">
        <HueSlider value={hue} onChange={setHue} />
        <AlphaSlider color={`hsl(${hue} 90% 58%)`} value={alpha} onChange={setAlpha} />
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs text-muted-foreground">Angle: {angle}°</span>
          <AngleSlider value={angle} onChange={setAngle} size={64} />
        </div>
      </div>
    </div>
  );
}
