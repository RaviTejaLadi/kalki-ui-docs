import { Badge, Divider, ScreenCapture } from 'kalki-ui';

export default function BugReportRecorder() {
  return (
    <div className="mx-auto w-full max-w-md space-y-3 rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground">Record Reproduction Clip</h3>
        <Badge variant="warning" pill size="sm">WebM</Badge>
      </div>
      <Divider />
      <ScreenCapture />
    </div>
  );
}
