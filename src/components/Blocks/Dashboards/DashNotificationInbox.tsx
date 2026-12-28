import { useMemo, useState } from 'react';
import { Bell, CheckCheck, MessageSquare, Rocket, ShieldAlert, X } from 'lucide-react';
import { Badge, Button, Card, CardContent, CardHeader, CardTitle } from 'kalki-ui';

interface NotificationItem {
  id: string;
  title: string;
  body: string;
  time: string;
  unread: boolean;
  kind: 'deploy' | 'comment' | 'security';
}

const INITIAL_ITEMS: NotificationItem[] = [
  { id: 'n1', title: 'Production deploy succeeded', body: 'Release v3.2.4 is now live across all regions.', time: '5m ago', unread: true, kind: 'deploy' },
  { id: 'n2', title: 'Elena mentioned you in #design', body: '“Can we align the OTP box border radius with inputs?”', time: '28m ago', unread: true, kind: 'comment' },
  { id: 'n3', title: 'New sign-in from macOS Chrome', body: 'San Francisco, CA · verified via authenticator app.', time: '2h ago', unread: true, kind: 'security' },
  { id: 'n4', title: 'Weekly usage digest ready', body: 'Workspace build minutes reached 94% of monthly quota.', time: 'Yesterday', unread: false, kind: 'deploy' },
];

const KIND_META: Record<NotificationItem['kind'], { icon: typeof Bell; color: string }> = {
  deploy: { icon: Rocket, color: 'var(--success)' },
  comment: { icon: MessageSquare, color: 'var(--primary)' },
  security: { icon: ShieldAlert, color: 'var(--warning)' },
};

const DashNotificationInbox = () => {
  const [items, setItems] = useState<NotificationItem[]>(INITIAL_ITEMS);
  const [tab, setTab] = useState<'all' | 'unread'>('all');

  const unreadCount = useMemo(() => items.filter((item) => item.unread).length, [items]);
  const visible = useMemo(
    () => (tab === 'unread' ? items.filter((item) => item.unread) : items),
    [items, tab]
  );

  const toggleRead = (id: string) => {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, unread: !item.unread } : item)));
  };

  const dismissItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const markAllRead = () => {
    setItems((prev) => prev.map((item) => ({ ...item, unread: false })));
  };

  return (
    <Card className="w-full max-w-md shadow-sm">
      <CardHeader className="space-y-3 border-b border-border pb-3.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <CardTitle className="text-[1rem] leading-6">Notifications</CardTitle>
            {unreadCount > 0 && (
              <Badge variant="primary" pill size="sm" className="font-mono tabular-nums">
                {unreadCount} new
              </Badge>
            )}
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={unreadCount === 0}
            onClick={markAllRead}
            className="gap-1 px-2 text-xs"
          >
            <CheckCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Mark all read
          </Button>
        </div>

        <div
          role="tablist"
          aria-label="Filter notifications"
          className="inline-flex w-full rounded-lg border border-border bg-muted/60 p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'all'}
            onClick={() => setTab('all')}
            className={`flex-1 rounded-md py-1 text-xs font-semibold transition-colors ${
              tab === 'all' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            All ({items.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'unread'}
            onClick={() => setTab('unread')}
            className={`flex-1 rounded-md py-1 text-xs font-semibold transition-colors ${
              tab === 'unread' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Unread ({unreadCount})
          </button>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        {visible.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
            <span
              className="mb-3 flex h-10 w-10 items-center justify-center rounded-full text-success"
              style={{ backgroundColor: 'color-mix(in srgb, var(--success) 14%, transparent)' }}
            >
              <CheckCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="text-sm font-semibold text-foreground">You&apos;re all caught up</p>
            <p className="mt-1 text-xs text-muted-foreground">No unread alerts right now.</p>
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {visible.map((item) => {
              const meta = KIND_META[item.kind];
              const Icon = meta.icon;
              return (
                <li
                  key={item.id}
                  className={`flex items-start gap-3 px-4 py-3.5 transition-colors hover:bg-muted/40 ${
                    item.unread ? 'bg-muted/20' : ''
                  }`}
                >
                  <span
                    className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                    style={{
                      backgroundColor: `color-mix(in srgb, ${meta.color} 14%, transparent)`,
                      color: meta.color,
                    }}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>

                  <button
                    type="button"
                    onClick={() => toggleRead(item.id)}
                    className="min-w-0 flex-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 rounded"
                  >
                    <div className="flex items-center gap-2">
                      {item.unread && (
                        <span className="h-2 w-2 shrink-0 rounded-full bg-primary" aria-label="Unread" />
                      )}
                      <span className="truncate text-sm font-semibold text-foreground">{item.title}</span>
                    </div>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{item.body}</p>
                    <span className="mt-1 inline-block text-[11px] text-muted-foreground">{item.time}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => dismissItem(item.id)}
                    aria-label={`Dismiss notification: ${item.title}`}
                    className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  );
};

export default DashNotificationInbox;
