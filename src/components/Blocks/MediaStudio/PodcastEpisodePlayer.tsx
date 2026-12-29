import { useState } from 'react';
import { AudioPlayer, Badge, Waveform } from 'kalki-ui';

export default function PodcastEpisodePlayer() {
  const [progress, setProgress] = useState(0.42);
  return (
    <div className="mx-auto w-full max-w-2xl space-y-4 rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-foreground">Frontend Craft Podcast · Ep. 19</h3>
          <p className="text-xs text-muted-foreground">Building zero-config component libraries</p>
        </div>
        <Badge variant="info" pill size="sm">Audio</Badge>
      </div>
      <AudioPlayer src="https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3" title="Ep. 19 — Scoped Styling" artist="Kalki UI Team" artwork="https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80" />
      <Waveform peaks={[0.2, 0.55, 0.85, 0.4, 0.9, 0.6, 0.3, 0.75, 0.5, 0.65, 0.95, 0.35, 0.5, 0.8, 0.45]} progress={progress} onSeek={setProgress} height={48} />
    </div>
  );
}
