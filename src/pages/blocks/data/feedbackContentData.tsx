import type { BlockEntry } from '@/components/Blocks/blockTypes';
import AsyncBuildLoaderCard from '@/components/Blocks/FeedbackContent/AsyncBuildLoaderCard';
import AsyncBuildLoaderCardCode from '@/components/Blocks/FeedbackContent/AsyncBuildLoaderCard.tsx?raw';
import LiveAlertNotificationStack from '@/components/Blocks/FeedbackContent/LiveAlertNotificationStack';
import LiveAlertNotificationStackCode from '@/components/Blocks/FeedbackContent/LiveAlertNotificationStack.tsx?raw';
import CollapsibleReleaseSpoiler from '@/components/Blocks/FeedbackContent/CollapsibleReleaseSpoiler';
import CollapsibleReleaseSpoilerCode from '@/components/Blocks/FeedbackContent/CollapsibleReleaseSpoiler.tsx?raw';
import CompactTagOverflowRow from '@/components/Blocks/FeedbackContent/CompactTagOverflowRow';
import CompactTagOverflowRowCode from '@/components/Blocks/FeedbackContent/CompactTagOverflowRow.tsx?raw';
import CustomerStoryBlockquote from '@/components/Blocks/FeedbackContent/CustomerStoryBlockquote';
import CustomerStoryBlockquoteCode from '@/components/Blocks/FeedbackContent/CustomerStoryBlockquote.tsx?raw';
import ChangelogDiffMarksCard from '@/components/Blocks/FeedbackContent/ChangelogDiffMarksCard';
import ChangelogDiffMarksCardCode from '@/components/Blocks/FeedbackContent/ChangelogDiffMarksCard.tsx?raw';
import AccordionConfigCollapse from '@/components/Blocks/FeedbackContent/AccordionConfigCollapse';
import AccordionConfigCollapseCode from '@/components/Blocks/FeedbackContent/AccordionConfigCollapse.tsx?raw';
import TechStackMarqueeRibbon from '@/components/Blocks/FeedbackContent/TechStackMarqueeRibbon';
import TechStackMarqueeRibbonCode from '@/components/Blocks/FeedbackContent/TechStackMarqueeRibbon.tsx?raw';
import RichEditorToolbarFrame from '@/components/Blocks/FeedbackContent/RichEditorToolbarFrame';
import RichEditorToolbarFrameCode from '@/components/Blocks/FeedbackContent/RichEditorToolbarFrame.tsx?raw';
import ReleaseTickerCarouselBar from '@/components/Blocks/FeedbackContent/ReleaseTickerCarouselBar';
import ReleaseTickerCarouselBarCode from '@/components/Blocks/FeedbackContent/ReleaseTickerCarouselBar.tsx?raw';

export const feedbackContentBlocks: BlockEntry[] = [
  {
    id: 'fb-async-loader',
    number: 191,
    title: "Async Build Progress Loader",
    description: "Centered bars Loader combined with indeterminate Progress and status pill.",
    variant: "Feedback",
    tags: ["loader","progress","build"],
    width: 'full',
    component: AsyncBuildLoaderCard,
    code: AsyncBuildLoaderCardCode,
  },
  {
    id: 'fb-notification-stack',
    number: 192,
    title: "Notification Stack Inbox",
    description: "Stacked dismissible Notification cards across info, success, and danger tones.",
    variant: "Feedback",
    tags: ["notification","alerts","stack"],
    width: 'full',
    component: LiveAlertNotificationStack,
    code: LiveAlertNotificationStackCode,
  },
  {
    id: 'fb-release-spoiler',
    number: 193,
    title: "Masked Release Notes Spoiler",
    description: "Transparent CSS-masked Spoiler clamping verbose changelog copy cleanly.",
    variant: "Content",
    tags: ["spoiler","mask","notes"],
    width: 'full',
    component: CollapsibleReleaseSpoiler,
    code: CollapsibleReleaseSpoilerCode,
  },
  {
    id: 'fb-tag-overflow',
    number: 194,
    title: "Auto-Collapsing Tag Overflow Row",
    description: "Responsive OverflowList collapsing extra badges cleanly into an interactive +N popover.",
    variant: "Interactive",
    tags: ["overflow-list","tags","popover"],
    width: 'full',
    component: CompactTagOverflowRow,
    code: CompactTagOverflowRowCode,
  },
  {
    id: 'fb-customer-quote',
    number: 195,
    title: "Executive Story Quote Card",
    description: "Editorial Blockquote paired with Persona attribution and outcome Stat tile.",
    variant: "Editorial",
    tags: ["blockquote","persona","stat"],
    width: 'full',
    component: CustomerStoryBlockquote,
    code: CustomerStoryBlockquoteCode,
  },
  {
    id: 'fb-diff-marks',
    number: 196,
    title: "Highlighted Diff Notes Card",
    description: "Scannable changelog using semantic Mark pills for Added, Changed, and Fixed entries.",
    variant: "Content",
    tags: ["mark","changelog","badges"],
    width: 'full',
    component: ChangelogDiffMarksCard,
    code: ChangelogDiffMarksCardCode,
  },
  {
    id: 'fb-collapse-config',
    number: 197,
    title: "Toggleable Advanced Settings",
    description: "Smooth CSS grid-rows Collapse revealing optional webhook settings on demand.",
    variant: "Interactive",
    tags: ["collapse","switch","settings"],
    width: 'full',
    component: AccordionConfigCollapse,
    code: AccordionConfigCollapseCode,
  },
  {
    id: 'fb-stack-marquee',
    number: 198,
    title: "Dual-Row Ecosystem Marquee",
    description: "Opposite-direction Marquee ribbon displaying stack badges with pause-on-hover.",
    variant: "Motion",
    tags: ["marquee","badges","showcase"],
    width: 'full',
    component: TechStackMarqueeRibbon,
    code: TechStackMarqueeRibbonCode,
  },
  {
    id: 'fb-editor-toolbar',
    number: 199,
    title: "Grouped Canvas Editor Toolbar",
    description: "Rich text Toolbar pairing ActionIcon groups, Tooltip hints, and hairline separators.",
    variant: "Toolbar",
    tags: ["toolbar","action-icon","tooltip"],
    width: 'full',
    component: RichEditorToolbarFrame,
    code: RichEditorToolbarFrameCode,
  },
  {
    id: 'fb-ticker-carousel',
    number: 200,
    title: "Announcement TextCarousel Strip",
    description: "Compact rotating TextCarousel bar featuring live slide counter and CLI copy trigger.",
    variant: "Interactive",
    tags: ["text-carousel","copy-button","announcements"],
    width: 'full',
    component: ReleaseTickerCarouselBar,
    code: ReleaseTickerCarouselBarCode,
  },
];
