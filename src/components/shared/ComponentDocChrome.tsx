import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Code2, Eye, Layers, Table2 } from 'lucide-react';
import { categorizedRoutesComponents } from '@/components/Layout/ComponentsLayout/categorizedRoutesComponents';

type FlattenedComponent = {
  categoryId: string;
  category: string;
  categoryPath?: string;
  label: string;
  path: string;
  description?: string;
  Icon?: React.ElementType;
};

const ALL_COMPONENTS: FlattenedComponent[] = categorizedRoutesComponents.flatMap((cat) =>
  cat.components.map((comp) => ({
    categoryId: cat.id,
    category: cat.category,
    categoryPath: cat.path,
    label: comp.label,
    path: comp.path,
    description: comp.description,
    Icon: comp.Icon,
  }))
);

function resolveCurrentIndex(pathname: string): number {
  const normalized = pathname === '/components/model' ? '/components/modal' : pathname;
  return ALL_COMPONENTS.findIndex((item) => item.path === normalized);
}

const JUMP_CANDIDATES = [
  { id: 'playground', label: 'Playground', Icon: Eye },
  { id: 'import', label: 'Import', Icon: Code2 },
  { id: 'examples', label: 'Examples', Icon: Layers },
  { id: 'props', label: 'Props', Icon: Table2 },
] as const;

export function ComponentDocHeader() {
  const { pathname } = useLocation();
  const currentIndex = resolveCurrentIndex(pathname);
  const current = currentIndex >= 0 ? ALL_COMPONENTS[currentIndex] : null;
  const [availableIds, setAvailableIds] = useState<string[]>([]);

  useEffect(() => {
    if (!current) {
      setAvailableIds([]);
      return;
    }

    const scan = () => {
      const found = JUMP_CANDIDATES.filter((c) => Boolean(document.getElementById(c.id))).map((c) => c.id);
      setAvailableIds(found);
    };

    const raf = window.requestAnimationFrame(scan);
    const timer = window.setTimeout(scan, 180);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [current, pathname]);

  const jumpLinks = useMemo(
    () => JUMP_CANDIDATES.filter((item) => availableIds.includes(item.id)),
    [availableIds]
  );

  if (!current) return null;

  const Icon = current.Icon;

  return (
    <div className="container mb-6">
      <header className="relative overflow-hidden rounded-2xl border border-border/85 bg-card/85 p-5 shadow-[var(--docs-shadow-card)] backdrop-blur-sm sm:p-7">
        <div
          aria-hidden="true"
          className="docs-dot-grid-fade pointer-events-none absolute -right-10 -top-10 h-44 w-72 opacity-55"
        />
        <div className="relative">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
            <Link to="/components" className="transition-colors hover:text-foreground">
              Components
            </Link>
            <span aria-hidden="true" className="opacity-50">
              /
            </span>
            {current.categoryPath ? (
              <Link to={current.categoryPath} className="transition-colors hover:text-foreground">
                {current.category}
              </Link>
            ) : (
              <span>{current.category}</span>
            )}
            <span aria-hidden="true" className="opacity-50">
              /
            </span>
            <span className="font-medium text-foreground">{current.label}</span>
          </nav>

          {/* Title row */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex min-w-0 items-start gap-3.5">
              {Icon ? (
                <span className="docs-category-icon mt-0.5 h-11 w-11 flex-none">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
              ) : null}
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="docs-page-title text-[clamp(1.65rem,1.3rem+1.2vw,2.2rem)]">{current.label}</h1>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-muted/65 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#30d158]" aria-hidden="true" />
                    {current.category}
                  </span>
                </div>
                {current.description ? (
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground [text-wrap:pretty]">
                    {current.description}
                  </p>
                ) : null}
              </div>
            </div>
          </div>

          {/* Quick-jump anchors */}
          {jumpLinks.length > 0 && (
            <nav aria-label="On this page" className="mt-5 flex flex-wrap items-center gap-2 border-t border-border/70 pt-4">
              <span className="mr-1 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                Jump to
              </span>
              {jumpLinks.map(({ id, label, Icon: JumpIcon }) => (
                <a key={id} href={`#${id}`} className="docs-jump-pill">
                  <JumpIcon className="size-3" aria-hidden="true" />
                  {label}
                </a>
              ))}
            </nav>
          )}
        </div>
      </header>
    </div>
  );
}

export function ComponentDocPagination() {
  const { pathname } = useLocation();
  const currentIndex = resolveCurrentIndex(pathname);
  if (currentIndex < 0) return null;

  const prev = currentIndex > 0 ? ALL_COMPONENTS[currentIndex - 1] : null;
  const next = currentIndex < ALL_COMPONENTS.length - 1 ? ALL_COMPONENTS[currentIndex + 1] : null;

  if (!prev && !next) return null;

  return (
    <div className="container mt-12">
      <nav
        aria-label="Component pagination"
        className="grid gap-3 border-t border-border/80 pt-7 sm:grid-cols-2"
      >
        {prev ? (
          <Link
            to={prev.path}
            className="docs-elevated-card group flex items-center gap-3 p-4"
          >
            <ArrowLeft
              className="size-4 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:-translate-x-0.5 group-hover:text-[var(--docs-accent)]"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-muted-foreground">Previous · {prev.category}</p>
              <p className="truncate text-sm font-semibold text-foreground transition-colors group-hover:text-[var(--docs-accent)]">
                {prev.label}
              </p>
            </div>
          </Link>
        ) : (
          <div />
        )}

        {next ? (
          <Link
            to={next.path}
            className="docs-elevated-card group flex items-center justify-end gap-3 p-4 text-right"
          >
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-muted-foreground">Next · {next.category}</p>
              <p className="truncate text-sm font-semibold text-foreground transition-colors group-hover:text-[var(--docs-accent)]">
                {next.label}
              </p>
            </div>
            <ArrowRight
              className="size-4 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[var(--docs-accent)]"
              aria-hidden="true"
            />
          </Link>
        ) : (
          <div />
        )}
      </nav>
    </div>
  );
}
