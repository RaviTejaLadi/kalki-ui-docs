import { Button, Overlay, ThemeIcon } from 'kalki-ui';
import { Lock } from 'lucide-react';

export default function PaywallBlurGate() {
  return (
    <div className="relative mx-auto flex h-48 w-full max-w-xl items-center justify-center overflow-hidden rounded-2xl border border-border bg-card">
      <div className="grid w-full grid-cols-3 gap-4 p-6 text-center opacity-60">
        <div><p className="text-xs text-muted-foreground">MRR</p><p className="font-mono text-xl font-bold">$94.2k</p></div>
        <div><p className="text-xs text-muted-foreground">ARPU</p><p className="font-mono text-xl font-bold">$148</p></div>
        <div><p className="text-xs text-muted-foreground">NRR</p><p className="font-mono text-xl font-bold">118%</p></div>
      </div>
      <Overlay blur={6} opacity={0.45} />
      <div className="relative z-10 flex flex-col items-center gap-2 rounded-xl border border-border bg-card/95 px-6 py-4 text-center shadow-lg">
        <ThemeIcon variant="soft" color="primary" size="md"><Lock size={16} /></ThemeIcon>
        <p className="text-sm font-semibold text-foreground">Pro Analytics Unlocked</p>
        <Button size="xs" variant="primary">Upgrade Plan</Button>
      </div>
    </div>
  );
}
