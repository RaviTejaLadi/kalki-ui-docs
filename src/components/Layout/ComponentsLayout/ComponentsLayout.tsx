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
import { MessageSquare, Menu, Search } from 'lucide-react';
import { categorizedRoutesComponents } from './categorizedRoutesComponents';
import { cn } from '@/utils';
import { Button } from 'kalki-ui';
import { useState, useMemo, useEffect } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/schadcn/sheet';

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
      <SidebarBody className="px-2 pb-12">
        <div className="sticky top-0 z-10 bg-transparent px-1 pb-2 pt-3 backdrop-blur-md">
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
                          'bg-[var(--docs-wash)] font-semibold text-[var(--docs-accent)] hover:bg-[var(--docs-wash)] hover:text-[var(--docs-accent)]'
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
          <SidebarMenuItem
            to="https://kalki-ui-toast-docs.vercel.app/"
            icon={<MessageSquare className="size-3.5 text-muted-foreground" />}
          >
            Toast Docs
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

      <div className="ml-0 w-full min-w-0 flex-1 overflow-x-hidden lg:ml-60">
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
        <div className="docs-component-content py-5 sm:py-7">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
