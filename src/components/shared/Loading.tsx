import { Spinner } from 'kalki-ui';
import Logo from './TopBar/Logo';

export function RouteProgressBar() {
  return (
    <div aria-busy="true" aria-live="polite" className="min-h-[70vh] w-full flex-1">
      <div
        role="progressbar"
        aria-label="Loading page"
        className="docs-route-bar pointer-events-none fixed left-0 right-0 top-14 z-[55] h-[2px] overflow-hidden bg-transparent"
      >
        <div className="docs-route-bar-indicator h-full rounded-full" />
      </div>
    </div>
  );
}

export default function Loading() {
  return (
    <div className="flex min-h-[60vh] w-full flex-col items-center justify-center gap-4">
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-border/80 bg-card/80 px-8 py-6 shadow-[var(--docs-shadow-card)] backdrop-blur-xl">
        <Logo />
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Spinner variant="secondary" size="sm" aria-label="Loading page" />
          <span>Loading…</span>
        </div>
      </div>
    </div>
  );
}
