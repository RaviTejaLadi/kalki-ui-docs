import { useState } from 'react';
import { Avatar, AvatarFallback, Badge } from 'kalki-ui';
import {
  BarChart3,
  CreditCard,
  FolderKanban,
  Layers,
  LayoutDashboard,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  Users,
} from 'lucide-react';

type NavItemId = 'overview' | 'analytics' | 'projects' | 'customers' | 'billing' | 'settings';

const NAV_ITEMS: Array<{
  id: NavItemId;
  label: string;
  group: 'Workspace' | 'Manage';
  icon: typeof LayoutDashboard;
  badge?: string;
  summary: string;
  stats: Array<{ label: string; value: string }>;
}> = [
  {
    id: 'overview',
    label: 'Overview',
    group: 'Workspace',
    icon: LayoutDashboard,
    summary: 'Daily workspace pulse showing active sprints, deploys, and team velocity.',
    stats: [
      { label: 'Active Sprints', value: '6' },
      { label: 'Open Reviews', value: '14' },
      { label: 'Health Score', value: '98%' },
    ],
  },
  {
    id: 'analytics',
    label: 'Analytics',
    group: 'Workspace',
    icon: BarChart3,
    badge: 'Live',
    summary: 'Real-time funnel conversions, regional latency metrics, and retention cohorts.',
    stats: [
      { label: 'Monthly Visits', value: '1.42M' },
      { label: 'P95 Latency', value: '42 ms' },
      { label: 'Conversion', value: '4.8%' },
    ],
  },
  {
    id: 'projects',
    label: 'Projects',
    group: 'Workspace',
    icon: FolderKanban,
    badge: '8',
    summary: 'Active repositories, preview environments, and upcoming milestone launches.',
    stats: [
      { label: 'Production', value: '5' },
      { label: 'Staging', value: '3' },
      { label: 'Shipped (30d)', value: '19' },
    ],
  },
  {
    id: 'customers',
    label: 'Customers',
    group: 'Manage',
    icon: Users,
    summary: 'Organization directory, expansion alerts, and SLA tier distribution.',
    stats: [
      { label: 'Accounts', value: '2,940' },
      { label: 'Enterprise', value: '118' },
      { label: 'NPS Score', value: '68' },
    ],
  },
  {
    id: 'billing',
    label: 'Billing',
    group: 'Manage',
    icon: CreditCard,
    summary: 'Current plan usage, invoice history, and payment method status.',
    stats: [
      { label: 'Current Plan', value: 'Scale' },
      { label: 'Month-to-Date', value: '$1,240' },
      { label: 'Seats Used', value: '34 / 40' },
    ],
  },
  {
    id: 'settings',
    label: 'Settings',
    group: 'Manage',
    icon: Settings,
    summary: 'SSO configuration, audit log retention, and notification preferences.',
    stats: [
      { label: 'SAML SSO', value: 'Enabled' },
      { label: 'API Tokens', value: '7 Active' },
      { label: 'Retention', value: '365d' },
    ],
  },
];

const CollapsibleSidebarShell = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [activeId, setActiveId] = useState<NavItemId>('overview');

  const activeItem = NAV_ITEMS.find((item) => item.id === activeId) ?? NAV_ITEMS[0];
  const workspaceItems = NAV_ITEMS.filter((item) => item.group === 'Workspace');
  const manageItems = NAV_ITEMS.filter((item) => item.group === 'Manage');

  const renderNavButton = (item: (typeof NAV_ITEMS)[number]) => {
    const Icon = item.icon;
    const isActive = item.id === activeId;
    return (
      <button
        key={item.id}
        type="button"
        title={collapsed ? item.label : undefined}
        aria-current={isActive ? 'page' : undefined}
        onClick={() => setActiveId(item.id)}
        className={`flex w-full items-center rounded-lg px-2.5 py-2 text-xs font-medium transition-colors ${
          collapsed ? 'justify-center' : 'justify-between gap-2'
        } ${
          isActive
            ? 'bg-card text-foreground shadow-sm ring-1 ring-border/80'
            : 'text-muted-foreground hover:bg-muted/70 hover:text-foreground'
        }`}
      >
        <span className="flex min-w-0 items-center gap-2.5">
          <Icon className={`size-4 shrink-0 ${isActive ? 'text-primary' : ''}`} aria-hidden="true" />
          {!collapsed && <span className="truncate">{item.label}</span>}
        </span>
        {!collapsed && item.badge && (
          <Badge variant={item.badge === 'Live' ? 'success' : 'outline'} size="sm" pill className="shrink-0">
            {item.badge}
          </Badge>
        )}
      </button>
    );
  };

  return (
    <div className="bg-background p-4 text-foreground sm:p-6">
      <div className="mx-auto flex min-h-[380px] max-w-6xl overflow-hidden rounded-2xl border border-border/90 bg-card shadow-lg">
        {/* Left Collapsible Sidebar */}
        <aside
          className={`flex shrink-0 flex-col border-r border-border bg-muted/35 transition-[width] duration-200 ease-out ${
            collapsed ? 'w-16' : 'w-48 sm:w-60'
          }`}
        >
          {/* Brand + Collapse Toggle */}
          <div
            className={`flex h-14 items-center border-b border-border/80 px-3 ${
              collapsed ? 'justify-center' : 'justify-between gap-2'
            }`}
          >
            {!collapsed && (
              <div className="flex min-w-0 items-center gap-2">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Layers className="size-3.5" aria-hidden="true" />
                </span>
                <span className="truncate text-sm font-bold tracking-[-0.02em] text-foreground">Kalki Cloud</span>
              </div>
            )}
            <button
              type="button"
              onClick={() => setCollapsed((prev) => !prev)}
              aria-expanded={!collapsed}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="inline-flex size-8 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {collapsed ? (
                <PanelLeftOpen className="size-4" aria-hidden="true" />
              ) : (
                <PanelLeftClose className="size-4" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Nav Groups */}
          <nav className="flex-1 space-y-5 p-2.5" aria-label="Sidebar navigation">
            <div className="space-y-1">
              {!collapsed && (
                <p className="mb-1.5 px-2.5 text-3xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Workspace
                </p>
              )}
              {workspaceItems.map(renderNavButton)}
            </div>

            <div className="space-y-1 border-t border-border/75 pt-4">
              {!collapsed && (
                <p className="mb-1.5 px-2.5 text-3xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Manage
                </p>
              )}
              {manageItems.map(renderNavButton)}
            </div>
          </nav>

          {/* Bottom User Tile */}
          <div className="border-t border-border/80 p-2.5">
            <div
              className={`flex items-center rounded-lg px-1.5 py-1.5 ${
                collapsed ? 'justify-center' : 'gap-2.5'
              }`}
            >
              <Avatar size="sm" shape="circle" className="shrink-0">
                <AvatarFallback className="text-3xs font-semibold">DP</AvatarFallback>
              </Avatar>
              {!collapsed && (
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-foreground">Dev Patel</p>
                  <p className="truncate text-3xs text-muted-foreground">Admin · Pro</p>
                </div>
              )}
            </div>
          </div>
        </aside>

        {/* Main Content Pane */}
        <main className="flex min-w-0 flex-1 flex-col bg-card">
          <div className="flex h-14 items-center justify-between gap-2 border-b border-border/80 px-4 sm:px-6">
            <div className="flex min-w-0 items-center gap-2">
              <h2 className="truncate text-sm font-semibold tracking-[-0.01em] text-foreground">{activeItem.label}</h2>
              <Badge variant="outline" size="sm" pill className="hidden shrink-0 sm:inline-flex">
                {collapsed ? 'Icon Rail' : 'Expanded'}
              </Badge>
            </div>
            <span className="shrink-0 text-3xs text-muted-foreground">
              {collapsed ? '64px' : '240px'} rail
            </span>
          </div>

          <div className="flex-1 p-4 sm:p-6">
            <p className="max-w-xl text-xs leading-relaxed text-muted-foreground sm:text-sm">
              {activeItem.summary}
            </p>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {activeItem.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-border/80 bg-background/70 p-3.5"
                >
                  <p className="text-2xs text-muted-foreground">{stat.label}</p>
                  <p className="mt-1 text-xl font-bold tabular-nums tracking-[-0.03em] text-foreground">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-xl border border-dashed border-border bg-muted/25 p-4 text-xs text-muted-foreground">
              Use the top-left panel toggle button to switch smoothly between the expanded navigation sidebar and
              compact icon-only rail.
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default CollapsibleSidebarShell;
