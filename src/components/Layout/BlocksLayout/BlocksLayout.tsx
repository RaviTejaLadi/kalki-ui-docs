import { useEffect, useMemo, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { LayoutGrid, Menu, Search } from 'lucide-react';
import { Button } from 'kalki-ui';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/schadcn/sheet';
import { cn } from '@/utils';
import { categorizedBlocksRoutesData, TOTAL_BLOCKS_COUNT } from './categorizedBlocksRoutes';
import { blocksCatalog } from './blocksCatalog';
import { FooterSection } from '@/pages/homePage/FooterSection';

function BlocksSidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const location = useLocation();
  const [filter, setFilter] = useState('');

  const filteredCategories = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return categorizedBlocksRoutesData;
    return categorizedBlocksRoutesData.filter(
      (cat) =>
        cat.category.toLowerCase().includes(q) ||
        cat.description.toLowerCase().includes(q) ||
        blocksCatalog.some(
          (block) =>
            block.categoryId === cat.id &&
            (`${block.title} ${block.description} ${block.tags.join(' ')}`.toLowerCase().includes(q))
        )
    );
  }, [filter]);

  const activeCategory = categorizedBlocksRoutesData.find((cat) => location.pathname === cat.path);
  const activeBlocks = useMemo(
    () => (activeCategory ? blocksCatalog.filter((b) => b.categoryId === activeCategory.id) : []),
    [activeCategory]
  );

  return (
    <div className="flex h-full flex-col overflow-y-auto px-2 pb-12">
      <div className="docs-sidebar-sticky sticky top-0 z-10 px-1 pb-2.5 pt-3">
        <div className="relative">
          <Search
            size={13}
            className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Filter blocks…"
            aria-label="Filter block categories"
            className="docs-input h-8 rounded-lg pl-8 text-xs"
          />
        </div>
      </div>

      <div className="px-1">
        <Link
          to="/blocks"
          onClick={onNavigate}
          aria-current={location.pathname === '/blocks' ? 'page' : undefined}
          className={cn(
            'mb-3 flex items-center justify-between rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors',
            location.pathname === '/blocks'
              ? 'bg-[var(--docs-wash)] text-[var(--docs-accent)]'
              : 'text-foreground/85 hover:bg-muted/70'
          )}
        >
          <span className="flex items-center gap-2">
            <LayoutGrid className="size-3.5" aria-hidden="true" />
            All Blocks
          </span>
          <span className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[10px] font-semibold tabular-nums text-muted-foreground">
            {TOTAL_BLOCKS_COUNT}
          </span>
        </Link>

        <p className="mb-1.5 px-2.5 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
          Categories
        </p>

        <nav aria-label="Block categories" className="space-y-0.5">
          {filteredCategories.length === 0 ? (
            <p className="px-2.5 py-2 text-xs text-muted-foreground">No matching categories.</p>
          ) : (
            filteredCategories.map((cat) => {
              const Icon = cat.icon;
              const isActive = location.pathname === cat.path;
              return (
                <div key={cat.id}>
                  <Link
                    to={cat.path}
                    onClick={onNavigate}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-[12.5px] font-medium transition-colors',
                      isActive
                        ? 'bg-[var(--docs-wash)] font-semibold text-[var(--docs-accent)]'
                        : 'text-muted-foreground hover:bg-muted/70 hover:text-foreground'
                    )}
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <Icon
                        className={cn('size-3.5 shrink-0', isActive ? 'text-[var(--docs-accent)]' : 'text-muted-foreground')}
                        aria-hidden="true"
                      />
                      <span className="truncate">{cat.shortLabel}</span>
                    </span>
                    <span className="shrink-0 font-mono text-[10.5px] tabular-nums opacity-75">{cat.count}</span>
                  </Link>

                  {isActive && activeBlocks.length > 0 && (
                    <ul className="ml-4 mt-1 space-y-0.5 border-l border-border/80 pl-2.5">
                      {activeBlocks.map((block) => {
                        const isHashActive = location.hash === `#${block.id}`;
                        return (
                          <li key={block.id}>
                            <a
                              href={`#${block.id}`}
                              onClick={onNavigate}
                              className={cn(
                                'flex items-center gap-2 rounded-md px-2 py-1 text-[11.5px] transition-colors',
                                isHashActive
                                  ? 'font-semibold text-[var(--docs-accent)]'
                                  : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground'
                              )}
                            >
                              <span className="font-mono text-[10px] tabular-nums opacity-70">
                                {String(block.number).padStart(2, '0')}
                              </span>
                              <span className="truncate">{block.title}</span>
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              );
            })
          )}
        </nav>
      </div>
    </div>
  );
}

const BlocksLayout = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] w-full overflow-x-hidden">
      <aside
        aria-label="Blocks navigation"
        className="docs-sidebar fixed left-0 top-14 z-30 hidden h-[calc(100vh-3.5rem)] w-60 border-r border-border/80 lg:block"
      >
        <BlocksSidebarContent />
      </aside>

      <div className="ml-0 flex min-h-[calc(100vh-3.5rem)] w-full min-w-0 flex-1 flex-col overflow-x-hidden lg:ml-60">
        <div className="docs-header sticky top-14 z-20 flex items-center gap-2 border-b border-border/70 px-4 py-2 lg:hidden">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="xs" aria-label="Open blocks menu">
                <Menu className="size-3.5" aria-hidden="true" />
                <span>Blocks menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[min(100vw,20rem)] p-0">
              <SheetHeader className="border-b border-border/70 px-4 py-3 text-left">
                <SheetTitle className="text-sm">UI Blocks ({TOTAL_BLOCKS_COUNT})</SheetTitle>
              </SheetHeader>
              <div className="h-[calc(100vh-4rem)] overflow-y-auto">
                <BlocksSidebarContent onNavigate={() => setMobileOpen(false)} />
              </div>
            </SheetContent>
          </Sheet>
        </div>

        <div className="flex-1 py-5 sm:py-7">
          <Outlet />
        </div>
        <FooterSection compact className="mt-10" />
      </div>
    </div>
  );
};

export default BlocksLayout;
