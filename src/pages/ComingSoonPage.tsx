import { ArrowLeft, Clock, Rocket } from 'lucide-react';
import { Link } from 'react-router-dom';

const ComingSoonPage = () => {
  return (
    <div className="docs-width max-w-2xl py-16 sm:py-24">
      <div className="relative overflow-hidden rounded-2xl border border-border/85 bg-card/90 px-6 py-16 text-center shadow-[var(--docs-shadow-window)] sm:px-10">
        <div
          aria-hidden="true"
          className="docs-dot-grid-fade pointer-events-none absolute inset-0 opacity-75"
        />
        <div className="relative mx-auto flex max-w-md flex-col items-center">
          <div className="docs-category-icon mb-5 h-16 w-16 flex-none rounded-2xl" aria-hidden="true">
            <Rocket className="size-7" />
          </div>

          <span className="docs-pill-badge mb-4" aria-live="polite">
            <Clock className="size-3 text-[var(--docs-accent)]" aria-hidden="true" />
            Component under development
          </span>

          <h1 className="docs-page-title">Coming Soon</h1>

          <p className="mt-3 text-sm leading-relaxed text-muted-foreground [text-wrap:pretty] sm:text-base">
            We&apos;re currently crafting this page and its interactive examples. Stay tuned for updates!
          </p>

          <Link to="/components" className="docs-action docs-action-primary mt-7">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Browse components
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ComingSoonPage;
