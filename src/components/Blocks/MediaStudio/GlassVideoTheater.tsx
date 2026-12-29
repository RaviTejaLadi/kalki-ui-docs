import { SimpleGrid, VideoPlayer, VideoThumbnail } from 'kalki-ui';

export default function GlassVideoTheater() {
  return (
    <div className="mx-auto w-full max-w-3xl space-y-4 rounded-2xl border border-border bg-card p-5">
      <VideoPlayer src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4" poster="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=900&q=80" title="Kalki UI v3.3 Tour" playbackRates={[0.5, 1, 1.5, 2]} />
      <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="sm">
        <VideoThumbnail poster="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80" title="01 · Scoped CSS" duration={142} />
        <VideoThumbnail poster="https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80" title="02 · Compound API" duration={218} />
        <VideoThumbnail poster="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=900&q=80" title="03 · Blocks" duration={185} />
      </SimpleGrid>
    </div>
  );
}
