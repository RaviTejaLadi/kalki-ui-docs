import React, { useEffect, useRef, useState } from 'react';
import { Badge, Button } from 'kalki-ui';
import {
  AlertCircle,
  CheckCircle2,
  Cloud,
  Laptop,
  RefreshCw,
  Server,
  XCircle,
} from 'lucide-react';

type NodeKey = 'browser' | 'edge' | 'upstream';
type NodeHealth = 'healthy' | 'error' | 'checking';

interface TopologyNode {
  key: NodeKey;
  label: string;
  subtitle: string;
  location: string;
  latency: string;
  response: string;
  detail: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NODES: TopologyNode[] = [
  {
    key: 'browser',
    label: 'Browser',
    subtitle: 'Your Client',
    location: 'Local Session',
    latency: '14ms',
    response: '200 OK',
    detail: 'Your device and internet connection are working normally with valid TLS 1.3 negotiation.',
    icon: Laptop,
  },
  {
    key: 'edge',
    label: 'Edge Gateway',
    subtitle: 'Global CDN',
    location: 'iad-edge-04',
    latency: '22ms',
    response: '200 OK',
    detail: 'Edge routing nodes accepted the request and forwarded traffic over a healthy mesh link.',
    icon: Cloud,
  },
  {
    key: 'upstream',
    label: 'Upstream API',
    subtitle: 'Origin Cluster',
    location: 'prod-api-02',
    latency: '—',
    response: '502 Invalid Resp',
    detail: 'Origin returned an incomplete HTTP frame while handling upstream workers. Failover is retrying.',
    icon: Server,
  },
];

const BadGateway502: React.FC = () => {
  const [selected, setSelected] = useState<NodeKey>('upstream');
  const [probing, setProbing] = useState(false);
  const [upstreamHealth, setUpstreamHealth] = useState<NodeHealth>('error');
  const probeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (probeTimerRef.current !== null) window.clearTimeout(probeTimerRef.current);
    };
  }, []);

  const handleRecheck = () => {
    if (probing) return;
    setProbing(true);
    setUpstreamHealth('checking');
    if (probeTimerRef.current !== null) window.clearTimeout(probeTimerRef.current);
    probeTimerRef.current = window.setTimeout(() => {
      setProbing(false);
      setUpstreamHealth('error');
    }, 1200);
  };

  const getHealth = (key: NodeKey): NodeHealth => {
    if (key === 'upstream') return upstreamHealth;
    return 'healthy';
  };

  const activeNode = NODES.find((node) => node.key === selected) ?? NODES[2];
  const activeHealth = getHealth(activeNode.key);

  return (
    <section className="w-full bg-background px-4 py-12 text-foreground sm:px-6 lg:px-10 lg:py-14">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Badge variant="danger" size="sm" pill>
              502 Bad Gateway
            </Badge>
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Upstream service returned an invalid response
            </h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              The connection broke between our edge gateway and the origin cluster. Select any node to inspect details.
            </p>
          </div>

          <Button type="button" variant="primary" size="sm" onClick={handleRecheck} disabled={probing} className="self-start sm:self-auto">
            <RefreshCw className={`mr-1.5 h-3.5 w-3.5 ${probing ? 'animate-spin' : ''}`} aria-hidden="true" />
            {probing ? 'Probing hops…' : 'Re-check topology'}
          </Button>
        </div>

        {/* Visual Topology Diagram */}
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
          <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
            {NODES.map((node, index) => {
              const Icon = node.icon;
              const health = getHealth(node.key);
              const isSelected = selected === node.key;
              return (
                <React.Fragment key={node.key}>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelected(node.key)}
                    className={`flex flex-col items-center rounded-2xl border p-5 text-center transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      health === 'error'
                        ? isSelected
                          ? 'border-rose-500 bg-rose-500/10 shadow-sm'
                          : 'border-rose-500/35 bg-rose-500/5 hover:border-rose-500/60'
                        : health === 'checking'
                        ? 'border-amber-500/40 bg-amber-500/10'
                        : isSelected
                        ? 'border-primary bg-blue-500/10 shadow-sm'
                        : 'border-border bg-background hover:border-emerald-500/45'
                    }`}
                  >
                    <div
                      className={`relative flex h-12 w-12 items-center justify-center rounded-xl border ${
                        health === 'error'
                          ? 'border-rose-500/30 bg-rose-500/10 text-danger'
                          : health === 'checking'
                          ? 'border-amber-500/30 bg-amber-500/10 text-warning'
                          : 'border-emerald-500/30 bg-emerald-500/10 text-success'
                      }`}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                      <span className="absolute -bottom-1.5 -right-1.5 rounded-full bg-card p-0.5">
                        {health === 'healthy' && <CheckCircle2 className="h-4 w-4 text-success" aria-hidden="true" />}
                        {health === 'error' && <XCircle className="h-4 w-4 text-danger" aria-hidden="true" />}
                        {health === 'checking' && <AlertCircle className="h-4 w-4 text-warning" aria-hidden="true" />}
                      </span>
                    </div>

                    <p className="mt-3 text-sm font-semibold text-foreground">{node.label}</p>
                    <p className="text-xs text-muted-foreground">{node.subtitle}</p>
                    <span
                      className={`mt-2.5 inline-flex rounded-full px-2 py-0.5 font-mono text-[10.5px] font-semibold ${
                        health === 'error'
                          ? 'bg-rose-500/15 text-danger'
                          : health === 'checking'
                          ? 'bg-amber-500/15 text-warning'
                          : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400'
                      }`}
                    >
                      {health === 'checking' ? 'Probing…' : node.response}
                    </span>
                  </button>

                  {index < NODES.length - 1 && (
                    <div className="flex items-center justify-center md:w-16" aria-hidden="true">
                      <div
                        className={`h-8 w-0.5 md:h-0.5 md:w-full ${
                          index === 0
                            ? 'bg-emerald-500/60'
                            : 'border-l-2 border-dashed border-rose-500/70 md:border-l-0 md:border-t-2'
                        }`}
                      />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Node Inspector Footer */}
          <div className="mt-7 rounded-xl border border-border bg-background p-4 sm:p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-semibold text-foreground">
                    Inspecting: {activeNode.label}
                  </h3>
                  <Badge
                    variant={
                      activeHealth === 'error' ? 'danger' : activeHealth === 'checking' ? 'warning' : 'success'
                    }
                    size="sm"
                    pill
                  >
                    {activeHealth === 'error' ? 'Fault detected' : activeHealth === 'checking' ? 'Checking' : 'Operational'}
                  </Badge>
                </div>
                <p role="status" className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {activeNode.detail}
                </p>
              </div>

              <div className="flex shrink-0 gap-4 border-t border-border pt-3 font-mono text-xs sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-muted-foreground">Node</span>
                  <span className="font-semibold text-foreground">{activeNode.location}</span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-muted-foreground">Latency</span>
                  <span className="font-semibold tabular-nums text-foreground">{activeNode.latency}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BadGateway502;
