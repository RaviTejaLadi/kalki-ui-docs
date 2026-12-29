import { Badge, CopyButton, Timeline } from 'kalki-ui';

export default function DeploymentAuditTimeline() {
  return (
    <div className="mx-auto w-full max-w-md space-y-4 rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <Badge variant="success" pill size="sm">Live</Badge>
        <CopyButton value="9a4f21d" label="9a4f21d" copiedLabel="Copied!" />
      </div>
      <Timeline active={2}>
        <Timeline.Item title="Queued">21:10 UTC · GitHub push</Timeline.Item>
        <Timeline.Item title="Compiled">21:11 UTC · 149 entries</Timeline.Item>
        <Timeline.Item title="Promoted">21:12 UTC · Edge global</Timeline.Item>
      </Timeline>
    </div>
  );
}
