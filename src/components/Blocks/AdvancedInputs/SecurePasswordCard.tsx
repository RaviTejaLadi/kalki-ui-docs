import { useState, type ChangeEvent } from 'react';
import { Button, PasswordInput, Progress } from 'kalki-ui';

export default function SecurePasswordCard() {
  const [pw, setPw] = useState('Kalki@2026!');
  const score = Math.min(100, pw.length * 8 + (/[A-Z]/.test(pw) ? 15 : 0) + (/[0-9]/.test(pw) ? 15 : 0));
  return (
    <div className="mx-auto w-full max-w-md space-y-4 rounded-2xl border border-border bg-card p-5">
      <h3 className="text-sm font-semibold text-foreground">Update Account Password</h3>
      <PasswordInput label="New password" withStrengthMeter value={pw} onChange={(e: ChangeEvent<HTMLInputElement>) => setPw(e.target.value)} />
      <Progress value={score} size="xs" color={score > 75 ? 'success' : 'warning'} label="Policy score" />
      <Button block variant="primary" size="sm">Save Password</Button>
    </div>
  );
}
