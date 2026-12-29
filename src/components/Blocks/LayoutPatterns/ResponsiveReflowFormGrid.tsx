import { Grid, Input } from 'kalki-ui';

export default function ResponsiveReflowFormGrid() {
  return (
    <div className="mx-auto w-full max-w-2xl rounded-2xl border border-border bg-card p-5">
      <Grid gap="sm">
        <Grid.Col span={{ base: 12, sm: 6 }}><Input placeholder="First name" aria-label="First name" /></Grid.Col>
        <Grid.Col span={{ base: 12, sm: 6 }}><Input placeholder="Last name" aria-label="Last name" /></Grid.Col>
        <Grid.Col span={12}><Input placeholder="Street address" aria-label="Street address" /></Grid.Col>
        <Grid.Col span={{ base: 12, sm: 5 }}><Input placeholder="City" aria-label="City" /></Grid.Col>
        <Grid.Col span={{ base: 6, sm: 4 }}><Input placeholder="State" aria-label="State" /></Grid.Col>
        <Grid.Col span={{ base: 6, sm: 3 }}><Input placeholder="ZIP" aria-label="ZIP" /></Grid.Col>
      </Grid>
    </div>
  );
}
