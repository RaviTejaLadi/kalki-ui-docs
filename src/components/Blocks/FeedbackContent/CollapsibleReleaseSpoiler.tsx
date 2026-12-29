import { Badge, Divider, Spoiler } from 'kalki-ui';

export default function CollapsibleReleaseSpoiler() {
  return (
    <div className="mx-auto w-full max-w-md space-y-3 rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground">v3.3.0 Changelog</h3>
        <Badge variant="primary" pill size="sm">Latest</Badge>
      </div>
      <Divider />
      <Spoiler maxHeight={48} showLabel="Read full notes" hideLabel="Show less">
        <p className="text-xs leading-relaxed text-muted-foreground">
          Added 100 new real-world UI blocks across 10 categories, dedicated ecosystem reference pages for six companion packages, Basic/Medium/Advanced usage recipes across every component doc page, hover-only scrollbars, and arrow-free 8-position popovers.
        </p>
      </Spoiler>
    </div>
  );
}
