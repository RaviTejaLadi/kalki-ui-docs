import { Button, Center, ThemeIcon } from 'kalki-ui';
import { FolderPlus } from 'lucide-react';

export default function EmptyDropzoneCentered() {
  return (
    <Center className="mx-auto h-48 w-full max-w-md flex-col gap-3 rounded-2xl border border-dashed border-border bg-muted/20 p-6 text-center">
      <ThemeIcon variant="soft" color="primary" size="lg"><FolderPlus size={18} /></ThemeIcon>
      <div>
        <p className="text-sm font-semibold text-foreground">No datasets connected</p>
        <p className="mt-1 text-xs text-muted-foreground">Link your first warehouse table to start charting.</p>
      </div>
      <Button size="xs" variant="primary">Add Dataset</Button>
    </Center>
  );
}
