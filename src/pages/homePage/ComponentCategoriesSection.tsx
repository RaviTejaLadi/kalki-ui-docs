import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { categorizedRoutesComponents } from '@/components/Layout/ComponentsLayout/categorizedRoutesComponents';

export default function ComponentCategoriesSection() {
  return (
    <section className="docs-width border-t border-border/80 py-10 sm:py-14" aria-labelledby="categories-heading">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--docs-accent)]">Catalog</p>
          <h2 id="categories-heading" className="text-2xl font-semibold tracking-[-0.025em] sm:text-3xl">
            Component categories
          </h2>
        </div>
        <Link to="/components" className="docs-action docs-action-secondary">
          Browse all components <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {categorizedRoutesComponents.map(({ id, category, path, components, Icon }) => (
          <Link key={id} to={path || components[0].path} className="docs-category group">
            <span className="docs-category-icon">{Icon && <Icon size={18} strokeWidth={2} aria-hidden="true" />}</span>
            <div className="min-w-0 flex-1">
              <h3 className="text-[13px] font-semibold tracking-[-0.01em]">{category}</h3>
              <p className="mt-0.5 truncate text-xs text-muted-foreground">
                {components
                  .slice(0, 3)
                  .map(({ label }) => label)
                  .join(' · ')}
              </p>
            </div>
            <ArrowUpRight
              size={15}
              aria-hidden="true"
              className="shrink-0 text-muted-foreground transition-colors group-hover:text-[var(--docs-accent)]"
            />
          </Link>
        ))}
      </div>
    </section>
  );
}
