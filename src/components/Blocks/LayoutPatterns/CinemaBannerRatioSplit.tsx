import { AspectRatio, BackgroundImage, Badge } from 'kalki-ui';

export default function CinemaBannerRatioSplit() {
  return (
    <div className="mx-auto grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-[2fr_1fr]">
      <AspectRatio ratio={21 / 9}>
        <BackgroundImage src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80" overlay={0.45} radius="xl" className="flex h-full items-end p-4 text-white">
          <Badge variant="primary" pill size="sm">21:9 Banner</Badge>
        </BackgroundImage>
      </AspectRatio>
      <AspectRatio ratio={3 / 4} className="overflow-hidden rounded-xl border border-border bg-muted/40">
        <div className="flex h-full items-center justify-center font-mono text-xs text-muted-foreground">3:4 Poster</div>
      </AspectRatio>
    </div>
  );
}
