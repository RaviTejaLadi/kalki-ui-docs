import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { categorizedRoutesComponents } from '@/components/Layout/ComponentsLayout/categorizedRoutesComponents';

export default function ComponentCategoriesSection() {
  return (
    <section className="docs-width border-t border-border/80 py-12 sm:py-16" aria-labelledby="categories-heading">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="docs-eyebrow mb-1.5">Catalog</p>
          <h2 id="categories-heading" className="text-2xl font-semibold tracking-[-0.025em] sm:text-3xl">
            Component categories
          </h2>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Accessible building blocks organized by UI role.
          </p>
        </div>
        <Link to="/components" className="docs-action docs-action-secondary group">
          Browse all components
          <ArrowUpRight
            size={15}
            aria-hidden="true"
            className="transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </Link>
      </div>
      <div className="grid gap-3.5 sm:grid-cols-2">
        {categorizedRoutesComponents.map(({ id, category, path, components, Icon }) => (
          <Link key={id} to={path || components[0].path} className="docs-category group">
            <span className="docs-category-icon">{Icon && <Icon size={18} strokeWidth={2} aria-hidden="true" />}</span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <h3 className="truncate text-[13.5px] font-semibold tracking-[-0.01em] text-foreground transition-colors group-hover:text-[var(--docs-accent)]">
                  {category}
                </h3>
                <span className="shrink-0 rounded-md bg-muted/80 px-1.5 py-0.5 font-mono text-[10px] font-semibold tabular-nums text-muted-foreground">
                  {components.length}
                </span>
              </div>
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
              className="shrink-0 text-muted-foreground transition-all duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--docs-accent)]"
            />
          </Link>
        ))}
      </div>
    </section>
  );
}
