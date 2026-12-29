import { Badge, MediaPlayer, Progress } from 'kalki-ui';

export default function CourseMediaPlaylist() {
  return (
    <div className="mx-auto w-full max-w-2xl space-y-4 rounded-2xl border border-border bg-card p-5">
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-foreground">Module 3: Media &amp; Overlays</h3>
          <Badge variant="primary" pill size="sm">64% Complete</Badge>
        </div>
        <Progress value={64} size="sm" color="primary" label="Course progress" />
      </div>
      <MediaPlayer
        items={[
          { id: 'v1', type: 'video', src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4', title: 'Lesson 1 · Video Controls', poster: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80' },
          { id: 'a1', type: 'audio', src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3', title: 'Lesson 2 · Audio Summary' },
        ]}
      />
    </div>
  );
}
