import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { categorizedRoutesComponents } from '@/components/Layout/ComponentsLayout/categorizedRoutesComponents';

export default function ComponentCategoriesSection() {
  return (
    <section className="docs-width border-t border-border py-9 sm:py-12" aria-labelledby="categories-heading">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="categories-heading" className="text-2xl font-semibold tracking-tight sm:text-3xl">Component categories</h2>
        </div>
        <Link to="/components" className="docs-action docs-action-secondary">
          Browse all components <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {categorizedRoutesComponents.map(({ id, category, path, components, Icon }) => (
          <Link key={id} to={path || components[0].path} className="docs-category group">
            <span className="docs-category-icon">{Icon && <Icon size={19} aria-hidden="true" />}</span>
            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-semibold">{category}</h3>
              <p className="mt-1 truncate text-xs text-muted-foreground">{components.slice(0, 3).map(({ label }) => label).join(' · ')}</p>
            </div>
            <ArrowUpRight size={16} aria-hidden="true" className="shrink-0 text-muted-foreground group-hover:text-[var(--docs-accent)]" />
          </Link>
        ))}
      </div>
    </section>
  );
}

