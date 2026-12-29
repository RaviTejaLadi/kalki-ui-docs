import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, Button } from 'kalki-ui';
import { docsData } from '@/types/docsData';
import { Inbox } from 'lucide-react';

export const columns = ['Name', 'Type', 'Default', 'Description'];
export const rows = [
  ['className', 'string', '-', 'Additional CSS classes applied to the Empty root element.'],
  ['children', 'ReactNode', '-', 'Content rendered inside the empty state (header, media, actions).'],
];

export const docs: docsData[] = [
  {
    title: 'Basic Empty',
    desc: 'A simple empty state with a title and description.',
    code: `
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyMedia } from "kalki-ui";
import { Inbox } from "lucide-react";

export default function BasicEmpty() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Inbox />
        </EmptyMedia>
        <EmptyTitle>No items yet</EmptyTitle>
        <EmptyDescription>Get started by adding your first item.</EmptyDescription>
      </EmptyHeader>
    </Empty>
  );
}
`,
    snippet: (
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Inbox className="size-6" />
          </EmptyMedia>
          <EmptyTitle>No items yet</EmptyTitle>
          <EmptyDescription>Get started by adding your first item.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    ),
  },
  {
    title: 'Empty with Action',
    desc: 'Use EmptyContent to place an action below the description.',
    code: `
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyContent, EmptyMedia } from "kalki-ui";
import { Inbox } from "lucide-react";
import { Button } from "kalki-ui";

export default function EmptyWithAction() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Inbox />
        </EmptyMedia>
        <EmptyTitle>No results found</EmptyTitle>
        <EmptyDescription>Try adjusting your filters or search terms.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button size="sm">Clear filters</Button>
      </EmptyContent>
    </Empty>
  );
}
`,
    snippet: (
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Inbox className="size-6" />
          </EmptyMedia>
          <EmptyTitle>No results found</EmptyTitle>
          <EmptyDescription>Try adjusting your filters or search terms.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button size="sm">Clear filters</Button>
        </EmptyContent>
      </Empty>
    ),
  },
  {
    level: 'advanced',
    title: 'Workspace Onboarding Empty Card with Dual CTAs',
    desc: 'Frame an empty repository or project view with both primary creation and documentation actions.',
    code: `<Empty className="rounded-2xl border border-dashed border-border bg-card p-8">\n  <EmptyHeader>\n    <EmptyMedia variant="icon"><Inbox /></EmptyMedia>\n    <EmptyTitle>No pipelines configured</EmptyTitle>\n    <EmptyDescription>Connect a GitHub repository to start automated builds.</EmptyDescription>\n  </EmptyHeader>\n  <EmptyContent className="flex flex-wrap justify-center gap-2">\n    <Button variant="primary" size="sm">Connect repo</Button>\n    <Button variant="outline" size="sm">Read guide</Button>\n  </EmptyContent>\n</Empty>`,
    snippet: (
      <Empty className="w-full max-w-md rounded-2xl border border-dashed border-border bg-card p-6">
        <EmptyHeader>
          <EmptyMedia variant="icon"><Inbox className="size-6" /></EmptyMedia>
          <EmptyTitle>No pipelines configured</EmptyTitle>
          <EmptyDescription>Connect a GitHub repository to start automated builds and preview deploys.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent className="flex flex-wrap justify-center gap-2">
          <Button variant="primary" size="sm">Connect repo</Button>
          <Button variant="outline" size="sm">Read guide</Button>
        </EmptyContent>
      </Empty>
    ),
  },
];
