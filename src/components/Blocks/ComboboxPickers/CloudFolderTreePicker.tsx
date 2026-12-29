import { useState } from 'react';
import { Badge, TreeSelect } from 'kalki-ui';

export default function CloudFolderTreePicker() {
  const [folder, setFolder] = useState<string | null>('brand');
  return (
    <div className="mx-auto w-full max-w-md space-y-3 rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground">Move Asset</h3>
        <Badge variant="primary" pill size="sm">{folder ?? 'Root'}</Badge>
      </div>
      <TreeSelect
        label="Target folder"
        value={folder}
        onChange={setFolder}
        data={[
          { value: 'shared', label: 'Shared Drive', children: [{ value: 'brand', label: 'Brand Assets' }, { value: 'specs', label: 'Design Specs' }] },
          { value: 'archive', label: 'Archive' },
        ]}
      />
    </div>
  );
}
