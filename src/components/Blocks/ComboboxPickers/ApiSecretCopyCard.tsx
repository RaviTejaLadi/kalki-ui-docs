import { Badge, CopyButton, Kbd } from 'kalki-ui';

export default function ApiSecretCopyCard() {
  return (
    <div className="mx-auto flex w-full max-w-lg flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card p-5">
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-semibold text-foreground">Secret Access Key</h3>
          <Badge variant="warning" pill size="sm">Sensitive</Badge>
        </div>
        <p className="font-mono text-xs text-muted-foreground">sk_live_••••••••••••••••8f1c</p>
      </div>
      <div className="flex items-center gap-2">
        <span className="hidden text-[11px] text-muted-foreground sm:inline-flex items-center gap-1"><Kbd size="xs">⌘</Kbd><Kbd size="xs">C</Kbd></span>
        <CopyButton value="sk_live_demo_8f1c" label="Copy key" copiedLabel="Copied!" />
      </div>
    </div>
  );
}
