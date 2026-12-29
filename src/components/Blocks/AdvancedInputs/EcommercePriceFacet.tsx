import { useState } from 'react';
import { Chip, ChipGroup, RangeSlider } from 'kalki-ui';

export default function EcommercePriceFacet() {
  const [price, setPrice] = useState<[number, number]>([40, 260]);
  return (
    <div className="mx-auto w-full max-w-md space-y-4 rounded-2xl border border-border bg-card p-5">
      <h3 className="text-sm font-semibold text-foreground">Filter Catalog</h3>
      <RangeSlider label="Price Range" min={0} max={500} value={price} onChange={setPrice} showValue formatValue={(v) => `$${v}`} />
      <div className="space-y-2">
        <span className="text-xs font-medium text-muted-foreground">Category</span>
        <ChipGroup multiple size="sm" defaultValue={['audio']}>
          <Chip value="audio" variant="outline">Audio</Chip>
          <Chip value="displays" variant="outline">Displays</Chip>
          <Chip value="cables" variant="outline">Cables</Chip>
        </ChipGroup>
      </div>
    </div>
  );
}
