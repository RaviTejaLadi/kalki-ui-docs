import { CopyButton, PinInput, QRCode } from 'kalki-ui';

export default function TotpEnrollmentPanel() {
  return (
    <div className="mx-auto grid w-full max-w-xl items-center gap-5 rounded-2xl border border-border bg-card p-5 sm:grid-cols-[auto_1fr]">
      <QRCode value="otpauth://totp/KalkiUI:admin@acme.dev?secret=JBSWY3DPEHPK3PXP" size={128} />
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-foreground">Link Authenticator App</h3>
        <CopyButton value="JBSWY3DPEHPK3PXP" label="Copy secret" copiedLabel="Copied!" />
        <PinInput length={6} label="Verify 6-digit token" />
      </div>
    </div>
  );
}
