import {
  AlertTriangle,
  BarChart3,
  BookOpen,
  CreditCard,
  LayoutGrid,
  LayoutTemplate,
  MessageSquareQuote,
  Navigation,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';

export interface BlockCategoryRoute {
  id: string;
  category: string;
  shortLabel: string;
  description: string;
  path: string;
  routeSegment: string;
  count: number;
  icon: LucideIcon;
  highlights: string[];
}

export const categorizedBlocksRoutesData: BlockCategoryRoute[] = [
  {
    id: 'hero-section',
    category: 'Hero Sections',
    shortLabel: 'Heroes',
    description: 'High-impact landing page heroes covering SaaS spotlights, split mockups, bento grids, CLI promos, and waitlists.',
    path: '/blocks/hero-section',
    routeSegment: 'hero-section',
    count: 10,
    icon: Sparkles,
    highlights: ['SaaS Spotlight', 'CLI Terminal', 'Bento Visual', 'Waitlist'],
  },
  {
    id: 'navigation',
    category: 'Navigation & Footers',
    shortLabel: 'Nav & Footer',
    description: 'Responsive navbars, mega-menus, workspace toolbars, collapsible sidebar shells, and multi-column footers.',
    path: '/blocks/navigation',
    routeSegment: 'navigation',
    count: 10,
    icon: Navigation,
    highlights: ['Glass Navbar', 'Mega Menu', 'Sidebar Shell', 'Sitemap Footer'],
  },
  {
    id: 'features',
    category: 'Features & Bento',
    shortLabel: 'Features',
    description: 'Product showcase sections including bento layouts, alternating walkthroughs, API code tabs, and security matrices.',
    path: '/blocks/features',
    routeSegment: 'features',
    count: 10,
    icon: LayoutGrid,
    highlights: ['Bento Grid', 'Zig-Zag', 'API Tabs', 'Trust Matrix'],
  },
  {
    id: 'cards',
    category: 'Cards & Profiles',
    shortLabel: 'Cards',
    description: 'Editorial cards, user profiles, product cards with swatches, polls, storage quotas, event tickets, and mini-players.',
    path: '/blocks/cards',
    routeSegment: 'cards',
    count: 10,
    icon: LayoutTemplate,
    highlights: ['Product Card', 'Interactive Poll', 'Event Ticket', 'Mini Player'],
  },
  {
    id: 'pricing',
    category: 'Pricing & Commerce',
    shortLabel: 'Pricing',
    description: 'Tiered SaaS pricing, comparison matrices, usage calculators, checkout summaries, invoices, and add-on selectors.',
    path: '/blocks/pricing',
    routeSegment: 'pricing',
    count: 10,
    icon: CreditCard,
    highlights: ['Billing Toggle', 'Matrix Table', 'Usage Calc', 'Invoice'],
  },
  {
    id: 'social-proof',
    category: 'Social Proof & CTAs',
    shortLabel: 'Proof & CTA',
    description: 'Testimonial walls, executive pull quotes, logo clouds, review breakdowns, case studies, and conversion banners.',
    path: '/blocks/social-proof',
    routeSegment: 'social-proof',
    count: 10,
    icon: MessageSquareQuote,
    highlights: ['Quote Wall', 'Logo Cloud', 'Review Card', 'Gradient CTA'],
  },
  {
    id: 'auth-forms',
    category: 'Auth, Forms & Onboarding',
    shortLabel: 'Auth & Forms',
    description: 'Sign-in screens, split sign-up, magic links, 6-digit OTP verification, contact forms, wizards, and team invites.',
    path: '/blocks/auth-forms',
    routeSegment: 'auth-forms',
    count: 10,
    icon: ShieldCheck,
    highlights: ['OTP 2FA', 'Split Auth', 'Wizard', 'Team Invite'],
  },
  {
    id: 'dashboards',
    category: 'Dashboards & Stats',
    shortLabel: 'Dashboards',
    description: 'KPI strips, revenue charts, filterable tables, uptime monitors, activity feeds, kanban boards, and inbox widgets.',
    path: '/blocks/dashboards',
    routeSegment: 'dashboards',
    count: 10,
    icon: BarChart3,
    highlights: ['KPI Strip', 'SVG Chart', 'Kanban Mini', 'Inbox'],
  },
  {
    id: 'content',
    category: 'Content, FAQ & Timelines',
    shortLabel: 'Content',
    description: 'Searchable FAQs, release changelogs, roadmaps, blog grids, doc callouts, shortcuts, steppers, and job boards.',
    path: '/blocks/content',
    routeSegment: 'content',
    count: 10,
    icon: BookOpen,
    highlights: ['FAQ Search', 'Changelog', 'Roadmap', 'Job Board'],
  },
  {
    id: 'error-pages',
    category: 'Error & Status Pages',
    shortLabel: 'Error Pages',
    description: 'Distinct recovery screens for HTTP 401–504 states with diagnostics, search, countdowns, status diagrams, and traces.',
    path: '/blocks/error-pages',
    routeSegment: 'error-pages',
    count: 10,
    icon: AlertTriangle,
    highlights: ['404 Search', '500 Trace', '429 Meter', '502 Diagram'],
  },
];

export const TOTAL_BLOCKS_COUNT = categorizedBlocksRoutesData.reduce((sum, item) => sum + item.count, 0);
