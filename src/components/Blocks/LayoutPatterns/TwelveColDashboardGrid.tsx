import { Grid, Stat } from 'kalki-ui';

export default function TwelveColDashboardGrid() {
  return (
    <div className="mx-auto w-full max-w-3xl">
      <Grid gap="sm">
        <Grid.Col span={{ base: 12, sm: 8 }}><div className="h-full rounded-2xl border border-border bg-card p-5"><p className="text-xs font-semibold text-foreground">Primary Analytics Canvas (8 cols)</p><p className="mt-1 text-xs text-muted-foreground">Reflows automatically to 12 columns on mobile viewports.</p></div></Grid.Col>
        <Grid.Col span={{ base: 12, sm: 4 }}><Stat><Stat.Label>Conversion</Stat.Label><Stat.Value>4.8%</Stat.Value><Stat.Delta trend="up">+0.6%</Stat.Delta></Stat></Grid.Col>
      </Grid>
    </div>
  );
}
