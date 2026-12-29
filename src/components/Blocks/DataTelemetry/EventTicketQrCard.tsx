import { Badge, CopyButton, QRCode } from 'kalki-ui';

export default function EventTicketQrCard() {
  return (
    <div className="mx-auto flex w-full max-w-md flex-col items-center gap-5 rounded-2xl border border-border bg-card p-5 sm:flex-row">
      <QRCode value="https://kalki-ui.vercel.app/ticket/2026-042" size={116} />
      <div className="space-y-2 text-center sm:text-left">
        <Badge variant="primary" pill size="sm">VIP Pass</Badge>
        <h3 className="text-base font-bold text-foreground">Kalki Conf 2026</h3>
        <p className="text-xs text-muted-foreground">Hall B · Gate 4 · Row 02</p>
        <CopyButton value="KCONF-2026-042" label="Copy ID" copiedLabel="Copied!" />
      </div>
    </div>
  );
}
