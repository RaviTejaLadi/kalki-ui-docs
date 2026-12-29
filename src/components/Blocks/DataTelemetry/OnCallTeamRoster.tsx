import { Badge, Persona } from 'kalki-ui';

const TEAM = [
  { name: 'Ravi Teja', role: 'Primary · API', initials: 'RT', status: 'online' as const },
  { name: 'Maya Lin', role: 'Secondary · UI', initials: 'ML', status: 'busy' as const },
  { name: 'Alex Kim', role: 'Escalation · Infra', initials: 'AK', status: 'away' as const },
];

export default function OnCallTeamRoster() {
  return (
    <div className="mx-auto w-full max-w-md space-y-2.5 rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between pb-1">
        <h3 className="text-sm font-semibold text-foreground">On-Call Rotation</h3>
        <Badge variant="primary" pill size="sm">Week 52</Badge>
      </div>
      {TEAM.map((m) => (
        <div key={m.name} className="rounded-xl border border-border/70 px-3 py-2">
          <Persona name={m.name} description={m.role} initials={m.initials} status={m.status} size="sm" />
        </div>
      ))}
    </div>
  );
}
