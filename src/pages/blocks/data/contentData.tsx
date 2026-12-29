import type { BlockEntry } from '@/components/Blocks/blockTypes';
import ContentFaqSearch from '@/components/Blocks/Content/ContentFaqSearch';
import contentFaqSearchCode from '@/components/Blocks/Content/ContentFaqSearch.tsx?raw';
import ContentFaqGrid from '@/components/Blocks/Content/ContentFaqGrid';
import contentFaqGridCode from '@/components/Blocks/Content/ContentFaqGrid.tsx?raw';
import ContentReleaseChangelog from '@/components/Blocks/Content/ContentReleaseChangelog';
import contentReleaseChangelogCode from '@/components/Blocks/Content/ContentReleaseChangelog.tsx?raw';
import ContentMilestoneRoadmap from '@/components/Blocks/Content/ContentMilestoneRoadmap';
import contentMilestoneRoadmapCode from '@/components/Blocks/Content/ContentMilestoneRoadmap.tsx?raw';
import ContentBlogEditorial from '@/components/Blocks/Content/ContentBlogEditorial';
import contentBlogEditorialCode from '@/components/Blocks/Content/ContentBlogEditorial.tsx?raw';
import ContentDocNavigation from '@/components/Blocks/Content/ContentDocNavigation';
import contentDocNavigationCode from '@/components/Blocks/Content/ContentDocNavigation.tsx?raw';
import ContentShortcutsSheet from '@/components/Blocks/Content/ContentShortcutsSheet';
import contentShortcutsSheetCode from '@/components/Blocks/Content/ContentShortcutsSheet.tsx?raw';
import ContentSetupStepper from '@/components/Blocks/Content/ContentSetupStepper';
import contentSetupStepperCode from '@/components/Blocks/Content/ContentSetupStepper.tsx?raw';
import ContentJobBoard from '@/components/Blocks/Content/ContentJobBoard';
import contentJobBoardCode from '@/components/Blocks/Content/ContentJobBoard.tsx?raw';
import ContentCookiePrefs from '@/components/Blocks/Content/ContentCookiePrefs';
import contentCookiePrefsCode from '@/components/Blocks/Content/ContentCookiePrefs.tsx?raw';

export const contentBlocks: BlockEntry[] = [
  {
    id: 'content-faq-search',
    number: 81,
    title: 'Searchable FAQ Accordion',
    description: 'Filterable help center using Kalki UI Accordion with category chips and live result count.',
    variant: 'Interactive',
    tags: ['faq', 'accordion', 'search', 'help', 'support'],
    width: 'contained',
    component: ContentFaqSearch,
    code: contentFaqSearchCode,
  },
  {
    id: 'content-faq-grid',
    number: 82,
    title: 'Two-Column Static FAQ Grid',
    description: 'Scannable open-format Q&A grid with subtle category icons and direct support card.',
    variant: 'Grid',
    tags: ['faq', 'grid', 'questions', 'static', 'help'],
    width: 'full',
    component: ContentFaqGrid,
    code: contentFaqGridCode,
  },
  {
    id: 'content-release-changelog',
    number: 83,
    title: 'Product Changelog Timeline',
    description: 'Chronological release notes pairing sticky version tags, dates, and added/fixed badges.',
    variant: 'Timeline',
    tags: ['changelog', 'releases', 'timeline', 'versions', 'notes'],
    width: 'contained',
    component: ContentReleaseChangelog,
    code: contentReleaseChangelogCode,
  },
  {
    id: 'content-milestone-roadmap',
    number: 84,
    title: 'Quarterly Product Roadmap',
    description: 'Horizontal quarter-by-quarter roadmap comparing Shipped, Active, and Planned initiatives.',
    variant: 'Roadmap',
    tags: ['roadmap', 'quarters', 'milestones', 'planning', 'timeline'],
    width: 'full',
    component: ContentMilestoneRoadmap,
    code: contentMilestoneRoadmapCode,
  },
  {
    id: 'content-blog-editorial',
    number: 85,
    title: 'Editorial Blog Grid',
    description: 'Featured lead story spanning full width above a balanced three-article digest row.',
    variant: 'Editorial',
    tags: ['blog', 'editorial', 'articles', 'featured', 'grid'],
    width: 'full',
    component: ContentBlogEditorial,
    code: contentBlogEditorialCode,
  },
  {
    id: 'content-doc-navigation',
    number: 86,
    title: 'Docs Callouts & Pagination',
    description: 'Documentation content block featuring Info/Tip/Warning alerts plus Previous/Next cards.',
    variant: 'Docs',
    tags: ['docs', 'callouts', 'alerts', 'pagination', 'article'],
    width: 'contained',
    component: ContentDocNavigation,
    code: contentDocNavigationCode,
  },
  {
    id: 'content-shortcuts-sheet',
    number: 87,
    title: 'Keyboard Shortcuts Sheet',
    description: 'Grouped command reference using crisp keyboard keycaps across Navigation, Editing, and View.',
    variant: 'Utility',
    tags: ['shortcuts', 'keyboard', 'kbd', 'cheatsheet', 'commands'],
    width: 'contained',
    component: ContentShortcutsSheet,
    code: contentShortcutsSheetCode,
  },
  {
    id: 'content-setup-stepper',
    number: 88,
    title: 'Quickstart Setup Guide',
    description: 'Guided installation walkthrough built with Kalki UI Stepper and copyable terminal blocks.',
    variant: 'Guide',
    tags: ['stepper', 'quickstart', 'guide', 'install', 'docs'],
    width: 'contained',
    component: ContentSetupStepper,
    code: contentSetupStepperCode,
  },
  {
    id: 'content-job-board',
    number: 89,
    title: 'Careers Job Openings Board',
    description: 'Filterable open-roles list grouped by Engineering, Design, and Product with remote badges.',
    variant: 'Interactive',
    tags: ['careers', 'jobs', 'hiring', 'filter', 'roles'],
    width: 'contained',
    component: ContentJobBoard,
    code: contentJobBoardCode,
  },
  {
    id: 'content-cookie-prefs',
    number: 90,
    title: 'Privacy & Cookie Preferences',
    description: 'Interactive consent control card with essential, analytics, and personalization toggles.',
    variant: 'Privacy',
    tags: ['cookies', 'privacy', 'consent', 'gdpr', 'toggles'],
    width: 'compact',
    component: ContentCookiePrefs,
    code: contentCookiePrefsCode,
  },
];
