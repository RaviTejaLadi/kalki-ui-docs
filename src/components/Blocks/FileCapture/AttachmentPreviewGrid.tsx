import { Badge, FilePreview, SimpleGrid } from 'kalki-ui';

export default function AttachmentPreviewGrid() {
  return (
    <div className="mx-auto w-full max-w-2xl space-y-3 rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground">Ticket #418 Attachments</h3>
        <Badge variant="outline" pill size="sm">2 files</Badge>
      </div>
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="sm">
        <FilePreview src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80" name="layout-issue.jpg" mimeType="image/jpeg" sizeLabel="1.4 MB" />
        <FilePreview src="/release-logs.zip" name="release-logs.zip" sizeLabel="18.2 MB" />
      </SimpleGrid>
    </div>
  );
}
