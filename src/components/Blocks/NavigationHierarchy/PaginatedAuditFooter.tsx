import { useState } from 'react';
import { Badge, Pagination, SegmentedControl } from 'kalki-ui';

export default function PaginatedAuditFooter() {
  const [page, setPage] = useState(2);
  const [size, setSize] = useState('25');
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col items-center justify-between gap-3 rounded-2xl border border-border bg-card px-4 py-3 sm:flex-row">
      <div className="flex items-center gap-2">
        <Badge variant="outline" pill size="sm">Page {page} / 10</Badge>
        <SegmentedControl size="xs" data={['10', '25', '50']} value={size} onChange={setSize} />
      </div>
      <Pagination total={10} value={page} onChange={setPage} size="sm" withEdges />
    </div>
  );
}
