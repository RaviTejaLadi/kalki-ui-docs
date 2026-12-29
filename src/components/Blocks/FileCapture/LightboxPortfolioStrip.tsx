import { useState } from 'react';
import { AspectRatio, Lightbox, SimpleGrid } from 'kalki-ui';

const ITEMS = [
  { src: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80', alt: 'Mountain valley', caption: 'Golden hour ridge' },
  { src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80', alt: 'Sunlit forest', caption: 'Morning haze' },
  { src: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=900&q=80', alt: 'Misty peaks', caption: 'Alpine summit' },
];

export default function LightboxPortfolioStrip() {
  const [idx, setIdx] = useState<number | null>(null);
  return (
    <div className="mx-auto w-full max-w-2xl space-y-3 rounded-2xl border border-border bg-card p-5">
      <h3 className="text-sm font-semibold text-foreground">Studio Portfolio</h3>
      <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="sm">
        {ITEMS.map((item, i) => (
          <button key={item.src} type="button" onClick={() => setIdx(i)} className="cursor-pointer overflow-hidden rounded-xl border border-border">
            <AspectRatio ratio={4 / 3}>
              <img src={item.src} alt={item.alt} className="h-full w-full object-cover" />
            </AspectRatio>
          </button>
        ))}
      </SimpleGrid>
      <Lightbox opened={idx !== null} index={idx ?? 0} onIndexChange={setIdx} onClose={() => setIdx(null)} items={ITEMS} />
    </div>
  );
}
