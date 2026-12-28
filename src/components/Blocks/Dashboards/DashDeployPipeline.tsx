import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, ChevronDown, ChevronUp, GitBranch, GitCommitHorizontal, Loader2, Play, XCircle } from 'lucide-react';
import { Avatar, AvatarFallback, Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from 'kalki-ui';

type DeployStatus = 'Success' | 'Building' | 'Failed';

interface Deployment {
  id: string;
  message: string;
  hash: string;
  branch: string;
  actor: string;
  initials: string;
  duration: string;
  time: string;
  status: DeployStatus;
  log: string;
}

const INITIAL_DEPLOYS: Deployment[] = [
  {
    id: 'dep-1',
    message: 'feat(auth): add paste support to OTP inputs',
    hash: 'a8f31c2',
    branch: 'main',
    actor: 'Ananya Rao',
    initials: 'AR',
    duration: '1m 42s',
    time: '8 mins ago',
    status: 'Success',
    log: 'vite build completed in 12.4s · 0 type errors · edge cache invalidated across 34 PoPs.',
  },
  {
    id: 'dep-2',
    message: 'chore(table): refine mobile overflow padding',
    hash: '7b02e9d',
    branch: 'feat/table-a11y',
    actor: 'Marcus Chen',
    initials: 'MC',
    duration: '1m 18s',
    time: '34 mins ago',
    status: 'Building',
    log: 'Running TypeScript check and bundling preview assets for feat/table-a11y…',
  },
  {
    id: 'dep-3',
    message: 'fix(hooks): backoff jitter on webhook timeout',
    hash: 'e451c08',
    branch: 'fix/webhooks',
    actor: 'Devon Brooks',
    initials: 'DB',
    duration: '0m 54s',
    time: '2 hours ago',
    status: 'Failed',
    log: 'Test suite failed: expected retryDelay <= 4000ms in webhook-queue.spec.ts:48.',
  },
  {
    id: 'dep-4',
    message: 'docs(release): publish v3.2.4 migration notes',
    hash: '3c91ab5',
    branch: 'main',
    actor: 'Elena Novak',
    initials: 'EN',
    duration: '1m 05s',
    time: '5 hours ago',
    status: 'Success',
    log: 'Static routes generated (48 pages) · Lighthouse performance score 99.',
  },
];

const STATUS_BADGE: Record<DeployStatus, 'success' | 'info' | 'danger'> = {
  Success: 'success',
  Building: 'info',
  Failed: 'danger',
};

const DashDeployPipeline = () => {
  const [deploys, setDeploys] = useState<Deployment[]>(INITIAL_DEPLOYS);
  const [expandedId, setExpandedId] = useState<string | null>('dep-3');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleTriggerBuild = () => {
    const id = `dep-${Date.now()}`;
    const newBuild: Deployment = {
      id,
      message: 'chore(ci): manual production smoke deployment',
      hash: Math.random().toString(16).slice(2, 9),
      branch: 'main',
      actor: 'You',
      initials: 'YO',
      duration: 'Running…',
      time: 'Just now',
      status: 'Building',
      log: 'Provisioning isolated build runner · installing locked dependencies…',
    };
    setDeploys((prev) => [newBuild, ...prev]);
    setExpandedId(id);

    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setDeploys((prev) =>
        prev.map((item) =>
          item.id === id
            ? {
                ...item,
                status: 'Success',
                duration: '0m 48s',
                log: 'Smoke checks passed (18/18) · promoted live without downtime.',
              }
            : item
        )
      );
    }, 1800);
  };

  return (
    <Card className="mx-auto w-full max-w-4xl shadow-sm">
      <CardHeader className="border-b border-border pb-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <CardTitle className="text-lg">Deployment pipeline</CardTitle>
              <Badge variant="outline" pill size="sm" className="inline-flex items-center gap-1 font-mono text-[11px]">
                <GitBranch className="h-3 w-3" aria-hidden="true" />
                northstar/web
              </Badge>
            </div>
            <CardDescription className="mt-1">Recent CI/CD builds with commit traces, duration, and live status.</CardDescription>
          </div>

          <Button type="button" variant="primary" size="sm" onClick={handleTriggerBuild} className="gap-1.5 self-start sm:self-auto">
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
            Trigger build
          </Button>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        <ul className="divide-y divide-border">
          {deploys.map((deploy) => {
            const expanded = expandedId === deploy.id;
            return (
              <li key={deploy.id} className="px-5 py-4 transition-colors hover:bg-muted/20">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex min-w-0 items-start gap-3">
                    <span className="mt-0.5 shrink-0" aria-hidden="true">
                      {deploy.status === 'Success' && <CheckCircle2 className="h-4 w-4 text-success" />}
                      {deploy.status === 'Building' && <Loader2 className="h-4 w-4 animate-spin text-primary" />}
                      {deploy.status === 'Failed' && <XCircle className="h-4 w-4 text-danger" />}
                    </span>

                    <div className="min-w-0 space-y-1">
                      <p className="truncate text-sm font-semibold text-foreground">{deploy.message}</p>
                      <div className="flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
                        <span className="inline-flex items-center gap-1 rounded bg-muted px-1.5 py-0.5 font-mono text-foreground">
                          <GitCommitHorizontal className="h-3 w-3" aria-hidden="true" />
                          {deploy.hash}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono">
                          <GitBranch className="h-3 w-3" aria-hidden="true" />
                          {deploy.branch}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Avatar size="sm" className="h-4 w-4">
                            <AvatarFallback className="text-[9px] font-semibold">{deploy.initials}</AvatarFallback>
                          </Avatar>
                          {deploy.actor}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pl-7 sm:shrink-0 sm:pl-0">
                    <Badge variant={STATUS_BADGE[deploy.status]} pill size="sm">
                      {deploy.status}
                    </Badge>
                    <span className="font-mono text-xs tabular-nums text-muted-foreground">{deploy.duration}</span>
                    <span className="text-[11px] text-muted-foreground">{deploy.time}</span>
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-label={expanded ? `Hide log for ${deploy.hash}` : `Show log for ${deploy.hash}`}
                      onClick={() => setExpandedId(expanded ? null : deploy.id)}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {expanded ? <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" /> : <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />}
                    </button>
                  </div>
                </div>

                {expanded && (
                  <div className="mt-3 rounded-lg border border-border bg-muted/50 px-3.5 py-2.5 font-mono text-xs text-foreground">
                    {deploy.log}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
};

export default DashDeployPipeline;
