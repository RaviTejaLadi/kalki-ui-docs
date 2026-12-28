import { Link } from 'react-router-dom';
import { Card, CardTitle, CardHeader } from 'kalki-ui';
import { Search } from 'lucide-react';
import { DocsDivider } from '@/components/shared/DocsDivider';
import React, { useState, useMemo } from 'react';
import { categorizedRoutesComponents } from '@/components/Layout/ComponentsLayout/categorizedRoutesComponents';

const ComponentsOverviewPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCategories = useMemo(() => {
    if (!searchQuery.trim()) {
      return categorizedRoutesComponents;
    }

    const query = searchQuery.toLowerCase();
    return categorizedRoutesComponents
      .map((category) => ({
        ...category,
        components: category.components.filter(
          (component) =>
            component.label.toLowerCase().includes(query) || component.description?.toLowerCase().includes(query)
        ),
      }))
      .filter((category) => category.components.length > 0);
  }, [searchQuery]);

  return (
    <div className="container py-4">
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="mb-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--docs-accent)]">Catalog</p>
          <h1 className="docs-page-title">Components</h1>
        </div>
        <div className="relative w-full max-w-sm shrink-0">
          <Search
            size={15}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            placeholder="Filter components…"
            className="docs-input pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search components"
          />
        </div>
      </div>
      <DocsDivider />

      <div className="my-5 w-full space-y-7">
        {filteredCategories.length > 0 ? (
          filteredCategories.map(({ category, components, id }) => (
            <section key={id} id={id}>
              <h2 className="mb-3 text-sm font-semibold tracking-[-0.01em] text-foreground">{category}</h2>
              <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,14rem),1fr))] gap-2.5">
                {components.map(({ path, label, Icon }) => (
                  <Link key={path} to={path} className="group block rounded-xl">
                    <Card className="h-full transition-all duration-150 group-hover:-translate-y-0.5 group-hover:border-primary/40 group-hover:shadow-md">
                      <CardHeader className="p-3.5">
                        <div className="flex items-center gap-3">
                          {Icon ? (
                            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[var(--docs-wash)] text-[var(--docs-accent)]">
                              <Icon className="size-4" />
                            </span>
                          ) : null}
                          <CardTitle className="text-[13px] font-semibold text-card-foreground">{label}</CardTitle>
                        </div>
                      </CardHeader>
                    </Card>
                  </Link>
                ))}
              </div>
            </section>
          ))
        ) : (
          <div className="py-12 text-center">
            <p className="text-sm text-muted-foreground">No components found matching &ldquo;{searchQuery}&rdquo;.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ComponentsOverviewPage;
