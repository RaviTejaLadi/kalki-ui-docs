import { ActionIcon, Badge, Menu } from 'kalki-ui';
import { MoreHorizontal } from 'lucide-react';

export default function ContextActionsMenuCard() {
  return (
    <div className="mx-auto flex min-h-[8rem] w-full max-w-md items-center justify-between rounded-2xl border border-border bg-card p-5">
      <div>
        <div className="flex items-center gap-2">
          <p className="text-sm font-semibold text-foreground">Architecture Spec.md</p>
          <Badge variant="success" pill size="sm">Ready</Badge>
        </div>
        <p className="text-xs text-muted-foreground">Edited 5m ago · Click menu to export</p>
      </div>
      <Menu position="bottom-end">
        <Menu.Target>
          <ActionIcon aria-label="Document options" variant="outline"><MoreHorizontal size={15} /></ActionIcon>
        </Menu.Target>
        <Menu.Dropdown>
          <Menu.Label>Actions</Menu.Label>
          <Menu.Item rightSection="⌘E">Rename</Menu.Item>
          <Menu.Sub label="Export As">
            <Menu.Item>PDF</Menu.Item>
            <Menu.Item>Markdown</Menu.Item>
          </Menu.Sub>
          <Menu.Divider />
          <Menu.Item danger rightSection="⌫">Delete</Menu.Item>
        </Menu.Dropdown>
      </Menu>
    </div>
  );
}
