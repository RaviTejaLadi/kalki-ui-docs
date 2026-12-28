import { ChevronUp } from 'lucide-react';

export const ScrollToTopPreviews = {
  basic: (
    <div className="flex flex-col items-center justify-center gap-2 py-2 text-center">
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll to top preview"
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/80 bg-card text-foreground shadow-md backdrop-blur-xl transition-transform hover:scale-105"
      >
        <ChevronUp className="size-4" strokeWidth={2.25} aria-hidden="true" />
      </button>
      <span className="text-xs text-muted-foreground">Floating button appears on scroll</span>
    </div>
  ),
};
