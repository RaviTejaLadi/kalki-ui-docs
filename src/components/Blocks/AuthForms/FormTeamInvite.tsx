import { useId, useState, type FormEvent } from 'react';
import { MailPlus, RefreshCw, Trash2, Users } from 'lucide-react';
import { Alert, AlertBody, Avatar, AvatarFallback, Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Dropdown, Tag, TagText } from 'kalki-ui';

type RoleValue = 'Owner' | 'Admin' | 'Editor' | 'Viewer';

interface PendingInvite {
  id: string;
  email: string;
  initials: string;
  role: RoleValue;
  sentAt: string;
}

const TOTAL_SEATS = 10;
const ACTIVE_MEMBERS = 4;

const INITIAL_INVITES: PendingInvite[] = [
  { id: 'inv-1', email: 'sara.kim@acme.dev', initials: 'SK', role: 'Admin', sentAt: 'Sent 2 hours ago' },
  { id: 'inv-2', email: 'devon.brooks@acme.dev', initials: 'DB', role: 'Editor', sentAt: 'Sent yesterday' },
];

const getInitials = (email: string) => {
  const local = email.split('@')[0] ?? '';
  const parts = local.split(/[._-]/).filter(Boolean);
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return local.slice(0, 2).toUpperCase() || 'TM';
};

const ROLE_VARIANT: Record<RoleValue, 'primary' | 'info' | 'secondary' | 'light'> = {
  Owner: 'primary',
  Admin: 'info',
  Editor: 'secondary',
  Viewer: 'light',
};

const FormTeamInvite = () => {
  const emailId = useId();
  const roleLabelId = useId();

  const [email, setEmail] = useState('');
  const [role, setRole] = useState<RoleValue>('Editor');
  const [invites, setInvites] = useState<PendingInvite[]>(INITIAL_INVITES);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const usedSeats = ACTIVE_MEMBERS + invites.length;
  const seatPercent = Math.min(100, Math.round((usedSeats / TOTAL_SEATS) * 100));

  const handleInvite = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleaned = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setError('Enter a valid collaborator email address.');
      return;
    }
    if (invites.some((item) => item.email === cleaned)) {
      setError(`${cleaned} already has a pending invitation.`);
      return;
    }
    if (usedSeats >= TOTAL_SEATS) {
      setError('All workspace seats are currently allocated. Remove an invite or upgrade your plan.');
      return;
    }

    const nextInvite: PendingInvite = {
      id: `inv-${Date.now()}`,
      email: cleaned,
      initials: getInitials(cleaned),
      role,
      sentAt: 'Just now',
    };
    setInvites((prev) => [nextInvite, ...prev]);
    setEmail('');
    setError('');
    setNotice(`Invitation sent to ${cleaned} as ${role}.`);
  };

  const handleRoleUpdate = (id: string, nextRole: string) => {
    setInvites((prev) =>
      prev.map((item) => (item.id === id ? { ...item, role: nextRole as RoleValue } : item))
    );
    setNotice(`Updated pending invite role to ${nextRole}.`);
  };

  const handleResend = (invite: PendingInvite) => {
    setInvites((prev) => prev.map((item) => (item.id === invite.id ? { ...item, sentAt: 'Resent just now' } : item)));
    setNotice(`Resent invitation to ${invite.email}.`);
  };

  const handleRemove = (invite: PendingInvite) => {
    setInvites((prev) => prev.filter((item) => item.id !== invite.id));
    setNotice(`Revoked pending invite for ${invite.email}.`);
  };

  return (
    <Card className="mx-auto w-full max-w-3xl shadow-sm">
      <CardHeader className="border-b border-border pb-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-primary"
              style={{ backgroundColor: 'color-mix(in srgb, var(--primary) 12%, transparent)' }}
            >
              <Users className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <CardTitle className="text-lg">Invite collaborators</CardTitle>
              <CardDescription>Add teammates and assign workspace permissions before they join.</CardDescription>
            </div>
          </div>
          <Badge variant="outline" pill size="sm" className="font-mono tabular-nums">
            {usedSeats} / {TOTAL_SEATS} seats
          </Badge>
        </div>

        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-muted" aria-hidden="true">
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{ width: `${seatPercent}%` }}
          />
        </div>
      </CardHeader>

      <CardContent className="space-y-5 pt-5">
        {error && (
          <Alert variant="danger" role="alert">
            <AlertBody className="mt-0">{error}</AlertBody>
          </Alert>
        )}

        {notice && (
          <Alert variant="success" role="status">
            <AlertBody className="mt-0">{notice}</AlertBody>
          </Alert>
        )}

        <form onSubmit={handleInvite} className="grid grid-cols-1 gap-3 sm:grid-cols-12" noValidate>
          <div className="space-y-1.5 sm:col-span-6">
            <label htmlFor={emailId} className="block text-xs font-medium text-foreground">
              Email address
            </label>
            <input
              id={emailId}
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError('');
              }}
              placeholder="teammate@company.com"
              className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"
            />
          </div>

          <div className="space-y-1.5 sm:col-span-3">
            <span id={roleLabelId} className="block text-xs font-medium text-foreground">
              Role
            </span>
            <Dropdown value={role} onValueChange={(value) => setRole(value as RoleValue)}>
              <Dropdown.Trigger aria-labelledby={roleLabelId} className="h-9 w-full rounded-lg">
                <Dropdown.Value />
              </Dropdown.Trigger>
              <Dropdown.Content>
                <Dropdown.Item value="Admin">Admin</Dropdown.Item>
                <Dropdown.Item value="Editor">Editor</Dropdown.Item>
                <Dropdown.Item value="Viewer">Viewer</Dropdown.Item>
              </Dropdown.Content>
            </Dropdown>
          </div>

          <div className="flex items-end sm:col-span-3">
            <Button type="submit" variant="primary" className="h-9 w-full justify-center gap-1.5">
              <MailPlus className="h-4 w-4" aria-hidden="true" />
              Send invite
            </Button>
          </div>
        </form>

        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Pending invitations ({invites.length})
            </h3>
          </div>

          {invites.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border bg-muted/25 px-4 py-8 text-center text-xs text-muted-foreground">
              No pending invites. Use the form above to add a collaborator.
            </div>
          ) : (
            <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-background">
              {invites.map((invite) => (
                <li
                  key={invite.id}
                  className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <Avatar size="sm">
                      <AvatarFallback className="text-[11px] font-semibold">{invite.initials}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-medium text-foreground">{invite.email}</div>
                      <div className="mt-0.5 flex items-center gap-2 text-[11px] text-muted-foreground">
                        <span>{invite.sentAt}</span>
                        <Tag variant={ROLE_VARIANT[invite.role]} size="xs">
                          <TagText>{invite.role}</TagText>
                        </Tag>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <div className="w-28">
                      <Dropdown value={invite.role} onValueChange={(next) => handleRoleUpdate(invite.id, next)}>
                        <Dropdown.Trigger aria-label={`Change role for ${invite.email}`} className="h-8 w-full rounded-lg text-xs">
                          <Dropdown.Value />
                        </Dropdown.Trigger>
                        <Dropdown.Content>
                          <Dropdown.Item value="Admin">Admin</Dropdown.Item>
                          <Dropdown.Item value="Editor">Editor</Dropdown.Item>
                          <Dropdown.Item value="Viewer">Viewer</Dropdown.Item>
                        </Dropdown.Content>
                      </Dropdown>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => handleResend(invite)}
                      aria-label={`Resend invite to ${invite.email}`}
                      className="gap-1 px-2 text-xs"
                    >
                      <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                      Resend
                    </Button>
                    <button
                      type="button"
                      onClick={() => handleRemove(invite)}
                      aria-label={`Remove invite for ${invite.email}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-danger"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default FormTeamInvite;
