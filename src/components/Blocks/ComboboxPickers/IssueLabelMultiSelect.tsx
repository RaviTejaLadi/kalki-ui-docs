import { useState } from 'react';
import { Badge, Button, MultiSelect } from 'kalki-ui';

export default function IssueLabelMultiSelect() {
  const [labels, setLabels] = useState(['ui', 'accessibility']);
  return (
    <div className="mx-auto w-full max-w-md space-y-4 rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground">PR #209 Labels</h3>
        <Badge variant="info" pill size="sm">{labels.length} selected</Badge>
      </div>
      <MultiSelect label="Assign labels" searchable value={labels} onChange={setLabels} data={['ui', 'accessibility', 'docs', 'performance', 'bug']} />
      <Button variant="primary" size="sm">Update PR</Button>
    </div>
  );
}
