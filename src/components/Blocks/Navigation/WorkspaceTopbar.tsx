import { useState } from 'react';
import { Avatar, AvatarFallback, Badge, Breadcrumb, BreadcrumbItem } from 'kalki-ui';
import {
  Bell,
  Check,
  ChevronsUpDown,
  Command,
  CreditCard,
  Folder,
  LogOut,
  Search,
  Settings,
  User,
} from 'lucide-react';

const PROJECTS = [
  { id: 'horizon', org: 'Acme Corp', name: 'Horizon Web', env: 'Production' as const, badgeVariant: 'success' as const },
  { id: 'mobile', org: 'Acme Corp', name: 'iOS Client', env: 'Staging' as const, badgeVariant: 'warning' as const },
  { id: 'sandbox', org: 'Personal', name: 'UI Sandbox', env: 'Preview' as const, badgeVariant: 'info' as const },
];

const QUICK_RESULTS = [
  { group: 'Navigation', label: 'Deployments & Rollbacks', shortcut: 'G D' },
  { group: 'Navigation', label: 'Environment Variables', shortcut: 'G E' },
  { group: 'Actions', label: 'Create API Access Token', shortcut: 'C T' },
];

const WorkspaceTopbar = () => {
  const [selectedProjectId, setSelectedProjectId] = useState('horizon');
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);

  const project = PROJECTS.find((item) => item.id === selectedProjectId) ?? PROJECTS[0];

  const closeAll = () => {
    setSwitcherOpen(false);
    setSearchOpen(false);
    setNotifOpen(false);
    setProfileOpen(false);
  };

  const filteredResults = QUICK_RESULTS.filter((item) =>
    item.label.toLowerCase().includes(searchTerm.trim().toLowerCase())
  );

  return (
    <div className="bg-background pb-10 text-foreground">
      <header className="relative border-b border-border bg-card">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6 lg:px-8">
          {/* Left: Workspace Breadcrumb + Project Switcher */}
          <div className="flex min-w-0 items-center gap-2">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Folder className="size-3.5" aria-hidden="true" />
            </span>

            <div className="hidden min-w-0 sm:block">
              <Breadcrumb separator="slash" size="sm">
                <BreadcrumbItem active className="font-normal text-muted-foreground">
                  {project.org}
                </BreadcrumbItem>
                <BreadcrumbItem active className="truncate font-semibold text-foreground">
                  {project.name}
                </BreadcrumbItem>
              </Breadcrumb>
            </div>

            <button
              type="button"
              onClick={() => {
                const next = !switcherOpen;
                closeAll();
                setSwitcherOpen(next);
              }}
              aria-expanded={switcherOpen}
              aria-label="Switch workspace project"
              className="inline-flex min-w-0 items-center gap-1.5 rounded-md border border-border/80 bg-muted/45 px-2 py-1 text-xs font-medium text-foreground transition-colors hover:bg-muted"
            >
              <span className="truncate sm:hidden">{project.name}</span>
              <ChevronsUpDown className="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
            </button>

            <Badge variant={project.badgeVariant} size="sm" pill className="hidden shrink-0 md:inline-flex">
              {project.env}
            </Badge>
          </div>

          {/* Right: Quick Search, Notifications, Profile Menu */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => {
                const next = !searchOpen;
                closeAll();
                setSearchOpen(next);
              }}
              aria-expanded={searchOpen}
              className="inline-flex h-8 items-center gap-2 rounded-lg border border-border bg-muted/45 px-2.5 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:w-48 lg:w-60"
            >
              <Search className="size-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden flex-1 truncate text-left sm:inline">Quick search…</span>
              <kbd className="hidden items-center gap-0.5 rounded border border-border bg-card px-1.5 py-0.5 font-mono text-3xs text-muted-foreground sm:inline-flex">
                <Command className="size-2.5" aria-hidden="true" />K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => {
                const next = !notifOpen;
                closeAll();
                setNotifOpen(next);
                if (next) setHasUnread(false);
              }}
              aria-expanded={notifOpen}
              aria-label="Notifications"
              className="relative inline-flex size-8 items-center justify-center rounded-lg border border-border/80 bg-background text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <Bell className="size-4" aria-hidden="true" />
              {hasUnread && (
                <span
                  aria-hidden="true"
                  className="absolute right-1.5 top-1.5 size-2 rounded-full bg-danger ring-2 ring-background"
                />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                const next = !profileOpen;
                closeAll();
                setProfileOpen(next);
              }}
              aria-expanded={profileOpen}
              aria-label="Open profile menu"
              className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-background p-0.5 pr-1 transition-colors hover:bg-muted sm:pr-2.5"
            >
              <Avatar size="sm" shape="circle">
                <AvatarFallback className="text-3xs font-semibold">AK</AvatarFallback>
              </Avatar>
              <span className="hidden text-xs font-medium text-foreground sm:inline">Aarav</span>
            </button>
          </div>
        </div>

        {/* Project Switcher Dropdown */}
        {switcherOpen && (
          <div className="absolute left-4 top-[3.75rem] z-20 w-64 rounded-xl border border-border bg-card p-1.5 shadow-xl sm:left-6 lg:left-8">
            <p className="px-2.5 py-1.5 text-3xs font-semibold uppercase tracking-wider text-muted-foreground">
              Switch project
            </p>
            {PROJECTS.map((item) => {
              const isSelected = item.id === selectedProjectId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedProjectId(item.id);
                    setSwitcherOpen(false);
                  }}
                  className="flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition-colors hover:bg-muted"
                >
                  <span className="min-w-0">
                    <span className="block truncate font-semibold text-foreground">{item.name}</span>
                    <span className="block truncate text-3xs text-muted-foreground">
                      {item.org} · {item.env}
                    </span>
                  </span>
                  {isSelected && <Check className="size-3.5 shrink-0 text-primary" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        )}

        {/* Quick Search Palette Panel */}
        {searchOpen && (
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="ml-auto mt-2 w-full max-w-md rounded-xl border border-border bg-card p-3 shadow-xl">
              <div className="flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2">
                <Search className="size-3.5 text-muted-foreground" aria-hidden="true" />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Jump to page or run command…"
                  className="w-full bg-transparent text-xs text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
              </div>
              <div className="mt-2.5 space-y-1">
                {filteredResults.length > 0 ? (
                  filteredResults.map((res) => (
                    <button
                      key={res.label}
                      type="button"
                      onClick={() => setSearchOpen(false)}
                      className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs transition-colors hover:bg-muted"
                    >
                      <span className="text-foreground">{res.label}</span>
                      <span className="font-mono text-3xs text-muted-foreground">{res.shortcut}</span>
                    </button>
                  ))
                ) : (
                  <p className="px-2.5 py-3 text-center text-xs text-muted-foreground">No matching commands.</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Notifications Popover */}
        {notifOpen && (
          <div className="absolute right-12 top-[3.75rem] z-20 w-72 rounded-xl border border-border bg-card p-3 shadow-xl sm:right-20">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-semibold text-foreground">Notifications</span>
              <Badge variant="success" size="sm" pill>
                Caught up
              </Badge>
            </div>
            <div className="space-y-2 text-xs">
              <div className="rounded-lg border border-border/75 bg-muted/35 p-2.5">
                <p className="font-medium text-foreground">Production deploy passed</p>
                <p className="mt-0.5 text-3xs text-muted-foreground">Horizon Web · 4m ago</p>
              </div>
              <div className="rounded-lg border border-border/75 bg-muted/35 p-2.5">
                <p className="font-medium text-foreground">New PR review assigned</p>
                <p className="mt-0.5 text-3xs text-muted-foreground">Token cleanup · 28m ago</p>
              </div>
            </div>
          </div>
        )}

        {/* Profile Menu Popover */}
        {profileOpen && (
          <div className="absolute right-4 top-[3.75rem] z-20 w-56 rounded-xl border border-border bg-card p-1.5 shadow-xl sm:right-6 lg:right-8">
            <div className="border-b border-border/75 px-2.5 py-2">
              <p className="text-xs font-semibold text-foreground">Aarav Kulkarni</p>
              <p className="truncate text-3xs text-muted-foreground">aarav@acmecorp.dev</p>
            </div>
            <div className="py-1">
              {[
                { label: 'Profile', icon: User },
                { label: 'Billing & usage', icon: CreditCard },
                { label: 'Workspace settings', icon: Settings },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setProfileOpen(false)}
                    className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs text-foreground transition-colors hover:bg-muted"
                  >
                    <Icon className="size-3.5 text-muted-foreground" aria-hidden="true" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
            <div className="border-t border-border/75 pt-1">
              <button
                type="button"
                onClick={() => setProfileOpen(false)}
                className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs text-danger transition-colors hover:bg-muted"
              >
                <LogOut className="size-3.5" aria-hidden="true" />
                <span>Sign out</span>
              </button>
            </div>
          </div>
        )}
      </header>

      <div className="mx-auto max-w-6xl px-4 pt-6 text-xs text-muted-foreground sm:px-6 lg:px-8">
        Active context: <span className="font-semibold text-foreground">{project.org} / {project.name}</span> ({project.env})
      </div>
    </div>
  );
};

export default WorkspaceTopbar;
