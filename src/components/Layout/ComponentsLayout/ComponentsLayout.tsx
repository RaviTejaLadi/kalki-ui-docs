import { Link, Outlet, useLocation } from 'react-router-dom';
import Sidebar, {
  SidebarBody,
  SidebarMenu,
  SidebarMenuItem,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarGroupContent,
} from '@/components/shared/SideBar';
import { MessageSquare, Menu, Search, LayoutGrid, Layers, Image, Sparkles, Package, Type } from 'lucide-react';
import { categorizedRoutesComponents } from './categorizedRoutesComponents';
import { cn } from '@/utils';
import { Button } from 'kalki-ui';
import { useState, useMemo, useEffect, Suspense } from 'react';
import { RouteProgressBar } from '@/components/shared/Loading';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/schadcn/sheet';
import { ComponentDocHeader, ComponentDocPagination } from '@/components/shared/ComponentDocChrome';
import { FooterSection } from '@/pages/homePage/FooterSection';

const totalComponentsCount = categorizedRoutesComponents.reduce((sum, cat) => sum + cat.components.length, 0);

export const AppSideBar = ({ className, onNavigate }: { className?: string; onNavigate?: () => void }) => {
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCategories = useMemo(() => {
    if (!searchQuery.trim()) {
      return categorizedRoutesComponents;
    }

    const query = searchQuery.trim().toLowerCase();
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
    <Sidebar className={cn('w-full max-w-[20rem] bg-transparent', className)}>
      <SidebarBody className="px-2 pb-10">
        <div className="docs-sidebar-sticky sticky top-0 z-10 px-1 pb-2.5 pt-3">
          <div className="relative">
            <Search
              size={13}
              className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="search"
              placeholder="Filter…"
              className="docs-input h-8 rounded-lg pl-8 text-xs"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Filter components"
            />
          </div>
        </div>

        <div className="px-1 pb-2">
          <Link
            to="/components"
            onClick={onNavigate}
            aria-current={location.pathname === '/components' ? 'page' : undefined}
            className={cn(
              'flex items-center justify-between rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors',
              location.pathname === '/components'
                ? 'bg-[var(--docs-wash)] text-[var(--docs-accent)]'
                : 'text-foreground/85 hover:bg-muted/70'
            )}
          >
            <span className="flex items-center gap-2">
              <LayoutGrid className="size-3.5" aria-hidden="true" />
              All Components
            </span>
            <span className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[10px] font-semibold tabular-nums text-muted-foreground">
              {totalComponentsCount}
            </span>
          </Link>
        </div>

        <SidebarGroup className="px-0">
          <SidebarGroupLabel>Components</SidebarGroupLabel>
          {filteredCategories.length === 0 && (
            <p role="status" className="px-3 py-2 text-xs text-muted-foreground">
              No matching components.
            </p>
          )}
          {filteredCategories.map(({ category, components, path, Icon }) => (
            <SidebarGroupContent key={category}>
              <SidebarMenuSub defaultOpen>
                <div className="flex items-center">
                  <SidebarMenuSubButton
                    title={category}
                    icon={Icon ? <Icon className="size-3.5 text-muted-foreground" /> : null}
                    isOpen
                  >
                    {category}
                  </SidebarMenuSubButton>
                  {path ? (
                    <Link to={path} onClick={onNavigate} className="sr-only">
                      View {category}
                    </Link>
                  ) : null}
                </div>
                {components.map(({ path: itemPath, label, Icon: ItemIcon }) => {
                  const isActive = location.pathname === itemPath;
                  return (
                    <SidebarMenuSubItem
                      aria-current={isActive ? 'page' : undefined}
                      key={itemPath}
                      to={itemPath}
                      onClick={onNavigate}
                      icon={
                        ItemIcon ? (
                          <ItemIcon
                            className={cn(
                              'size-3.5 shrink-0',
                              isActive ? 'text-[var(--docs-accent)]' : 'text-muted-foreground'
                            )}
                          />
                        ) : null
                      }
                      className={cn(
                        isActive &&
                          'bg-[var(--docs-wash)] font-semibold text-[var(--docs-accent)] shadow-[inset_2px_0_0_var(--docs-accent)] hover:bg-[var(--docs-wash)] hover:text-[var(--docs-accent)]'
                      )}
                    >
                      {label}
                    </SidebarMenuSubItem>
                  );
                })}
              </SidebarMenuSub>
            </SidebarGroupContent>
          ))}
        </SidebarGroup>
        <SidebarMenu className="mt-4 border-t border-border/70 pt-3">
          <SidebarMenuItem to="/ecosystem" icon={<Layers className="size-3.5 text-muted-foreground" />}>
            Ecosystem Hub
          </SidebarMenuItem>
          <SidebarMenuItem
            to="https://kalki-ui-hooks-docs.vercel.app/"
            icon={<Package className="size-3.5 text-muted-foreground" />}
          >
            Kalki Hooks
          </SidebarMenuItem>
          <SidebarMenuItem
            to="https://kalki-ui-toast-docs.vercel.app/"
            icon={<MessageSquare className="size-3.5 text-muted-foreground" />}
          >
            Kalki Toast
          </SidebarMenuItem>
          <SidebarMenuItem
            to="https://kalki-ui-image-viewer-docs.vercel.app/"
            icon={<Image className="size-3.5 text-muted-foreground" />}
          >
            Image Viewer
          </SidebarMenuItem>
          <SidebarMenuItem
            to="https://react-ui-essentials-icons.vercel.app/"
            icon={<Sparkles className="size-3.5 text-muted-foreground" />}
          >
            Essentials Icons
          </SidebarMenuItem>
          <SidebarMenuItem
            to="https://react-ui-essentials.vercel.app/"
            icon={<LayoutGrid className="size-3.5 text-muted-foreground" />}
          >
            UI Essentials
          </SidebarMenuItem>
          <SidebarMenuItem
            to="https://react-creative-text-docs.vercel.app/"
            icon={<Type className="size-3.5 text-muted-foreground" />}
          >
            Creative Text
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarBody>
    </Sidebar>
  );
};

export default function ComponentsLayout() {
  const location = useLocation();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    setMobileNavOpen(false);
  }, [location.pathname]);

  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] w-full overflow-x-hidden">
      <aside
        aria-label="Component documentation"
        className="docs-sidebar fixed left-0 top-14 z-30 hidden h-[calc(100vh-3.5rem)] w-60 border-r border-border/80 lg:block"
      >
        <AppSideBar className="h-full" />
      </aside>

      <div className="ml-0 flex min-h-[calc(100vh-3.5rem)] w-full min-w-0 flex-1 flex-col overflow-x-hidden lg:ml-60">
        <div className="docs-header sticky top-14 z-20 flex items-center gap-2 border-b border-border/70 px-4 py-2 lg:hidden">
          <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="xs" aria-label="Open components menu">
                <Menu className="size-3.5" />
                <span>Components</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[min(100vw,20rem)] p-0">
              <SheetHeader className="border-b border-border/70 px-4 py-3 text-left">
                <SheetTitle className="text-sm">Components</SheetTitle>
              </SheetHeader>
              <div className="h-[calc(100vh-4rem)] overflow-y-auto">
                <AppSideBar onNavigate={() => setMobileNavOpen(false)} />
              </div>
            </SheetContent>
          </Sheet>
        </div>
        <div className="docs-component-content flex-1 py-5 sm:py-7">
          <ComponentDocHeader />
          <Suspense fallback={<RouteProgressBar />}>
            <Outlet />
          </Suspense>
          <ComponentDocPagination />
        </div>
        <FooterSection compact className="mt-10" />
      </div>
    </div>
  );
}
