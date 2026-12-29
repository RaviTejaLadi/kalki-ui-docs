import { Alert, AlertBody, Badge, CameraCapture } from 'kalki-ui';

export default function IdentityCameraCard() {
  return (
    <div className="mx-auto w-full max-w-md space-y-3 rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground">Profile Snapshot</h3>
        <Badge variant="outline" pill size="sm">Local Only</Badge>
      </div>
      <CameraCapture />
      <Alert variant="info"><AlertBody className="text-xs">Camera tracks stop automatically when you leave this page.</AlertBody></Alert>
    </div>
  );
}
