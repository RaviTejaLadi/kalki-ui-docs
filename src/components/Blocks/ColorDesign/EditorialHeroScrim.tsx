import { BackgroundImage, Badge, Button } from 'kalki-ui';

export default function EditorialHeroScrim() {
  return (
    <div className="mx-auto w-full max-w-2xl">
      <BackgroundImage src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=900&q=80" overlay={0.55} radius="xl" className="flex h-56 flex-col items-start justify-between p-6 text-white">
        <Badge variant="primary" pill size="sm">Featured Guide</Badge>
        <div className="space-y-2">
          <h3 className="text-xl font-bold tracking-tight">Crafted Light &amp; Dark Surfaces</h3>
          <p className="max-w-md text-xs text-white/85">Calibrated macOS elevation, translucency, and contrast across every viewport.</p>
          <Button size="sm" variant="light">Explore Tokens</Button>
        </div>
      </BackgroundImage>
    </div>
  );
}
