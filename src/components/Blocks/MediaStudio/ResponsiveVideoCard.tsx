import { Badge, CopyButton, Video } from 'kalki-ui';

export default function ResponsiveVideoCard() {
  return (
    <div className="mx-auto w-full max-w-2xl overflow-hidden rounded-2xl border border-border bg-card">
      <Video src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4" poster="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80" controls playsInline aspectRatio="16/9" />
      <div className="flex flex-wrap items-center justify-between gap-3 p-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold text-foreground">Design Tokens Overview</h3>
            <Badge variant="success" pill size="sm">HD</Badge>
          </div>
          <p className="mt-0.5 text-xs text-muted-foreground">Recorded walkthrough · CC0 sample video</p>
        </div>
        <CopyButton value="https://kalki-ui.vercel.app/components/video" label="Share clip" copiedLabel="Copied!" />
      </div>
    </div>
  );
}
