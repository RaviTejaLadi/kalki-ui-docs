import { Badge, Kbd, Autocomplete } from 'kalki-ui';

export default function GlobalRouteAutocomplete() {
  return (
    <div className="mx-auto w-full max-w-md space-y-3 rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <Badge variant="outline" pill size="sm">Quick Jump</Badge>
        <span className="flex items-center gap-1 text-[11px] text-muted-foreground"><Kbd size="xs">⌘</Kbd><Kbd size="xs">K</Kbd></span>
      </div>
      <Autocomplete label="Destination" placeholder="Search routes…" data={['/components', '/components-showcase', '/blocks', '/ecosystem', '/get-started']} />
    </div>
  );
}
