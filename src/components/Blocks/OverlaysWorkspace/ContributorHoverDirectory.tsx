import { Badge, HoverCard, Persona } from 'kalki-ui';

const AUTHORS = [
  { handle: '@ravi', name: 'Ravi Teja', role: 'Maintainer', initials: 'RT', status: 'online' as const },
  { handle: '@maya', name: 'Maya Lin', role: 'Design Lead', initials: 'ML', status: 'away' as const },
];

export default function ContributorHoverDirectory() {
  return (
    <div className="mx-auto flex w-full max-w-md flex-wrap items-center justify-center gap-4 rounded-2xl border border-border bg-card p-6">
      {AUTHORS.map((a) => (
        <HoverCard key={a.handle}>
          <HoverCard.Target>
            <button type="button" className="cursor-pointer rounded-full border border-border bg-muted/50 px-3 py-1.5 text-xs font-semibold hover:bg-muted">
              {a.handle}
            </button>
          </HoverCard.Target>
          <HoverCard.Dropdown>
            <div className="space-y-2 p-1">
              <Persona name={a.name} description={a.role} initials={a.initials} status={a.status} size="sm" />
              <Badge variant="primary" pill size="sm">Core Team</Badge>
            </div>
          </HoverCard.Dropdown>
        </HoverCard>
      ))}
    </div>
  );
}
