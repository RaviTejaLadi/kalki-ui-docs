import { useState } from 'react';
import { Badge, Chip, ChipGroup, SegmentedControl } from 'kalki-ui';

export default function AnalyticsPeriodToolbar() {
  const [range, setRange] = useState('30D');
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-3 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="primary" pill size="sm">{range}</Badge>
        <ChipGroup multiple size="xs" defaultValue={['web']}>
          <Chip value="web" variant="subtle">Web</Chip>
          <Chip value="ios" variant="subtle">iOS</Chip>
          <Chip value="api" variant="subtle">API</Chip>
        </ChipGroup>
      </div>
      <SegmentedControl size="xs" data={['24H', '7D', '30D', '1Y']} value={range} onChange={setRange} />
    </div>
  );
}
