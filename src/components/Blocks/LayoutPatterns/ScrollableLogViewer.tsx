import { Badge, ContentScrollable, Divider } from 'kalki-ui';

const LOGS = Array.from({ length: 14 }, (_, i) => `[21:1${i % 10}:04] INFO  Worker node-${i + 1} healthy`);

export default function ScrollableLogViewer() {
  return (
    <div className="mx-auto w-full max-w-xl space-y-2 rounded-2xl border border-border bg-card p-4">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-foreground">Runtime Logs (hover to scroll)</span>
        <Badge variant="success" pill size="sm">Streaming</Badge>
      </div>
      <Divider />
      <ContentScrollable height="160px" className="font-mono text-[11px] text-muted-foreground">
        {LOGS.map((line) => <div key={line} className="py-1">{line}</div>)}
      </ContentScrollable>
    </div>
  );
}
