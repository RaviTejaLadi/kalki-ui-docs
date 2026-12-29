import type { BlockEntry } from '@/components/Blocks/blockTypes';
import ContainedConsoleShell from '@/components/Blocks/NavigationHierarchy/ContainedConsoleShell';
import ContainedConsoleShellCode from '@/components/Blocks/NavigationHierarchy/ContainedConsoleShell.tsx?raw';
import IdeWorkspaceShell from '@/components/Blocks/NavigationHierarchy/IdeWorkspaceShell';
import IdeWorkspaceShellCode from '@/components/Blocks/NavigationHierarchy/IdeWorkspaceShell.tsx?raw';
import CollapsibleNavRail from '@/components/Blocks/NavigationHierarchy/CollapsibleNavRail';
import CollapsibleNavRailCode from '@/components/Blocks/NavigationHierarchy/CollapsibleNavRail.tsx?raw';
import MobileDrawerHeaderBar from '@/components/Blocks/NavigationHierarchy/MobileDrawerHeaderBar';
import MobileDrawerHeaderBarCode from '@/components/Blocks/NavigationHierarchy/MobileDrawerHeaderBar.tsx?raw';
import PaginatedAuditFooter from '@/components/Blocks/NavigationHierarchy/PaginatedAuditFooter';
import PaginatedAuditFooterCode from '@/components/Blocks/NavigationHierarchy/PaginatedAuditFooter.tsx?raw';
import DocsArticleTocLayout from '@/components/Blocks/NavigationHierarchy/DocsArticleTocLayout';
import DocsArticleTocLayoutCode from '@/components/Blocks/NavigationHierarchy/DocsArticleTocLayout.tsx?raw';
import AssetBrowserTreePanel from '@/components/Blocks/NavigationHierarchy/AssetBrowserTreePanel';
import AssetBrowserTreePanelCode from '@/components/Blocks/NavigationHierarchy/AssetBrowserTreePanel.tsx?raw';
import ReleaseNotesTabStrip from '@/components/Blocks/NavigationHierarchy/ReleaseNotesTabStrip';
import ReleaseNotesTabStripCode from '@/components/Blocks/NavigationHierarchy/ReleaseNotesTabStrip.tsx?raw';
import OnboardingPipelineStepper from '@/components/Blocks/NavigationHierarchy/OnboardingPipelineStepper';
import OnboardingPipelineStepperCode from '@/components/Blocks/NavigationHierarchy/OnboardingPipelineStepper.tsx?raw';
import WorkspaceBreadcrumbBar from '@/components/Blocks/NavigationHierarchy/WorkspaceBreadcrumbBar';
import WorkspaceBreadcrumbBarCode from '@/components/Blocks/NavigationHierarchy/WorkspaceBreadcrumbBar.tsx?raw';

export const navigationHierarchyBlocks: BlockEntry[] = [
  {
    id: 'nav-console-shell',
    number: 171,
    title: "Contained AppShell Console",
    description: "Static-positioned AppShell embedding crisp hairline header, NavLink rail, and workspace.",
    variant: "App",
    tags: ["app-shell","nav-link","workspace"],
    width: 'full',
    component: ContainedConsoleShell,
    code: ContainedConsoleShellCode,
  },
  {
    id: 'nav-ide-shell',
    number: 172,
    title: "Alt-Layout IDE AppShell",
    description: "Full-height sidebar AppShell paired with file Tree explorer and footer status bar.",
    variant: "App",
    tags: ["app-shell","tree","ide"],
    width: 'full',
    component: IdeWorkspaceShell,
    code: IdeWorkspaceShellCode,
  },
  {
    id: 'nav-collapsible-rail',
    number: 173,
    title: "Nested Sidebar NavLink Tree",
    description: "Interactive Burger-toggled sidebar card featuring collapsible multi-level NavLinks.",
    variant: "Interactive",
    tags: ["nav-link","burger","sidebar"],
    width: 'full',
    component: CollapsibleNavRail,
    code: CollapsibleNavRailCode,
  },
  {
    id: 'nav-mobile-header',
    number: 174,
    title: "Responsive Mobile App Bar",
    description: "Compact topbar uniting brand title, ActionIcon search, and animated Burger toggle.",
    variant: "Minimal",
    tags: ["burger","group","action-icon"],
    width: 'full',
    component: MobileDrawerHeaderBar,
    code: MobileDrawerHeaderBarCode,
  },
  {
    id: 'nav-paginated-footer',
    number: 175,
    title: "Table Pagination Footer Bar",
    description: "Controlled Pagination paired with page-size SegmentedControl and result badge.",
    variant: "Utility",
    tags: ["pagination","segmented-control","table"],
    width: 'full',
    component: PaginatedAuditFooter,
    code: PaginatedAuditFooterCode,
  },
  {
    id: 'nav-toc-article',
    number: 176,
    title: "Documentation Outline Split",
    description: "Article summary paired with interactive TableOfContents navigation rail.",
    variant: "Docs",
    tags: ["table-of-contents","blockquote","docs"],
    width: 'full',
    component: DocsArticleTocLayout,
    code: DocsArticleTocLayoutCode,
  },
  {
    id: 'nav-asset-tree',
    number: 177,
    title: "Split File Tree & Inspector",
    description: "Browse hierarchical folders with Tree while inspecting details side by side.",
    variant: "App",
    tags: ["tree","file-preview","explorer"],
    width: 'full',
    component: AssetBrowserTreePanel,
    code: AssetBrowserTreePanelCode,
  },
  {
    id: 'nav-release-tabs',
    number: 178,
    title: "Tabbed Changelog & LinkBar",
    description: "Pair LinkBar section switcher with compact release notes panels.",
    variant: "Navigation",
    tags: ["link-bar","badge","changelog"],
    width: 'full',
    component: ReleaseNotesTabStrip,
    code: ReleaseNotesTabStripCode,
  },
  {
    id: 'nav-onboarding-stepper',
    number: 179,
    title: "CI/CD Pipeline Stepper Guide",
    description: "Combine Stepper steps with live progress bar and step advancement controls.",
    variant: "Interactive",
    tags: ["stepper","progress","onboarding"],
    width: 'full',
    component: OnboardingPipelineStepper,
    code: OnboardingPipelineStepperCode,
  },
  {
    id: 'nav-breadcrumb-bar',
    number: 180,
    title: "Project Breadcrumb Action Header",
    description: "Crisp workspace header uniting Breadcrumb hierarchy with CopyButton path sharing.",
    variant: "Minimal",
    tags: ["breadcrumb","copy-button","header"],
    width: 'full',
    component: WorkspaceBreadcrumbBar,
    code: WorkspaceBreadcrumbBarCode,
  },
];
