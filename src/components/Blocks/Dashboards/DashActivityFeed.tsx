import { useMemo, useState } from 'react';
import { CreditCard, History, Rocket, ShieldCheck, Users } from 'lucide-react';
import { Avatar, AvatarFallback, Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Tag, TagText } from 'kalki-ui';

type CategoryKey = 'All' | 'Deploy' | 'Security' | 'Team' | 'Billing';

interface AuditEvent {
  id: string;
  actor: string;
  initials: string;
  action: string;
  target: string;
  category: Exclude<CategoryKey, 'All'>;
  meta: string;
  time: string;
}

const EVENTS: AuditEvent[] = [
  { id: 'e1', actor: 'Ananya Rao', initials: 'AR', action: 'promoted production build', target: 'v3.2.4 (9c41f0b)', category: 'Deploy', meta: 'us-west-2', time: '6 mins ago' },
  { id: 'e2', actor: 'Marcus Chen', initials: 'MC', action: 'rotated webhook signing secret for', target: 'billing-prod', category: 'Security', meta: 'IP 10.24.18.4', time: '42 mins ago' },
  { id: 'e3', actor: 'Elena Novak', initials: 'EN', action: 'invited 2 new collaborators to', target: 'Design Systems', category: 'Team', meta: 'Role: Editor', time: '2 hours ago' },
  { id: 'e4', actor: 'System Bot', initials: 'SB', action: 'settled monthly invoice', target: '#INV-2026-0118', category: 'Billing', meta: '$299.00 paid', time: '5 hours ago' },
  { id: 'e5', actor: 'Priya Menon', initials: 'PM', action: 'enabled SAML SSO enforcement on', target: 'Production Org', category: 'Security', meta: 'Policy v2', time: 'Yesterday' },
  { id: 'e6', actor: 'Devon Brooks', initials: 'DB', action: 'rolled back staging preview', target: 'pr-842-nav-glass', category: 'Deploy', meta: 'staging', time: '2 days ago' },
  { id: 'e7', actor: 'Ananya Rao', initials: 'AR', action: 'updated seat limit to 50 for', target: 'Core Engineering', category: 'Billing', meta: 'Pro Plan', time: '3 days ago' },
];

const CATEGORY_ICON: Record<Exclude<CategoryKey, 'All'>, typeof Rocket> = {
  Deploy: Rocket,
  Security: ShieldCheck,
  Team: Users,
  Billing: CreditCard,
};

const CATEGORY_VARIANT: Record<Exclude<CategoryKey, 'All'>, 'primary' | 'danger' | 'info' | 'success'> = {
  Deploy: 'primary',
  Security: 'danger',
  Team: 'info',
  Billing: 'success',
};

const DashActivityFeed = () => {
  const [category, setCategory] = useState<CategoryKey>('All');
  const [visibleCount, setVisibleCount] = useState(5);

  const filtered = useMemo(
    () => EVENTS.filter((event) => category === 'All' || event.category === category),
    [category]
  );

  const shown = filtered.slice(0, visibleCount);
  const hasMore = filtered.length > visibleCount;

  return (
    <Card className="mx-auto w-full max-w-3xl shadow-sm">
      <CardHeader className="border-b border-border pb-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-primary"
              style={{ backgroundColor: 'color-mix(in srgb, var(--primary) 12%, transparent)' }}
            >
              <History className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <CardTitle className="text-lg">Activity audit log</CardTitle>
              <CardDescription>Chronological record of deployments, security events, and billing actions.</CardDescription>
            </div>
          </div>
          <Badge variant="outline" pill size="sm" className="font-mono tabular-nums">
            {filtered.length} events
          </Badge>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5" role="group" aria-label="Filter activity by category">
          {(['All', 'Deploy', 'Security', 'Team', 'Billing'] as CategoryKey[]).map((key) => {
            const active = category === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setCategory(key);
                  setVisibleCount(5);
                }}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                  active
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-background text-muted-foreground hover:text-foreground'
                }`}
              >
                {key}
              </button>
            );
          })}
        </div>
      </CardHeader>

      <CardContent className="pt-5">
        {shown.length === 0 ? (
          <div className="py-10 text-center text-xs text-muted-foreground">
            No audit events recorded for this category.
          </div>
        ) : (
          <ol className="relative space-y-5 pl-2">
            {/* Vertical connector line */}
            <div className="absolute bottom-2 left-[1.125rem] top-2 w-px bg-border" aria-hidden="true" />

            {shown.map((event) => {
              const CatIcon = CATEGORY_ICON[event.category];
              return (
                <li key={event.id} className="relative flex items-start gap-3.5">
                  <div className="relative z-10 shrink-0 rounded-full bg-card ring-4 ring-card">
                    <Avatar size="sm">
                      <AvatarFallback className="text-[11px] font-semibold">{event.initials}</AvatarFallback>
                    </Avatar>
                  </div>

                  <div className="min-w-0 flex-1 rounded-xl border border-border bg-background px-3.5 py-3">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <p className="text-sm leading-snug text-foreground">
                        <span className="font-semibold">{event.actor}</span>{' '}
                        <span className="text-muted-foreground">{event.action}</span>{' '}
                        <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] font-medium text-foreground">
                          {event.target}
                        </code>
                      </p>
                      <span className="shrink-0 text-[11px] text-muted-foreground">{event.time}</span>
                    </div>

                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <Tag variant={CATEGORY_VARIANT[event.category]} size="xs" className="inline-flex items-center gap-1">
                        <CatIcon className="h-3 w-3" aria-hidden="true" />
                        <TagText>{event.category}</TagText>
                      </Tag>
                      <span className="font-mono text-[11px] text-muted-foreground">{event.meta}</span>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        )}

        {hasMore && (
          <div className="mt-5 flex justify-center">
            <Button type="button" variant="outline" size="sm" onClick={() => setVisibleCount((prev) => prev + 5)}>
              Load earlier events ({filtered.length - visibleCount} more)
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default DashActivityFeed;
