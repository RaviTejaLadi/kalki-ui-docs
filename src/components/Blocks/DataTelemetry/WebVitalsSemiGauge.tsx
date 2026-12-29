import { Badge, SemiCircleProgress } from 'kalki-ui';

export default function WebVitalsSemiGauge() {
  return (
    <div className="mx-auto flex w-full max-w-sm flex-col items-center gap-3 rounded-2xl border border-border bg-card p-6 text-center">
      <Badge variant="success" pill size="sm">Healthy</Badge>
      <SemiCircleProgress value={96} size={200} thickness={14} label={<span className="font-mono text-2xl font-bold text-foreground">96</span>} />
      <p className="text-xs text-muted-foreground">LCP 1.1s · CLS 0.01 · INP 42ms</p>
    </div>
  );
}
