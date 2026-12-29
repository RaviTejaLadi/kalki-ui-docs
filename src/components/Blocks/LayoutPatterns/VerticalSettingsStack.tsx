import { Divider, Stack, Switch } from 'kalki-ui';

export default function VerticalSettingsStack() {
  return (
    <div className="mx-auto w-full max-w-md rounded-2xl border border-border bg-card p-5">
      <Stack className="gap-3">
        <Switch labelPosition="start" defaultChecked label="Auto-save drafts" description="Sync edits every 5 seconds." />
        <Divider />
        <Switch labelPosition="start" variant="success" defaultChecked label="Reduced motion aware" description="Respect system accessibility flags." />
        <Divider />
        <Switch labelPosition="start" label="Beta features" description="Opt in to upcoming lab blocks." />
      </Stack>
    </div>
  );
}
