import { useState } from 'react';
import { Badge, CopyButton, JsonInput } from 'kalki-ui';

export default function WebhookJsonConsole() {
  const [payload, setPayload] = useState('{\n  "event": "release.published",\n  "version": "3.3.0"\n}');
  return (
    <div className="mx-auto w-full max-w-lg space-y-3 rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground">Webhook Test Event</h3>
        <Badge variant="success" pill size="sm">JSON</Badge>
      </div>
      <JsonInput label="Payload" rows={5} value={payload} onChange={setPayload} />
      <div className="flex justify-end"><CopyButton value={payload} label="Copy JSON" copiedLabel="Copied!" /></div>
    </div>
  );
}
