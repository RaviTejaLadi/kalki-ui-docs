import { useState } from 'react';
import { AlphaSlider, ColorSwatch, Overlay } from 'kalki-ui';

export default function SurfaceOpacityMixer() {
  const [alpha, setAlpha] = useState(0.45);
  return (
    <div className="mx-auto w-full max-w-lg space-y-4 rounded-2xl border border-border bg-card p-5">
      <div className="relative flex h-32 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-blue-500 to-violet-600">
        <Overlay opacity={alpha} blur={4} />
        <span className="relative z-10 rounded-full bg-card/90 px-3 py-1 text-xs font-semibold text-foreground">Overlay Opacity {Math.round(alpha * 100)}%</span>
      </div>
      <div className="flex items-center gap-3">
        <ColorSwatch color={`rgba(0,0,0,${alpha})`} size="md" />
        <div className="flex-1"><AlphaSlider color="#000000" value={alpha} onChange={setAlpha} /></div>
      </div>
    </div>
  );
}
