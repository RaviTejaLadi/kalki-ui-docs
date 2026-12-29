import { useState } from 'react';
import { ColorPicker, ColorSwatch, CopyButton } from 'kalki-ui';

export default function BrandPaletteEditor() {
  const [color, setColor] = useState('#007aff');
  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-5 rounded-2xl border border-border bg-card p-5 sm:flex-row sm:items-center">
      <ColorPicker value={color} onChange={setColor} swatches={['#007aff', '#5856d6', '#34c759', '#ff9500', '#ff2d55']} />
      <div className="flex-1 space-y-3">
        <div className="flex items-center gap-3">
          <ColorSwatch color={color} size="lg" />
          <div>
            <p className="text-xs font-semibold text-foreground">Active Accent</p>
            <p className="font-mono text-xs text-muted-foreground">{color}</p>
          </div>
        </div>
        <CopyButton value={color} label="Copy Hex" copiedLabel="Copied!" />
      </div>
    </div>
  );
}
