import { Badge, Button, Progress } from 'kalki-ui';

export default function MultiTierQuotaBar() {
  return (
    <div className="mx-auto w-full max-w-xl space-y-3 rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <div><h3 className="text-sm font-semibold text-foreground">Monthly Build Minutes</h3><p className="text-xs text-muted-foreground">780 / 1,000 included minutes used</p></div>
        <Badge variant="warning" pill size="sm">78%</Badge>
      </div>
      <Progress.Root size="lg">
        <Progress.Section value={40} color="primary"><Progress.Label>Prod 40%</Progress.Label></Progress.Section>
        <Progress.Section value={24} color="info"><Progress.Label>PR 24%</Progress.Label></Progress.Section>
        <Progress.Section value={14} color="warning"><Progress.Label>Cron 14%</Progress.Label></Progress.Section>
      </Progress.Root>
      <div className="flex justify-end"><Button size="xs" variant="outline">Add Capacity</Button></div>
    </div>
  );
}
