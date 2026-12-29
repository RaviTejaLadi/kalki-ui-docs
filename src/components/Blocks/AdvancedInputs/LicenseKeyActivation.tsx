import { useState } from 'react';
import { Button, CopyButton, MaskInput } from 'kalki-ui';

export default function LicenseKeyActivation() {
  const [key, setKey] = useState('KLKI2026PROD');
  return (
    <div className="mx-auto w-full max-w-md space-y-4 rounded-2xl border border-border bg-card p-5">
      <h3 className="text-sm font-semibold text-foreground">Activate Pro License</h3>
      <MaskInput label="License key" mask="aaaa-9999-****" value={key} onChange={(m) => setKey(m)} />
      <div className="flex items-center justify-between gap-2">
        <CopyButton value={key} label="Copy key" copiedLabel="Copied!" />
        <Button variant="primary" size="sm">Activate</Button>
      </div>
    </div>
  );
}
