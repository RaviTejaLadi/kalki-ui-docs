import { ActionIcon, Group, Tooltip } from 'kalki-ui';
import { Bell, Bookmark, Share2, Star } from 'lucide-react';

export default function IconHintCluster() {
  return (
    <div className="flex min-h-[8rem] items-center justify-center rounded-2xl border border-border bg-card p-6">
      <Group gap="sm">
        <Tooltip label="Star repository" position="top"><ActionIcon aria-label="Star" variant="outline"><Star size={15} /></ActionIcon></Tooltip>
        <Tooltip label="Save bookmark" position="top-start"><ActionIcon aria-label="Bookmark" variant="outline"><Bookmark size={15} /></ActionIcon></Tooltip>
        <Tooltip label="Notifications" position="bottom"><ActionIcon aria-label="Notifications" variant="outline"><Bell size={15} /></ActionIcon></Tooltip>
        <Tooltip label="Share page" position="right"><ActionIcon aria-label="Share" variant="primary"><Share2 size={15} /></ActionIcon></Tooltip>
      </Group>
    </div>
  );
}
