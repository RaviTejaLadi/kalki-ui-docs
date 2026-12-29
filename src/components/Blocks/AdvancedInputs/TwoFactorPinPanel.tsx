import { useState } from 'react';
import { Badge, Button, PinInput } from 'kalki-ui';

export default function TwoFactorPinPanel() {
  const [code, setCode] = useState('');
  return (
    <div className="mx-auto flex w-full max-w-sm flex-col items-center gap-4 rounded-2xl border border-border bg-card p-6 text-center">
      <Badge variant="primary" pill size="sm">2FA Required</Badge>
      <div>
        <h3 className="text-sm font-semibold text-foreground">Enter 6-Digit Code</h3>
        <p className="mt-1 text-xs text-muted-foreground">Paste or type the code from your authenticator app.</p>
      </div>
      <PinInput length={6} value={code} onChange={setCode} />
      <Button variant="primary" size="sm" block disabled={code.length < 6}>Verify &amp; Continue</Button>
    </div>
  );
}
