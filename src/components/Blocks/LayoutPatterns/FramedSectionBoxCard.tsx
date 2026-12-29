import { Badge, Box, Group } from 'kalki-ui';

export default function FramedSectionBoxCard() {
  return (
    <Box className="mx-auto w-full max-w-md rounded-2xl border border-border bg-card p-5 shadow-sm">
      <Group justify="between" align="center">
        <div>
          <p className="text-sm font-semibold text-foreground">Workspace Tier</p>
          <p className="text-xs text-muted-foreground">Billed annually · Next invoice Jan 1</p>
        </div>
        <Badge variant="success" pill size="sm">Pro</Badge>
      </Group>
    </Box>
  );
}
