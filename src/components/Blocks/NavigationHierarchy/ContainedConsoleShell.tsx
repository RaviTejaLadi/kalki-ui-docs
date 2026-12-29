import { AppShell, Badge, NavLink } from 'kalki-ui';

export default function ContainedConsoleShell() {
  return (
    <div className="mx-auto h-64 w-full max-w-2xl overflow-hidden rounded-2xl border border-border bg-background">
      <AppShell header={{ height: 42, position: 'static' }} navbar={{ width: 170, breakpoint: 'sm' }} padding="md">
        <AppShell.Header className="justify-between px-4">
          <span className="text-xs font-bold">Console</span>
          <Badge variant="success" pill size="sm">Live</Badge>
        </AppShell.Header>
        <AppShell.Navbar className="gap-1 p-2">
          <NavLink label="Overview" active />
          <NavLink label="Deployments" />
          <NavLink label="Settings" />
        </AppShell.Navbar>
        <AppShell.Main className="text-xs text-muted-foreground">Clean hairline borders with zero overlap.</AppShell.Main>
      </AppShell>
    </div>
  );
}
