import { useState } from 'react';
import { Badge, Button, Heading, Paragraph } from 'kalki-ui';
import {
  Activity,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  FolderKanban,
  GitBranch,
  LayoutDashboard,
  Lock,
  Settings,
} from 'lucide-react';

type PreviewTab = 'overview' | 'traffic' | 'deployments';

const BAR_DATA: Record<PreviewTab, Array<{ label: string; value: number; readout: string }>> = {
  overview: [
    { label: 'Mon', value: 52, readout: '18.4k active sessions' },
    { label: 'Tue', value: 68, readout: '24.1k active sessions' },
    { label: 'Wed', value: 61, readout: '21.7k active sessions' },
    { label: 'Thu', value: 84, readout: '29.8k active sessions' },
    { label: 'Fri', value: 78, readout: '27.6k active sessions' },
    { label: 'Sat', value: 49, readout: '16.9k active sessions' },
    { label: 'Sun', value: 92, readout: '32.4k active sessions' },
  ],
  traffic: [
    { label: 'US-E', value: 88, readout: '412k edge requests' },
    { label: 'US-W', value: 64, readout: '298k edge requests' },
    { label: 'EU-C', value: 76, readout: '351k edge requests' },
    { label: 'EU-W', value: 58, readout: '262k edge requests' },
    { label: 'AP-S', value: 71, readout: '329k edge requests' },
    { label: 'AP-N', value: 46, readout: '204k edge requests' },
    { label: 'SA-E', value: 38, readout: '168k edge requests' },
  ],
  deployments: [
    { label: 'v3.2.0', value: 95, readout: '1.2s cold build · Healthy' },
    { label: 'v3.1.9', value: 82, readout: '1.6s cold build · Healthy' },
    { label: 'v3.1.8', value: 74, readout: '1.9s cold build · Healthy' },
    { label: 'v3.1.7', value: 88, readout: '1.4s cold build · Healthy' },
    { label: 'v3.1.6', value: 69, readout: '2.1s cold build · Healthy' },
    { label: 'v3.1.5', value: 91, readout: '1.3s cold build · Healthy' },
    { label: 'v3.1.4', value: 79, readout: '1.7s cold build · Healthy' },
  ],
};

const SIDEBAR_ITEMS: Array<{ id: PreviewTab; label: string; icon: typeof LayoutDashboard }> = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'traffic', label: 'Traffic', icon: BarChart3 },
  { id: 'deployments', label: 'Deployments', icon: GitBranch },
];

const KPIS: Record<PreviewTab, Array<{ label: string; value: string; delta: string }>> = {
  overview: [
    { label: 'Monthly Revenue', value: '$84,210', delta: '+18.2%' },
    { label: 'Conversion Rate', value: '4.62%', delta: '+0.8%' },
    { label: 'Active Workspaces', value: '2,940', delta: '+124' },
  ],
  traffic: [
    { label: 'Total Requests', value: '2.02M', delta: '+14.6%' },
    { label: 'Cache Hit Ratio', value: '96.4%', delta: '+2.1%' },
    { label: 'Avg TTFB', value: '38 ms', delta: '-6 ms' },
  ],
  deployments: [
    { label: 'Builds Today', value: '46', delta: '100% pass' },
    { label: 'Median Duration', value: '1.4s', delta: '-0.3s' },
    { label: 'Rollbacks (30d)', value: '0', delta: 'Stable' },
  ],
};

const HeroSectionFive = () => {
  const [activeTab, setActiveTab] = useState<PreviewTab>('overview');
  const [activeBarIndex, setActiveBarIndex] = useState<number>(6);

  const bars = BAR_DATA[activeTab];
  const currentBar = bars[Math.min(activeBarIndex, bars.length - 1)];

  return (
    <section className="relative overflow-hidden bg-background text-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-[linear-gradient(to_top,hsl(var(--muted)/0.55),transparent)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-14 sm:px-6 sm:pt-16 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Badge variant="primary" pill size="sm" className="mb-5">
            Live Telemetry Workspace
          </Badge>

          <Heading
            as="h1"
            className="text-[2.2rem] font-bold leading-[1.06] tracking-[-0.04em] text-foreground sm:text-[3rem] lg:text-[3.5rem]"
          >
            Every product metric anchored in one crisp window
          </Heading>

          <Paragraph className="mx-auto mt-4 max-w-xl text-md leading-relaxed text-muted-foreground sm:text-lg">
            Monitor revenue velocity, global edge traffic, and deployment health together with zero dashboard sprawl.
          </Paragraph>

          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button type="button" variant="primary" size="lg" rounded className="max-sm:w-full px-6">
              Launch live sandbox
              <ArrowRight className="ml-2 size-4" aria-hidden="true" />
            </Button>
            <Button type="button" variant="outline" size="lg" rounded className="max-sm:w-full px-6">
              View pricing
            </Button>
          </div>
        </div>

        {/* macOS-Framed Live Dashboard Preview */}
        <div className="mx-auto mt-10 overflow-hidden rounded-2xl border border-border/90 bg-card shadow-2xl">
          {/* Window Chrome */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/80 bg-muted/45 px-4 py-2.5">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="size-2.5 rounded-full bg-rose-400" />
              <span className="size-2.5 rounded-full bg-amber-400" />
              <span className="size-2.5 rounded-full bg-emerald-400" />
            </div>

            <div className="inline-flex min-w-0 items-center gap-1.5 rounded-md border border-border/75 bg-background/80 px-3 py-1 text-3xs font-medium text-muted-foreground">
              <Lock className="size-3 shrink-0" aria-hidden="true" />
              <span className="truncate font-mono">app.kalki.dev/{activeTab}</span>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-emerald-500" aria-hidden="true" />
              <span className="text-3xs font-medium text-muted-foreground">Synced</span>
            </div>
          </div>

          {/* Dashboard Body */}
          <div className="grid sm:grid-cols-12">
            {/* Compact Sidebar (hidden on smallest phone, shown as top pills instead) */}
            <aside className="hidden border-r border-border/75 bg-muted/25 p-3 sm:col-span-3 sm:block lg:col-span-2">
              <p className="mb-2 px-2 text-3xs font-semibold uppercase tracking-wider text-muted-foreground">
                Workspace
              </p>
              <nav className="space-y-1" aria-label="Dashboard preview navigation">
                {SIDEBAR_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveTab(item.id);
                        setActiveBarIndex(6);
                      }}
                      className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                        isActive
                          ? 'bg-card text-foreground shadow-sm ring-1 ring-border/70'
                          : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground'
                      }`}
                    >
                      <Icon className={`size-3.5 shrink-0 ${isActive ? 'text-primary' : ''}`} aria-hidden="true" />
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </nav>

              <div className="mt-5 space-y-1 border-t border-border/70 pt-3 text-muted-foreground">
                <div className="flex items-center gap-2 px-2.5 py-1.5 text-2xs">
                  <FolderKanban className="size-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">Projects</span>
                </div>
                <div className="flex items-center gap-2 px-2.5 py-1.5 text-2xs">
                  <Settings className="size-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">Settings</span>
                </div>
              </div>
            </aside>

            {/* Main Panel */}
            <div className="min-w-0 p-4 sm:col-span-9 sm:p-5 lg:col-span-10">
              {/* Mobile Tab Switcher */}
              <div className="mb-4 flex gap-1.5 sm:hidden" role="tablist" aria-label="Preview sections">
                {SIDEBAR_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setActiveBarIndex(6);
                    }}
                    className={`flex-1 rounded-lg border px-2 py-1.5 text-2xs font-medium transition-colors ${
                      activeTab === item.id
                        ? 'border-border bg-muted text-foreground'
                        : 'border-border/70 bg-transparent text-muted-foreground'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* KPI Row */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {KPIS[activeTab].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-xl border border-border/75 bg-background/70 p-3.5"
                  >
                    <p className="text-2xs font-medium text-muted-foreground">{kpi.label}</p>
                    <div className="mt-1.5 flex items-baseline justify-between gap-2">
                      <span className="text-xl font-bold tabular-nums tracking-[-0.03em] text-foreground">
                        {kpi.value}
                      </span>
                      <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-3xs font-semibold text-emerald-700 dark:text-emerald-300">
                        {kpi.delta}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Interactive Bar Chart */}
              <div className="mt-4 rounded-xl border border-border/75 bg-background/70 p-4">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Activity className="size-4 text-primary" aria-hidden="true" />
                    <span className="text-xs font-semibold text-foreground capitalize">{activeTab} trend</span>
                  </div>
                  <span className="rounded-full border border-border/80 bg-card px-2.5 py-0.5 text-3xs font-medium text-foreground tabular-nums">
                    {currentBar.label}: {currentBar.readout}
                  </span>
                </div>

                <div className="grid h-36 grid-cols-7 items-end gap-2 sm:gap-3">
                  {bars.map((bar, idx) => {
                    const isSelected = idx === activeBarIndex;
                    return (
                      <button
                        key={bar.label}
                        type="button"
                        onClick={() => setActiveBarIndex(idx)}
                        onMouseEnter={() => setActiveBarIndex(idx)}
                        aria-label={`${bar.label}: ${bar.readout}`}
                        className="group flex h-full flex-col items-center justify-end gap-1.5"
                      >
                        <div className="relative flex w-full flex-1 items-end justify-center">
                          <div
                            className={`w-full max-w-[2.5rem] rounded-t-md transition-all duration-200 ${
                              isSelected
                                ? 'bg-primary shadow-sm'
                                : 'bg-muted-foreground/25 group-hover:bg-blue-500/50'
                            }`}
                            style={{ height: `${bar.value}%` }}
                          />
                        </div>
                        <span
                          className={`text-3xs tabular-nums ${
                            isSelected ? 'font-semibold text-foreground' : 'text-muted-foreground'
                          }`}
                        >
                          {bar.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Compact Bottom Status Row */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border/70 bg-muted/25 px-3.5 py-2 text-2xs">
                <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                  <CheckCircle2 className="size-3.5 text-success" aria-hidden="true" />
                  Production deploy #842 verified across 18 regions
                </span>
                <span className="font-mono text-3xs text-muted-foreground">sha: 8f31c2e</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSectionFive;
