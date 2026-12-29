import { useState } from 'react';
import { Button, Dialog, Progress } from 'kalki-ui';

export default function CornerUpdateDialogDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="mx-auto flex w-full max-w-md flex-col items-center gap-3 rounded-2xl border border-border bg-card p-6 text-center">
      <p className="text-xs text-muted-foreground">Launch a non-modal corner status dialog without blocking page interaction.</p>
      <Button variant="primary" size="sm" onClick={() => setOpen((o) => !o)}>
        {open ? 'Hide Dialog' : 'Show Update Dialog'}
      </Button>
      <Dialog opened={open} onClose={() => setOpen(false)} position={{ bottom: 24, right: 24 }}>
        <div className="space-y-2">
          <p className="text-xs font-semibold">Downloading v3.3.0</p>
          <Progress value={72} size="xs" color="success" label="Download" />
        </div>
      </Dialog>
    </div>
  );
}
