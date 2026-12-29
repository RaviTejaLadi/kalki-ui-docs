import { useState } from 'react';
import { Badge, Button, LoadingOverlay } from 'kalki-ui';

export default function AsyncTableScrimCard() {
  const [loading, setLoading] = useState(false);
  const refresh = () => {
    setLoading(true);
    window.setTimeout(() => setLoading(false), 1200);
  };
  return (
    <div className="mx-auto w-full max-w-md space-y-3 rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground">Live Orders</h3>
        <Button size="xs" variant="outline" onClick={refresh}>Refresh</Button>
      </div>
      <div className="relative space-y-2 overflow-hidden rounded-xl border border-border p-3 text-xs">
        <LoadingOverlay visible={loading} />
        <div className="flex justify-between"><span>#1041 · Studio Monitor</span><Badge variant="success" size="sm">Paid</Badge></div>
        <div className="flex justify-between"><span>#1042 · USB-C Hub</span><Badge variant="warning" size="sm">Pending</Badge></div>
      </div>
    </div>
  );
}
