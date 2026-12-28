import { useState } from 'react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from 'kalki-ui';
import { AlertCircle, ArrowUpRight, HardDrive } from 'lucide-react';

interface Segment {
  id: string;
  label: string;
  gb: number;
  color: string;
  dot: string;
}

const TOTAL_GB = 500;

const SEGMENTS: Segment[] = [
  { id: 'media', label: 'Media & video', gb: 184.2, color: 'bg-blue-500', dot: 'bg-blue-500' },
  { id: 'docs', label: 'Documents & PDFs', gb: 86.4, color: 'bg-emerald-500', dot: 'bg-emerald-500' },
  { id: 'backups', label: 'Device backups', gb: 72.2, color: 'bg-amber-500', dot: 'bg-amber-500' },
];

const USED_GB = SEGMENTS.reduce((sum, seg) => sum + seg.gb, 0);
const FREE_GB = TOTAL_GB - USED_GB;
const USED_PCT = Math.round((USED_GB / TOTAL_GB) * 100);

const CardEight = () => {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <Card className="w-full max-w-[26rem] border-border/85 bg-card shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between gap-3 pb-3">
        <div className="flex items-center gap-3">
          <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-muted text-foreground">
            <HardDrive className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <CardTitle className="text-md font-semibold text-foreground">
              Cloud Storage
            </CardTitle>
            <p className="text-xs text-muted-foreground">Workspace Drive · Synced</p>
          </div>
        </div>
        <Badge variant="outline" pill size="sm">
          Pro · 500 GB
        </Badge>
      </CardHeader>

      <CardContent className="space-y-4 pb-4">
        <div className="flex items-baseline justify-between gap-2">
          <p className="font-mono text-2xl font-bold tracking-tight tabular-nums text-foreground">
            {USED_GB.toFixed(1)} <span className="text-sm font-medium text-muted-foreground">GB used</span>
          </p>
          <span className="font-mono text-xs font-semibold tabular-nums text-muted-foreground">
            {USED_PCT}%
          </span>
        </div>

        {/* Segmented usage meter */}
        <div
          className="flex h-3 w-full overflow-hidden rounded-full bg-muted"
          role="img"
          aria-label={`Storage usage: ${USED_GB.toFixed(1)} GB of ${TOTAL_GB} GB used`}
        >
          {SEGMENTS.map((seg) => {
            const widthPct = (seg.gb / TOTAL_GB) * 100;
            const dimmed = activeId !== null && activeId !== seg.id;
            return (
              <div
                key={seg.id}
                className={`h-full transition-opacity duration-200 ${seg.color} ${
                  dimmed ? 'opacity-30' : 'opacity-100'
                }`}
                style={{ width: `${widthPct}%` }}
              />
            );
          })}
        </div>

        {/* Interactive Legend */}
        <div className="space-y-1.5">
          {SEGMENTS.map((seg) => {
            const active = activeId === seg.id;
            return (
              <button
                key={seg.id}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveId(active ? null : seg.id)}
                className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-xs transition-colors ${
                  active ? 'bg-muted font-semibold' : 'hover:bg-muted/50'
                }`}
              >
                <span className="flex items-center gap-2 text-foreground">
                  <span className={`h-2.5 w-2.5 rounded-full ${seg.dot}`} aria-hidden="true" />
                  <span>{seg.label}</span>
                </span>
                <span className="font-mono tabular-nums text-muted-foreground">
                  {seg.gb.toFixed(1)} GB
                </span>
              </button>
            );
          })}

          <div className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs text-muted-foreground">
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-border" aria-hidden="true" />
              <span>Available capacity</span>
            </span>
            <span className="font-mono tabular-nums">{FREE_GB.toFixed(1)} GB</span>
          </div>
        </div>

        <div className="flex items-start gap-2 rounded-xl border border-amber-500/25 bg-amber-500/10 p-3 text-xs text-amber-800 dark:text-amber-300">
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Old build artifacts account for 28.4 GB and can be cleared safely.</span>
        </div>
      </CardContent>

      <CardFooter className="flex items-center justify-between gap-2 border-t border-border/75 pt-3.5">
        <Button variant="ghost" size="sm">
          Clean up
        </Button>
        <Button variant="primary" size="sm">
          Upgrade plan
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Button>
      </CardFooter>
    </Card>
  );
};

export default CardEight;
