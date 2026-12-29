import { RingProgress, Stat } from 'kalki-ui';

export default function StorageRingDashboard() {
  return (
    <div className="mx-auto flex w-full max-w-xl flex-col items-center gap-6 rounded-2xl border border-border bg-card p-5 sm:flex-row">
      <RingProgress
        size={136}
        thickness={14}
        roundCaps
        sections={[{ value: 44, color: '#007aff' }, { value: 22, color: '#34c759' }, { value: 14, color: '#ff9500' }]}
        label={<span className="font-mono text-sm font-bold text-foreground">80%</span>}
      />
      <div className="flex-1 space-y-2 text-xs">
        <Stat><Stat.Label>Used Capacity</Stat.Label><Stat.Value>800 GB</Stat.Value><Stat.HelpText>of 1 TB Workspace Plan</Stat.HelpText></Stat>
        <div className="flex flex-wrap gap-3 text-[11px] text-muted-foreground">
          <span>● Media 44%</span><span>● Backups 22%</span><span>● Docs 14%</span>
        </div>
      </div>
    </div>
  );
}
