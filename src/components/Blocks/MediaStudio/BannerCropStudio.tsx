import { AspectRatio, Badge, Group, ImageCropper } from 'kalki-ui';

export default function BannerCropStudio() {
  return (
    <div className="mx-auto w-full max-w-2xl space-y-4 rounded-2xl border border-border bg-card p-5">
      <Group justify="between" align="center">
        <div>
          <h3 className="text-sm font-semibold text-foreground">OpenGraph Cover Framing</h3>
          <p className="text-xs text-muted-foreground">Recommended export: 1200 × 675 px.</p>
        </div>
        <Badge variant="info" pill size="sm">16:9 Safe</Badge>
      </Group>
      <AspectRatio ratio={16 / 9} className="overflow-hidden rounded-xl border border-border bg-muted/30">
        <ImageCropper src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80" defaultAspectRatio="16:9" />
      </AspectRatio>
    </div>
  );
}
