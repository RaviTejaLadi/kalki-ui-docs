import { useState } from 'react';
import { Badge, ColorWheel, Slider } from 'kalki-ui';

export default function StudioLightWheel() {
  const [wheel, setWheel] = useState({ h: 265, s: 78 });
  const [lum, setLum] = useState(60);
  return (
    <div className="mx-auto flex w-full max-w-md flex-col items-center gap-4 rounded-2xl border border-border bg-card p-5 text-center">
      <Badge variant="outline" pill size="sm">HSL {wheel.h}° · {wheel.s}% · {lum}%</Badge>
      <ColorWheel value={wheel} onChange={setWheel} size={156} />
      <div className="w-full"><Slider label="Lightness" size="sm" value={lum} onValueChange={setLum} showValue formatValue={(v) => `${v}%`} /></div>
    </div>
  );
}
