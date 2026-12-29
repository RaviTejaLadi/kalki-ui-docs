import { FullScreenToggle, Heading } from 'kalki-ui';
import { docsData } from '@/types/docsData';

export const docs: docsData[] = [
  {
    title: 'Basic Website FullScreenToggle',
    desc: 'A simple implementation of the FullScreenToggle in the website header',
    code: `
import { FullScreenToggle, Heading } from "kalki-ui";

export default function Example() {
  return (
    <header className=" w-full max-w-[900px] flex justify-between items-center px-4 py-2 border dark:border-gray-200/10 rounded-lg">
      <Heading as="h5">My Website</Heading>
      <FullScreenToggle className="text-sm">Toggle Fullscreen</FullScreenToggle>
    </header>
  );
}
`,
    snippet: (
      <header className=" w-full max-w-[900px] flex justify-between items-center px-4 py-2 border dark:border-gray-200/10 rounded-lg">
        <Heading as="h5">My Website</Heading>
        <FullScreenToggle className="text-sm">Toggle Fullscreen</FullScreenToggle>
      </header>
    ),
  },
  {
    level: 'medium',
    title: 'Presentation Deck Control Bar',
    desc: 'Pair primary styling inside dark media or slide deck control strips.',
    code: `<div className="flex items-center justify-between rounded-xl border bg-card px-4 py-2.5">\n  <span className="text-xs font-semibold">Q4 Keynote · Slide 4 / 12</span>\n  <FullScreenToggle variant="primary" size="sm">Present</FullScreenToggle>\n</div>`,
    snippet: (
      <div className="flex w-full max-w-md items-center justify-between rounded-xl border border-border bg-card px-4 py-2.5">
        <span className="text-xs font-semibold text-foreground">Q4 Keynote · Slide 4 / 12</span>
        <FullScreenToggle variant="primary" size="sm">Present</FullScreenToggle>
      </div>
    ),
  },
  {
    level: 'advanced',
    title: 'Analytics Dashboard Kiosk Mode Trigger',
    desc: 'Provide one-click wallboard fullscreen expansion directly in a monitoring console header.',
    code: `<header className="flex items-center justify-between rounded-xl border bg-card px-4 py-3">\n  <div>\n    <p className="text-xs font-semibold">Production Telemetry</p>\n    <p className="text-[11px] text-muted-foreground">Auto-refreshing every 15s</p>\n  </div>\n  <FullScreenToggle variant="outline" size="sm">Wallboard Mode</FullScreenToggle>\n</header>`,
    snippet: (
      <div className="flex w-full max-w-md items-center justify-between rounded-xl border border-border bg-card px-4 py-3">
        <div>
          <p className="text-xs font-semibold text-foreground">Production Telemetry</p>
          <p className="text-[11px] text-muted-foreground">Auto-refreshing every 15s</p>
        </div>
        <FullScreenToggle variant="outline" size="sm">Wallboard Mode</FullScreenToggle>
      </div>
    ),
  },
];

export const columns = ['Name', 'Type', 'Default', 'Description'];
export const rows = [
  ['size', "'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'", "'xs'", 'Defines the size of the toggle button.'],
  [
    'variant',
    "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'help' | 'light' | 'dark'",
    "'light'",
    'Specifies the visual style of the toggle button.',
  ],
  ['children', 'node', '-', 'Optional label text rendered beside the fullscreen icon.'],
  ['className', 'string', '-', 'Additional CSS classes for the toggle button.'],
];
