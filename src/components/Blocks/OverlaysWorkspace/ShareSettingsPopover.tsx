import { CopyButton, Popover, Switch } from 'kalki-ui';

export default function ShareSettingsPopover() {
  return (
    <div className="flex min-h-[16rem] items-start justify-center rounded-2xl border border-border bg-card p-6 pt-8">
      <Popover position="bottom" width={260}>
        <Popover.Target>
          <button type="button" className="cursor-pointer rounded-lg border border-border bg-muted/60 px-4 py-2 text-xs font-semibold hover:bg-muted">
            Share Workspace
          </button>
        </Popover.Target>
        <Popover.Dropdown>
          <div className="space-y-3">
            <p className="text-xs font-semibold">Public Link Access</p>
            <Switch label="Allow read-only guests" defaultChecked size="sm" />
            <CopyButton value="https://kalki-ui.vercel.app/s/demo" label="Copy Share URL" copiedLabel="Copied!" />
          </div>
        </Popover.Dropdown>
      </Popover>
    </div>
  );
}
