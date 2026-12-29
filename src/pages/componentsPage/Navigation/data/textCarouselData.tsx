import { TextCarousel, Paragraph } from 'kalki-ui';
import { docsData } from '@/types/docsData';

export const columns = ['Name', 'Type', 'Default', 'Description'];
export const rows = [
  ['children', 'ReactNode', '-', 'Slides (typically text nodes) to cycle through.'],
  ['interval', 'number', '0', 'Autoplay interval in milliseconds. Set to 0 to disable autoplay.'],
  ['size', "'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl'", 'xs', 'Size of the navigation buttons.'],
  ['className', 'string', '-', 'Additional CSS classes for the carousel container.'],
];

export const docs: docsData[] = [
  {
    title: 'Basic Text Carousel',
    desc: 'Cycle through text slides with previous and next controls.',
    code: `
import { TextCarousel, Paragraph } from "kalki-ui";

export default function BasicTextCarousel() {
  return (
    <TextCarousel>
      <Paragraph>First announcement</Paragraph>
      <Paragraph>Second announcement</Paragraph>
      <Paragraph>Third announcement</Paragraph>
    </TextCarousel>
  );
}
`,
    snippet: (
      <TextCarousel>
        <Paragraph>First announcement</Paragraph>
        <Paragraph>Second announcement</Paragraph>
        <Paragraph>Third announcement</Paragraph>
      </TextCarousel>
    ),
  },
  {
    title: 'Autoplay Text Carousel',
    desc: 'Automatically advance slides on an interval.',
    code: `
import { TextCarousel, Paragraph } from "kalki-ui";

export default function AutoplayTextCarousel() {
  return (
    <TextCarousel interval={3000}>
      <Paragraph>Shipping updates every Monday</Paragraph>
      <Paragraph>New components added weekly</Paragraph>
      <Paragraph>Check the changelog for details</Paragraph>
    </TextCarousel>
  );
}
`,
    snippet: (
      <TextCarousel interval={3000}>
        <Paragraph>Shipping updates every Monday</Paragraph>
        <Paragraph>New components added weekly</Paragraph>
        <Paragraph>Check the changelog for details</Paragraph>
      </TextCarousel>
    ),
  },
  {
    level: 'advanced',
    title: 'Release Status Announcement Strip',
    desc: 'Rotate clickable changelog highlights inside a compact topbar promo strip that pauses on hover and focus.',
    code: `<TextCarousel interval={4500} size="xs" className="max-w-xl">\n  <Paragraph>v3.3.0: 200 production-ready UI blocks now available</Paragraph>\n  <Paragraph>Ecosystem: 6 companion sub-packages linked in docs</Paragraph>\n  <Paragraph>A11y: Hover-only scrollbars & 8-position overlays</Paragraph>\n</TextCarousel>`,
    snippet: (
      <div className="w-full max-w-xl">
        <TextCarousel interval={4500} size="xs">
          <Paragraph className="text-xs font-medium">v3.3.0: 200 production-ready UI blocks now available</Paragraph>
          <Paragraph className="text-xs font-medium">Ecosystem: 6 companion sub-packages linked in docs</Paragraph>
          <Paragraph className="text-xs font-medium">A11y: Hover-only scrollbars &amp; 8-position overlays</Paragraph>
        </TextCarousel>
      </div>
    ),
  },
];
