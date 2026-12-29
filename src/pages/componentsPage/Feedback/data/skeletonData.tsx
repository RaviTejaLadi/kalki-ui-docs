import { Skeleton } from 'kalki-ui';
import { docsData } from '@/types/docsData';

export const columns = ['Name', 'Type', 'Default', 'Description'];
export const rows = [
  ['className', 'string', '-', 'Additional CSS classes to control size, shape, and spacing of the skeleton.'],
];

export const docs: docsData[] = [
  {
    title: 'Basic Skeleton',
    desc: 'A pulsing placeholder used while content is loading.',
    code: `
import { Skeleton } from "kalki-ui";

export default function BasicSkeleton() {
  return <Skeleton className="w-40 h-4" />;
}
`,
    snippet: <Skeleton className="w-40 h-4" />,
  },
  {
    title: 'Skeleton Layout',
    desc: 'Compose multiple skeletons to mimic a content layout.',
    code: `
import { Skeleton } from "kalki-ui";

export default function SkeletonLayout() {
  return (
    <div className="space-y-2 w-full max-w-[240px]">
      <Skeleton className="w-full h-4" />
      <Skeleton className="w-3/4 h-4" />
      <Skeleton className="w-1/2 h-4" />
      <Skeleton className="w-20 h-20 rounded-full" />
    </div>
  );
}
`,
    snippet: (
      <div className="space-y-2 w-full max-w-[240px]">
        <Skeleton className="w-full h-4" />
        <Skeleton className="w-3/4 h-4" />
        <Skeleton className="w-1/2 h-4" />
        <Skeleton className="w-20 h-20 rounded-full" />
      </div>
    ),
  },
  {
    level: 'advanced',
    title: 'Analytics Card Loading Shell',
    desc: 'Mirror exact header, chart, and table row geometry to prevent cumulative layout shift during fetch.',
    code: `<div className="w-full max-w-sm space-y-4 rounded-2xl border border-border bg-card p-4">\n  <div className="flex items-center gap-3">\n    <Skeleton className="h-10 w-10 rounded-full" />\n    <div className="flex-1 space-y-2">\n      <Skeleton className="h-3.5 w-1/2" />\n      <Skeleton className="h-3 w-1/3" />\n    </div>\n  </div>\n  <Skeleton className="h-24 w-full rounded-xl" />\n  <div className="flex gap-2">\n    <Skeleton className="h-8 flex-1 rounded-lg" />\n    <Skeleton className="h-8 w-20 rounded-lg" />\n  </div>\n</div>`,
    snippet: (
      <div className="w-full max-w-sm space-y-4 rounded-2xl border border-border bg-card p-4">
        <div className="flex items-center gap-3">
          <Skeleton className="h-10 w-10 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-3.5 w-1/2" />
            <Skeleton className="h-3 w-1/3" />
          </div>
        </div>
        <Skeleton className="h-24 w-full rounded-xl" />
        <div className="flex gap-2">
          <Skeleton className="h-8 flex-1 rounded-lg" />
          <Skeleton className="h-8 w-20 rounded-lg" />
        </div>
      </div>
    ),
  },
];
