import { useState } from 'react';
import { ColorInput, Divider } from 'kalki-ui';

export default function ThemeTokenTableCard() {
  const [primary, setPrimary] = useState('#007aff');
  const [success, setSuccess] = useState('#34c759');
  const [warning, setWarning] = useState('#ff9500');
  return (
    <div className="mx-auto w-full max-w-md space-y-3 rounded-2xl border border-border bg-card p-5">
      <h3 className="text-sm font-semibold text-foreground">Semantic Theme Tokens</h3>
      <Divider />
      <ColorInput label="Primary" value={primary} onChange={setPrimary} />
      <ColorInput label="Success" value={success} onChange={setSuccess} />
      <ColorInput label="Warning" value={warning} onChange={setWarning} />
    </div>
  );
}
