import { useState } from 'react';
import { Button, Collapse, Switch } from 'kalki-ui';

export default function AccordionConfigCollapse() {
  const [open, setOpen] = useState(true);
  return (
    <div className="mx-auto w-full max-w-md space-y-3 rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground">Advanced Webhook Rules</h3>
        <Button size="xs" variant="outline" onClick={() => setOpen((o) => !o)}>{open ? 'Hide' : 'Show'}</Button>
      </div>
      <Collapse in={open} animateOpacity>
        <div className="space-y-3 border-t border-border/70 pt-3">
          <Switch label="Verify HMAC signatures" defaultChecked size="sm" />
          <Switch label="Retry on HTTP 5xx" defaultChecked size="sm" />
        </div>
      </Collapse>
    </div>
  );
}
