import { ArrowLeft, Clock, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';
import Head from '@/components/Head';
import { IMetaData } from '@/types/metaData';

const metaData: IMetaData = {
  title: 'Popover',
  description:
    'A floating container that appears next to a trigger element, often used for tooltips or contextual information.',
};

const PopoverPage = () => {
  return (
    <div className="container">
      <Head {...metaData} />
      <div className="relative overflow-hidden rounded-2xl border border-border/85 bg-card/85 px-6 py-16 text-center shadow-[var(--docs-shadow-card)] sm:px-10">
        <div
          aria-hidden="true"
          className="docs-dot-grid-fade pointer-events-none absolute inset-0 opacity-75"
        />
        <div className="relative mx-auto flex max-w-md flex-col items-center">
          <span className="docs-category-icon mb-5 h-14 w-14 flex-none rounded-2xl">
            <MessageSquare className="size-6" aria-hidden="true" />
          </span>
          <span className="docs-pill-badge mb-3">
            <Clock size={12} className="text-[var(--docs-accent)]" aria-hidden="true" />
            In development
          </span>
          <h1 className="docs-page-title">{metaData.title}</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground [text-wrap:pretty]">
            {metaData.description} Interactive examples and props documentation are coming soon.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2.5">
            <Link to="/components" className="docs-action docs-action-primary">
              <ArrowLeft size={14} aria-hidden="true" />
              Back to components
            </Link>
            <Link to="/components/modal" className="docs-action docs-action-secondary">
              Explore Modal
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PopoverPage;
