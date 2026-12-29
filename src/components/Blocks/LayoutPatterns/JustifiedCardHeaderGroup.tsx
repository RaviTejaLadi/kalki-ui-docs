import { ActionIcon, Badge, Group } from 'kalki-ui';
import { Filter, Plus } from 'lucide-react';

export default function JustifiedCardHeaderGroup() {
  return (
    <div className="mx-auto w-full max-w-xl rounded-2xl border border-border bg-card px-5 py-3.5">
      <Group justify="between" align="center">
        <Group gap="sm">
          <h3 className="text-sm font-semibold text-foreground">Workspace Projects</h3>
          <Badge variant="primary" pill size="sm">12 active</Badge>
        </Group>
        <Group gap="xs">
          <ActionIcon aria-label="Filter projects" variant="outline" size="sm"><Filter size={14} /></ActionIcon>
          <ActionIcon aria-label="New project" variant="primary" size="sm"><Plus size={14} /></ActionIcon>
        </Group>
      </Group>
    </div>
  );
}
