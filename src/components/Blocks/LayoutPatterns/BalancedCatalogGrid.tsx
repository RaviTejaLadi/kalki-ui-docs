import { AspectRatio, Badge, SimpleGrid } from 'kalki-ui';

export default function BalancedCatalogGrid() {
  return (
    <div className="mx-auto w-full max-w-3xl">
      <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="sm">
        {['Starter', 'Studio', 'Enterprise'].map((tier) => (
          <div key={tier} className="overflow-hidden rounded-2xl border border-border bg-card">
            <AspectRatio ratio={16 / 10} className="bg-muted/40">
              <div className="flex items-center justify-center font-mono text-xs text-muted-foreground">16:10</div>
            </AspectRatio>
            <div className="flex items-center justify-between p-3"><span className="text-xs font-semibold">{tier}</span><Badge variant="outline" size="sm">Kit</Badge></div>
          </div>
        ))}
      </SimpleGrid>
    </div>
  );
}
