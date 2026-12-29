import { useState } from 'react';
import { CompareSlider, ImageZoom, SegmentedControl } from 'kalki-ui';

export default function StudioLensCompare() {
  const [mode, setMode] = useState('Compare');
  return (
    <div className="mx-auto w-full max-w-2xl space-y-4 rounded-2xl border border-border bg-card p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-foreground">RAW vs Graded Preview</h3>
          <p className="text-xs text-muted-foreground">Switch inspection tools without losing frame position.</p>
        </div>
        <SegmentedControl size="xs" data={['Compare', 'Lens']} value={mode} onChange={setMode} />
      </div>
      {mode === 'Compare' ? (
        <CompareSlider
          className="h-64 w-full rounded-xl border border-border"
          first={<img src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80" alt="Original RAW" className="h-full w-full object-cover" />}
          second={<img src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80" alt="Monochrome grade" className="h-full w-full object-cover grayscale" />}
        />
      ) : (
        <ImageZoom src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80" alt="Detail inspection" mode="lens" lensZoom={2.8} />
      )}
    </div>
  );
}
