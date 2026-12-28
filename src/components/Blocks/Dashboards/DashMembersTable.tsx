import { useId, useMemo, useState } from 'react';
import { MoreHorizontal, Search, ShieldCheck, Users } from 'lucide-react';
import { Avatar, AvatarFallback, Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Dropdown, Table, TableBody, TableCell, TableHead, TableRow, Tag, TagText } from 'kalki-ui';

type RoleFilter = 'All' | 'Owner' | 'Admin' | 'Editor' | 'Viewer';
type MemberStatus = 'Active' | 'Invited' | 'Suspended';

interface MemberRow {
  id: string;
  name: string;
  email: string;
  initials: string;
  role: Exclude<RoleFilter, 'All'>;
  status: MemberStatus;
  mfa: boolean;
  lastActive: string;
}

const INITIAL_MEMBERS: MemberRow[] = [
  { id: 'm1', name: 'Ananya Rao', email: 'ananya@acme.dev', initials: 'AR', role: 'Owner', status: 'Active', mfa: true, lastActive: 'Just now' },
  { id: 'm2', name: 'Marcus Chen', email: 'marcus@acme.dev', initials: 'MC', role: 'Admin', status: 'Active', mfa: true, lastActive: '14 mins ago' },
  { id: 'm3', name: 'Elena Novak', email: 'elena@acme.dev', initials: 'EN', role: 'Editor', status: 'Active', mfa: true, lastActive: '2 hours ago' },
  { id: 'm4', name: 'Devon Brooks', email: 'devon@acme.dev', initials: 'DB', role: 'Editor', status: 'Invited', mfa: false, lastActive: 'Pending' },
  { id: 'm5', name: 'Priya Menon', email: 'priya@acme.dev', initials: 'PM', role: 'Viewer', status: 'Active', mfa: false, lastActive: 'Yesterday' },
  { id: 'm6', name: 'Lucas Weber', email: 'lucas@acme.dev', initials: 'LW', role: 'Viewer', status: 'Suspended', mfa: true, lastActive: '19 days ago' },
];

const STATUS_BADGE: Record<MemberStatus, 'success' | 'warning' | 'danger'> = {
  Active: 'success',
  Invited: 'warning',
  Suspended: 'danger',
};

const ROLE_TAG: Record<Exclude<RoleFilter, 'All'>, 'primary' | 'info' | 'secondary' | 'light'> = {
  Owner: 'primary',
  Admin: 'info',
  Editor: 'secondary',
  Viewer: 'light',
};

const DashMembersTable = () => {
  const searchId = useId();
  const statusLabelId = useId();

  const [members, setMembers] = useState<MemberRow[]>(INITIAL_MEMBERS);
  const [query, setQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<RoleFilter>('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [feedback, setFeedback] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return members.filter((member) => {
      if (roleFilter !== 'All' && member.role !== roleFilter) return false;
      if (statusFilter !== 'All' && member.status !== statusFilter) return false;
      if (!q) return true;
      return `${member.name} ${member.email} ${member.role}`.toLowerCase().includes(q);
    });
  }, [members, query, roleFilter, statusFilter]);

  const handleToggleStatus = (member: MemberRow) => {
    if (member.role === 'Owner') {
      setFeedback('Workspace owners cannot be suspended.');
      return;
    }
    const nextStatus: MemberStatus = member.status === 'Suspended' ? 'Active' : 'Suspended';
    setMembers((prev) => prev.map((row) => (row.id === member.id ? { ...row, status: nextStatus } : row)));
    setFeedback(`${member.name} marked as ${nextStatus}.`);
  };

  return (
    <Card className="mx-auto w-full max-w-5xl shadow-sm">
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
              <CardTitle className="text-lg">Workspace members</CardTitle>
              <CardDescription>Search, filter by role, and review MFA coverage across your directory.</CardDescription>
            </div>
          </div>
          <Badge variant="outline" pill size="sm" className="font-mono tabular-nums">
            {filtered.length} of {members.length}
          </Badge>
        </div>

        <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-xs">
            <label htmlFor={searchId} className="sr-only">
              Search members by name or email
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              id={searchId}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name or email…"
              className="h-9 w-full rounded-lg border border-input bg-background pl-9 pr-3 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex flex-wrap gap-1" role="group" aria-label="Filter by role">
              {(['All', 'Owner', 'Admin', 'Editor', 'Viewer'] as RoleFilter[]).map((role) => (
                <button
                  key={role}
                  type="button"
                  aria-pressed={roleFilter === role}
                  onClick={() => setRoleFilter(role)}
                  className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    roleFilter === role
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-background text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>

            <div className="w-36">
              <span id={statusLabelId} className="sr-only">
                Filter by member status
              </span>
              <Dropdown value={statusFilter} onValueChange={setStatusFilter}>
                <Dropdown.Trigger aria-labelledby={statusLabelId} className="h-8 w-full rounded-lg text-xs">
                  <Dropdown.Value />
                </Dropdown.Trigger>
                <Dropdown.Content>
                  <Dropdown.Item value="All">All statuses</Dropdown.Item>
                  <Dropdown.Item value="Active">Active</Dropdown.Item>
                  <Dropdown.Item value="Invited">Invited</Dropdown.Item>
                  <Dropdown.Item value="Suspended">Suspended</Dropdown.Item>
                </Dropdown.Content>
              </Dropdown>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-4 space-y-3">
        {feedback && (
          <div className="rounded-lg border border-border bg-muted/40 px-3 py-2 text-xs text-foreground" role="status">
            {feedback}
          </div>
        )}

        <div className="overflow-x-auto">
          <Table>
            <TableHead>
              <TableRow>
                <TableCell isHeader>Member</TableCell>
                <TableCell isHeader>Role</TableCell>
                <TableCell isHeader>Status</TableCell>
                <TableCell isHeader>MFA</TableCell>
                <TableCell isHeader>Last active</TableCell>
                <TableCell isHeader className="text-right">Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="py-10 text-center">
                    <div className="space-y-2">
                      <p className="text-xs text-muted-foreground">No members match your current filters.</p>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setQuery('');
                          setRoleFilter('All');
                          setStatusFilter('All');
                        }}
                      >
                        Reset filters
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((member) => (
                  <TableRow key={member.id}>
                    <TableCell>
                      <div className="flex items-center gap-2.5">
                        <Avatar size="sm">
                          <AvatarFallback className="text-[11px] font-semibold">{member.initials}</AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <div className="truncate font-medium text-foreground">{member.name}</div>
                          <div className="truncate text-[11px] text-muted-foreground">{member.email}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Tag variant={ROLE_TAG[member.role]} size="xs">
                        <TagText>{member.role}</TagText>
                      </Tag>
                    </TableCell>
                    <TableCell>
                      <Badge variant={STATUS_BADGE[member.status]} pill size="sm">
                        {member.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {member.mfa ? (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-success">
                          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                          On
                        </span>
                      ) : (
                        <span className="text-xs text-muted-foreground">Off</span>
                      )}
                    </TableCell>
                    <TableCell className="whitespace-nowrap text-xs text-muted-foreground">
                      {member.lastActive}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => handleToggleStatus(member)}
                        aria-label={`Toggle status for ${member.name}`}
                        className="inline-flex items-center gap-1 px-2 text-xs"
                      >
                        <MoreHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                        {member.status === 'Suspended' ? 'Restore' : 'Manage'}
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
};

export default DashMembersTable;
