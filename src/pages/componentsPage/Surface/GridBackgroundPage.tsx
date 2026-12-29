import { ArrowLeft, Clock, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import Head from '@/components/Head';

const GridBackgroundPage = () => {
  return (
    <div className="container">
      <Head title="Grid Background" description="Decorative grid and dot background surface (coming soon)." />
      <div className="relative overflow-hidden rounded-2xl border border-border/85 bg-card/85 px-6 py-16 text-center shadow-[var(--docs-shadow-card)] sm:px-10">
        <div
          aria-hidden="true"
          className="docs-dot-grid-fade pointer-events-none absolute inset-0 opacity-75"
        />
        <div className="relative mx-auto flex max-w-md flex-col items-center">
          <span className="docs-category-icon mb-5 h-14 w-14 flex-none rounded-2xl">
            <Sparkles className="size-6" aria-hidden="true" />
          </span>
          <span className="docs-pill-badge mb-3">
            <Clock size={12} className="text-[var(--docs-accent)]" aria-hidden="true" />
            In development
          </span>
          <h1 className="docs-page-title">Grid Background</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground [text-wrap:pretty]">
            Documentation and interactive presets for Grid Background are on the way. In the meantime, explore the rest
            of the Surfaces category.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2.5">
            <Link to="/components" className="docs-action docs-action-primary">
              <ArrowLeft size={14} aria-hidden="true" />
              Back to components
            </Link>
            <Link to="/components/cards" className="docs-action docs-action-secondary">
              Explore Cards
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GridBackgroundPage;
