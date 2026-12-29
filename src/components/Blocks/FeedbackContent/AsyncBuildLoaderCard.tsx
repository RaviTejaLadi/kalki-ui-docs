import { Badge, Loader, Progress } from 'kalki-ui';

export default function AsyncBuildLoaderCard() {
  return (
    <div className="mx-auto flex w-full max-w-md flex-col items-center gap-3 rounded-2xl border border-border bg-card p-6 text-center">
      <Loader variant="bars" size="md" color="primary" label="Building bundle" />
      <Badge variant="info" pill size="sm">Compiling</Badge>
      <p className="text-xs text-muted-foreground">Bundling 149 tree-shakeable entrypoints…</p>
      <Progress indeterminate size="xs" color="primary" label="Compilation progress" />
    </div>
  );
}
