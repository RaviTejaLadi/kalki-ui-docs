import type { BlockEntry } from '@/components/Blocks/blockTypes';
import FloatingGlassNavbar from '@/components/Blocks/Navigation/FloatingGlassNavbar';
import FloatingGlassNavbarCode from '@/components/Blocks/Navigation/FloatingGlassNavbar.tsx?raw';
import MegaMenuHeader from '@/components/Blocks/Navigation/MegaMenuHeader';
import MegaMenuHeaderCode from '@/components/Blocks/Navigation/MegaMenuHeader.tsx?raw';
import CenteredBrandNav from '@/components/Blocks/Navigation/CenteredBrandNav';
import CenteredBrandNavCode from '@/components/Blocks/Navigation/CenteredBrandNav.tsx?raw';
import AnnouncementHeader from '@/components/Blocks/Navigation/AnnouncementHeader';
import AnnouncementHeaderCode from '@/components/Blocks/Navigation/AnnouncementHeader.tsx?raw';
import WorkspaceTopbar from '@/components/Blocks/Navigation/WorkspaceTopbar';
import WorkspaceTopbarCode from '@/components/Blocks/Navigation/WorkspaceTopbar.tsx?raw';
import CollapsibleSidebarShell from '@/components/Blocks/Navigation/CollapsibleSidebarShell';
import CollapsibleSidebarShellCode from '@/components/Blocks/Navigation/CollapsibleSidebarShell.tsx?raw';
import SitemapFooter from '@/components/Blocks/Navigation/SitemapFooter';
import SitemapFooterCode from '@/components/Blocks/Navigation/SitemapFooter.tsx?raw';
import NewsletterFooter from '@/components/Blocks/Navigation/NewsletterFooter';
import NewsletterFooterCode from '@/components/Blocks/Navigation/NewsletterFooter.tsx?raw';
import DarkEnterpriseFooter from '@/components/Blocks/Navigation/DarkEnterpriseFooter';
import DarkEnterpriseFooterCode from '@/components/Blocks/Navigation/DarkEnterpriseFooter.tsx?raw';
import CompactStatusFooter from '@/components/Blocks/Navigation/CompactStatusFooter';
import CompactStatusFooterCode from '@/components/Blocks/Navigation/CompactStatusFooter.tsx?raw';

export const navigationBlocks: BlockEntry[] = [
  {
    id: 'nav-floating-glass',
    number: 11,
    title: 'Floating Glass Navbar',
    description: 'Pill-shaped translucent navigation bar with active link indicator and mobile menu drawer.',
    variant: 'Glass',
    tags: ['navbar', 'glass', 'floating', 'pill', 'mobile'],
    width: 'full',
    component: FloatingGlassNavbar,
    code: FloatingGlassNavbarCode,
  },
  {
    id: 'nav-mega-menu',
    number: 12,
    title: 'Mega-Menu Header',
    description: 'Multi-column interactive dropdown panel for Products, Solutions, and Resource links.',
    variant: 'Interactive',
    tags: ['mega-menu', 'dropdown', 'header', 'multi-column', 'enterprise'],
    width: 'full',
    component: MegaMenuHeader,
    code: MegaMenuHeaderCode,
  },
  {
    id: 'nav-centered-brand',
    number: 13,
    title: 'Centered Logo Split Nav',
    description: 'Minimal editorial header with balanced left links, centered wordmark, and right actions.',
    variant: 'Minimal',
    tags: ['centered', 'logo', 'split', 'editorial', 'minimal'],
    width: 'full',
    component: CenteredBrandNav,
    code: CenteredBrandNavCode,
  },
  {
    id: 'nav-announcement-bar',
    number: 14,
    title: 'Dismissible Banner + Header',
    description: 'Two-tier top header stacking a dismissible promo strip above a compact utility navbar.',
    variant: 'Stacked',
    tags: ['banner', 'announcement', 'dismissible', 'utility', 'header'],
    width: 'full',
    component: AnnouncementHeader,
    code: AnnouncementHeaderCode,
  },
  {
    id: 'nav-workspace-topbar',
    number: 15,
    title: 'App Workspace Topbar',
    description: 'Application toolbar with project switcher breadcrumb, quick search trigger, and profile menu.',
    variant: 'App',
    tags: ['workspace', 'topbar', 'search', 'breadcrumb', 'avatar'],
    width: 'full',
    component: WorkspaceTopbar,
    code: WorkspaceTopbarCode,
  },
  {
    id: 'nav-collapsible-shell',
    number: 16,
    title: 'Collapsible Sidebar Shell',
    description: 'Interactive dashboard navigation shell that toggles between expanded and icon-only rail.',
    variant: 'Interactive',
    tags: ['sidebar', 'collapsible', 'shell', 'dashboard', 'rail'],
    width: 'full',
    component: CollapsibleSidebarShell,
    code: CollapsibleSidebarShellCode,
  },
  {
    id: 'footer-sitemap-four',
    number: 17,
    title: 'Four-Column Sitemap Footer',
    description: 'Clean structured footer with brand summary, four grouped link columns, and locale note.',
    variant: 'Grid',
    tags: ['footer', 'sitemap', 'columns', 'links', 'brand'],
    width: 'full',
    component: SitemapFooter,
    code: SitemapFooterCode,
  },
  {
    id: 'footer-newsletter-social',
    number: 18,
    title: 'Newsletter & Social Footer',
    description: 'Footer featuring an interactive subscribe box, quick navigation row, and social badges.',
    variant: 'Form',
    tags: ['footer', 'newsletter', 'social', 'subscribe', 'email'],
    width: 'full',
    component: NewsletterFooter,
    code: NewsletterFooterCode,
  },
  {
    id: 'footer-dark-enterprise',
    number: 19,
    title: 'Dark Enterprise Footer',
    description: 'High-contrast dark footer with pre-footer CTA banner, compliance seals, and sitemap.',
    variant: 'Dark',
    tags: ['footer', 'dark', 'enterprise', 'cta', 'compliance'],
    width: 'full',
    component: DarkEnterpriseFooter,
    code: DarkEnterpriseFooterCode,
  },
  {
    id: 'footer-compact-status',
    number: 20,
    title: 'Compact Legal & Status Footer',
    description: 'Single-row minimalist footer with live uptime indicator dot, theme-safe dividers, and legal links.',
    variant: 'Minimal',
    tags: ['footer', 'status', 'legal', 'uptime', 'compact'],
    width: 'full',
    component: CompactStatusFooter,
    code: CompactStatusFooterCode,
  },
];
