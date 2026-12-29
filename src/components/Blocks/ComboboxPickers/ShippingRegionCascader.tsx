import { useState } from 'react';
import { Badge, Cascader } from 'kalki-ui';

export default function ShippingRegionCascader() {
  const [path, setPath] = useState<string[]>([]);
  return (
    <div className="mx-auto w-full max-w-md space-y-3 rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground">Shipping Destination</h3>
        <Badge variant="outline" pill size="sm">{path.length ? path.join(' / ') : 'Pick'}</Badge>
      </div>
      <Cascader
        label="Country / Region"
        value={path}
        onChange={setPath}
        options={[
          { value: 'us', label: 'United States', children: [{ value: 'ca', label: 'California' }, { value: 'ny', label: 'New York' }] },
          { value: 'in', label: 'India', children: [{ value: 'ka', label: 'Karnataka' }, { value: 'ts', label: 'Telangana' }] },
        ]}
      />
    </div>
  );
}
