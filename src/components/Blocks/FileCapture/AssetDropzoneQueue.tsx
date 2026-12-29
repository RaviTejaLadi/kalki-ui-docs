import { Badge, Progress, UploadPreview } from 'kalki-ui';

export default function AssetDropzoneQueue() {
  return (
    <div className="mx-auto w-full max-w-xl space-y-4 rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground">Design Assets Upload</h3>
        <Badge variant="info" pill size="sm">Max 10 MB</Badge>
      </div>
      <UploadPreview accept="image/*,.pdf" multiple hint="Drop PNG, JPG, WebP, or PDF files" />
      <Progress value={48} size="sm" color="primary" striped animated label="Storage quota" />
    </div>
  );
}
