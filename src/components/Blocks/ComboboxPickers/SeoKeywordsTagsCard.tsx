import { useState } from 'react';
import { Badge, CopyButton, TagsInput } from 'kalki-ui';

export default function SeoKeywordsTagsCard() {
  const [tags, setTags] = useState(['react', 'macos-ui', 'typescript', 'blocks']);
  return (
    <div className="mx-auto w-full max-w-md space-y-3 rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground">SEO Meta Keywords</h3>
        <Badge variant="outline" pill size="sm">{tags.length} tags</Badge>
      </div>
      <TagsInput value={tags} onChange={setTags} placeholder="Add keyword and press Enter…" />
      <CopyButton value={tags.join(', ')} label="Copy CSV tags" copiedLabel="Copied!" />
    </div>
  );
}
