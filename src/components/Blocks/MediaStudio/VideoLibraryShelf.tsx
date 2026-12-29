import { useState } from 'react';
import { SegmentedControl, SimpleGrid, VideoThumbnail } from 'kalki-ui';

const VIDEOS = [
  { id: '1', cat: 'Guides', title: 'Quickstart in 3 Minutes', poster: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80', duration: 184 },
  { id: '2', cat: 'Guides', title: 'Dark Mode Token Tuning', poster: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80', duration: 245 },
  { id: '3', cat: 'Talks', title: 'Accessible Popovers', poster: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=900&q=80', duration: 412 },
];

export default function VideoLibraryShelf() {
  const [filter, setFilter] = useState('All');
  const shown = filter === 'All' ? VIDEOS : VIDEOS.filter((v) => v.cat === filter);
  return (
    <div className="mx-auto w-full max-w-3xl space-y-4 rounded-2xl border border-border bg-card p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-sm font-semibold text-foreground">Video Library</h3>
        <SegmentedControl size="xs" data={['All', 'Guides', 'Talks']} value={filter} onChange={setFilter} />
      </div>
      <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="sm">
        {shown.map((v) => <VideoThumbnail key={v.id} poster={v.poster} title={v.title} duration={v.duration} />)}
      </SimpleGrid>
    </div>
  );
}
