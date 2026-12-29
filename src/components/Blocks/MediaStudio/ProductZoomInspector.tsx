import { ActionIcon, Badge, ImageZoom, Rating } from 'kalki-ui';
import { Heart, ShoppingBag } from 'lucide-react';

export default function ProductZoomInspector() {
  return (
    <div className="mx-auto grid w-full max-w-3xl gap-5 rounded-2xl border border-border bg-card p-5 sm:grid-cols-[1.3fr_1fr]">
      <ImageZoom src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80" alt="Alpine camera lens scene" mode="both" />
      <div className="flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <Badge variant="primary" pill size="sm">In Stock</Badge>
          <h3 className="text-lg font-bold tracking-tight text-foreground">Nordic Print Series #04</h3>
          <Rating value={4.5} fractions={2} readOnly size="sm" />
          <p className="text-xs leading-relaxed text-muted-foreground">Archival matte cotton print inspected at 300 DPI. Hover the preview to inspect grain detail.</p>
        </div>
        <div className="flex items-center gap-2 border-t border-border/70 pt-4">
          <span className="font-mono text-xl font-bold text-foreground">$129</span>
          <div className="ml-auto flex items-center gap-2">
            <ActionIcon aria-label="Save print" variant="outline"><Heart size={15} /></ActionIcon>
            <ActionIcon aria-label="Add to bag" variant="primary"><ShoppingBag size={15} /></ActionIcon>
          </div>
        </div>
      </div>
    </div>
  );
}
