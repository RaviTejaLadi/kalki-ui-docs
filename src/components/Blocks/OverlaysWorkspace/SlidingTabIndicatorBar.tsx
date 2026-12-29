import { useEffect, useRef, useState } from 'react';
import { Badge, FloatingIndicator } from 'kalki-ui';

const TABS = ['Overview', 'Deploys', 'Logs', 'Settings'];

export default function SlidingTabIndicatorBar() {
  const [active, setActive] = useState(0);
  const [parentEl, setParentEl] = useState<HTMLDivElement | null>(null);
  const [targetEl, setTargetEl] = useState<HTMLButtonElement | null>(null);
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  useEffect(() => setTargetEl(refs.current[active] ?? null), [active]);
  return (
    <div className="mx-auto flex w-full max-w-lg flex-col items-center gap-3 rounded-2xl border border-border bg-card p-6">
      <div ref={setParentEl} className="relative inline-flex rounded-xl border border-border bg-muted/60 p-1">
        <FloatingIndicator target={targetEl} parent={parentEl} className="rounded-lg bg-card shadow-sm" />
        {TABS.map((t, i) => (
          <button key={t} ref={(el) => { refs.current[i] = el; }} type="button" onClick={() => setActive(i)} className="relative z-10 cursor-pointer px-3.5 py-1.5 text-xs font-semibold text-foreground">
            {t}
          </button>
        ))}
      </div>
      <Badge variant="outline" pill size="sm">Active: {TABS[active]}</Badge>
    </div>
  );
}
