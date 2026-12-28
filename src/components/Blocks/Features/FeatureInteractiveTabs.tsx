import { useId, useState } from 'react';
import { Avatar, AvatarFallback, Badge, Button } from 'kalki-ui';
import {
  Activity,
  Bell,
  CheckCircle2,
  MessageSquare,
  Play,
  Users,
  Workflow,
} from 'lucide-react';
import type { ComponentType } from 'react';

type TabKey = 'automation' | 'collab' | 'observability' | 'alerts';

interface TabItem {
  id: TabKey;
  label: string;
  summary: string;
  icon: ComponentType<{ className?: string }>;
}

const TABS: TabItem[] = [
  {
    id: 'automation',
    label: 'Workflow Automation',
    summary: 'Chain triggers, validations, and webhooks visually without glue scripts.',
    icon: Workflow,
  },
  {
    id: 'collab',
    label: 'Real-Time Collaboration',
    summary: 'Review drafts together with live presence cursors and resolved threads.',
    icon: Users,
  },
  {
    id: 'observability',
    label: 'Schema Observability',
    summary: 'Spot slow endpoints, error bursts, and payload drift directly beside deploys.',
    icon: Activity,
  },
  {
    id: 'alerts',
    label: 'Smart Alert Routing',
    summary: 'Escalate incidents to the right squad with quiet-hour suppression rules.',
    icon: Bell,
  },
];

const FeatureInteractiveTabs = () => {
  const [activeTab, setActiveTab] = useState<TabKey>('automation');
  const [runCount, setRunCount] = useState(0);
  const [channels, setChannels] = useState<Record<string, boolean>>({
    Slack: true,
    PagerDuty: true,
    Webhook: false,
  });
  const baseId = useId();

  const toggleChannel = (name: string) => {
    setChannels((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  return (
    <section
      aria-labelledby={`${baseId}-heading`}
      className="w-full bg-background py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl sm:mb-10">
          <Badge variant="primary" pill size="sm" className="mb-3">
            Interactive Tour
          </Badge>
          <h2
            id={`${baseId}-heading`}
            className="text-balance text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl lg:text-4xl"
          >
            One workspace, tailored to every stage
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-md">
            Select a capability on the left to inspect its live interface panel inside the preview frame.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Vertical Tabs */}
          <div
            role="tablist"
            aria-label="Workspace features"
            aria-orientation="vertical"
            className="flex flex-col gap-2 lg:col-span-5"
          >
            {TABS.map(({ id, label, summary, icon: Icon }) => {
              const selected = activeTab === id;
              return (
                <button
                  key={id}
                  id={`${baseId}-tab-${id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel-${id}`}
                  onClick={() => setActiveTab(id)}
                  className={`group flex w-full items-start gap-3.5 rounded-2xl border p-4 text-left transition-all ${
                    selected
                      ? 'border-border bg-card shadow-sm ring-1 ring-inset ring-black/5 dark:ring-white/10'
                      : 'border-transparent bg-transparent hover:border-border/70 hover:bg-card/60'
                  }`}
                >
                  <span
                    className={`mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      selected
                        ? 'bg-primary text-primary-foreground shadow-sm'
                        : 'bg-muted text-muted-foreground group-hover:text-foreground'
                    }`}
                    aria-hidden="true"
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-foreground">{label}</span>
                      {selected && (
                        <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
                      )}
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
                      {summary}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Live Preview Window */}
          <div className="min-w-0 overflow-hidden rounded-2xl border border-border/85 bg-card shadow-sm lg:col-span-7">
            <div className="flex items-center justify-between border-b border-border/75 bg-muted/45 px-4 py-2.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </div>
              <span className="font-mono text-xs text-muted-foreground">
                {TABS.find((t) => t.id === activeTab)?.label}
              </span>
              <Badge variant="success" pill size="sm">
                Live
              </Badge>
            </div>

            <div className="p-5 sm:p-6">
              {activeTab === 'automation' && (
                <div
                  id={`${baseId}-panel-automation`}
                  role="tabpanel"
                  aria-labelledby={`${baseId}-tab-automation`}
                  className="space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-semibold text-foreground">
                        Onboarding Webhook Pipeline
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        Triggered on <code className="font-mono">workspace.created</code>
                      </p>
                    </div>
                    <Button size="sm" variant="primary" onClick={() => setRunCount((c) => c + 1)}>
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      {runCount > 0 ? `Run again (${runCount})` : 'Run test'}
                    </Button>
                  </div>

                  <div className="space-y-2.5">
                    {[
                      { step: '01', name: 'Verify billing profile', latency: '42ms' },
                      { step: '02', name: 'Provision regional bucket', latency: '118ms' },
                      { step: '03', name: 'Dispatch welcome digest', latency: '64ms' },
                    ].map((node) => (
                      <div
                        key={node.step}
                        className="flex items-center justify-between gap-3 rounded-xl border border-border/75 bg-background/70 px-4 py-3"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-muted font-mono text-[11px] font-semibold text-foreground">
                            {node.step}
                          </span>
                          <span className="truncate text-sm font-medium text-foreground">
                            {node.name}
                          </span>
                        </div>
                        <div className="flex shrink-0 items-center gap-2 text-xs">
                          <span className="font-mono tabular-nums text-muted-foreground">
                            {node.latency}
                          </span>
                          <CheckCircle2 className="h-4 w-4 text-success" aria-hidden="true" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'collab' && (
                <div
                  id={`${baseId}-panel-collab`}
                  role="tabpanel"
                  aria-labelledby={`${baseId}-tab-collab`}
                  className="space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-semibold text-foreground">
                        Design Spec · Checkout v3
                      </h3>
                      <p className="text-xs text-muted-foreground">3 teammates editing now</p>
                    </div>
                    <div className="flex -space-x-2">
                      {['AL', 'MP', 'SR'].map((initials) => (
                        <Avatar
                          key={initials}
                          size="sm"
                          className="ring-2 ring-card"
                        >
                          <AvatarFallback>{initials}</AvatarFallback>
                        </Avatar>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2.5 rounded-xl border border-border/75 bg-background/60 p-4">
                    <div className="flex items-center gap-2 text-xs font-medium text-primary">
                      <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Maya Patel · 2m ago</span>
                    </div>
                    <p className="text-sm text-foreground">
                      Updated the spacing tokens on mobile receipt rows so tap targets stay above 44px without wrapping prices.
                    </p>
                    <div className="flex items-center gap-2 pt-1">
                      <Badge variant="success" size="sm" pill>
                        Approved
                      </Badge>
                      <span className="text-xs text-muted-foreground">2 replies</span>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'observability' && (
                <div
                  id={`${baseId}-panel-observability`}
                  role="tabpanel"
                  aria-labelledby={`${baseId}-tab-observability`}
                  className="space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-foreground">Endpoint latency (p95)</h3>
                    <span className="font-mono text-xs text-muted-foreground">Last 1h</span>
                  </div>
                  <div className="space-y-2.5">
                    {[
                      { path: 'POST /v2/events', ms: '28ms', pct: 32, status: 'Healthy' },
                      { path: 'GET /v2/workspaces', ms: '19ms', pct: 22, status: 'Healthy' },
                      { path: 'PUT /v2/policies', ms: '64ms', pct: 68, status: 'Elevated' },
                    ].map((row) => (
                      <div
                        key={row.path}
                        className="rounded-xl border border-border/75 bg-background/70 p-3.5"
                      >
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <code className="truncate font-mono font-medium text-foreground">
                            {row.path}
                          </code>
                          <div className="flex shrink-0 items-center gap-2">
                            <span className="font-mono tabular-nums text-foreground">{row.ms}</span>
                            <Badge
                              variant={row.status === 'Healthy' ? 'success' : 'warning'}
                              size="sm"
                              pill
                            >
                              {row.status}
                            </Badge>
                          </div>
                        </div>
                        <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                          <div
                            className={`h-full rounded-full ${
                              row.status === 'Healthy' ? 'bg-success' : 'bg-warning'
                            }`}
                            style={{ width: `${row.pct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'alerts' && (
                <div
                  id={`${baseId}-panel-alerts`}
                  role="tabpanel"
                  aria-labelledby={`${baseId}-tab-alerts`}
                  className="space-y-4"
                >
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">Escalation routing rules</h3>
                    <p className="text-xs text-muted-foreground">
                      Choose active delivery channels for high-severity events
                    </p>
                  </div>
                  <div className="space-y-2.5">
                    {Object.entries(channels).map(([name, active]) => (
                      <div
                        key={name}
                        className="flex items-center justify-between gap-3 rounded-xl border border-border/75 bg-background/70 px-4 py-3"
                      >
                        <div>
                          <p className="text-sm font-medium text-foreground">{name}</p>
                          <p className="text-xs text-muted-foreground">
                            {active ? 'Receiving P1 & P2 alerts' : 'Muted during maintenance'}
                          </p>
                        </div>
                        <button
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleChannel(name)}
                          className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                            active
                              ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                              : 'border-border bg-muted text-muted-foreground'
                          }`}
                        >
                          {active ? 'Enabled' : 'Paused'}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureInteractiveTabs;
