import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Head from '@/components/Head';
import { categorizedRoutesComponents } from '@/components/Layout/ComponentsLayout/categorizedRoutesComponents';

interface CategoryHubPageProps {
  categoryId: string;
  description: string;
}

export const CategoryHubPage: React.FC<CategoryHubPageProps> = ({ categoryId, description }) => {
  const category = categorizedRoutesComponents.find((c) => c.id === categoryId);
  if (!category) return null;

  return (
    <div className="container">
      <Head title={category.category} description={description} />
      <header className="relative mb-7 overflow-hidden rounded-2xl border border-border/85 bg-card/85 p-6 shadow-[var(--docs-shadow-card)] sm:p-7">
        <div
          aria-hidden="true"
          className="docs-dot-grid-fade pointer-events-none absolute -right-10 -top-10 h-44 w-72 opacity-55"
        />
        <div className="relative">
          <p className="docs-eyebrow mb-2">Category Overview</p>
          <h1 className="docs-page-title">{category.category}</h1>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted-foreground [text-wrap:pretty]">
            {description}
          </p>
        </div>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {category.components.map((comp) => {
          const Icon = comp.Icon;
          return (
            <Link
              key={comp.path}
              to={comp.path}
              className="docs-elevated-card group flex flex-col justify-between p-4 transition-colors hover:border-[var(--docs-accent)]/40"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    {Icon ? (
                      <span className="docs-category-icon h-8 w-8 flex-none">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                    ) : null}
                    <h2 className="text-sm font-semibold text-foreground group-hover:text-[var(--docs-accent)]">
                      {comp.label}
                    </h2>
                  </div>
                  <ArrowRight
                    size={14}
                    className="mt-1 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--docs-accent)]"
                    aria-hidden="true"
                  />
                </div>
                {comp.description ? (
                  <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">
                    {comp.description}
                  </p>
                ) : null}
              </div>
              <span className="mt-3 inline-flex font-mono text-[11px] text-muted-foreground/80">
                {comp.path}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryHubPage;
