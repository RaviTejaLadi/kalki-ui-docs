import type { BlockEntry } from '@/components/Blocks/blockTypes';
import ShareSettingsPopover from '@/components/Blocks/OverlaysWorkspace/ShareSettingsPopover';
import ShareSettingsPopoverCode from '@/components/Blocks/OverlaysWorkspace/ShareSettingsPopover.tsx?raw';
import IconHintCluster from '@/components/Blocks/OverlaysWorkspace/IconHintCluster';
import IconHintClusterCode from '@/components/Blocks/OverlaysWorkspace/IconHintCluster.tsx?raw';
import ContributorHoverDirectory from '@/components/Blocks/OverlaysWorkspace/ContributorHoverDirectory';
import ContributorHoverDirectoryCode from '@/components/Blocks/OverlaysWorkspace/ContributorHoverDirectory.tsx?raw';
import ContextActionsMenuCard from '@/components/Blocks/OverlaysWorkspace/ContextActionsMenuCard';
import ContextActionsMenuCardCode from '@/components/Blocks/OverlaysWorkspace/ContextActionsMenuCard.tsx?raw';
import DesktopStudioMenubar from '@/components/Blocks/OverlaysWorkspace/DesktopStudioMenubar';
import DesktopStudioMenubarCode from '@/components/Blocks/OverlaysWorkspace/DesktopStudioMenubar.tsx?raw';
import SlidingTabIndicatorBar from '@/components/Blocks/OverlaysWorkspace/SlidingTabIndicatorBar';
import SlidingTabIndicatorBarCode from '@/components/Blocks/OverlaysWorkspace/SlidingTabIndicatorBar.tsx?raw';
import BulkSelectionBarDemo from '@/components/Blocks/OverlaysWorkspace/BulkSelectionBarDemo';
import BulkSelectionBarDemoCode from '@/components/Blocks/OverlaysWorkspace/BulkSelectionBarDemo.tsx?raw';
import CornerUpdateDialogDemo from '@/components/Blocks/OverlaysWorkspace/CornerUpdateDialogDemo';
import CornerUpdateDialogDemoCode from '@/components/Blocks/OverlaysWorkspace/CornerUpdateDialogDemo.tsx?raw';
import DraggableInspectorCanvas from '@/components/Blocks/OverlaysWorkspace/DraggableInspectorCanvas';
import DraggableInspectorCanvasCode from '@/components/Blocks/OverlaysWorkspace/DraggableInspectorCanvas.tsx?raw';
import AsyncTableScrimCard from '@/components/Blocks/OverlaysWorkspace/AsyncTableScrimCard';
import AsyncTableScrimCardCode from '@/components/Blocks/OverlaysWorkspace/AsyncTableScrimCard.tsx?raw';

export const overlaysWorkspaceBlocks: BlockEntry[] = [
  {
    id: 'ovl-share-popover',
    number: 151,
    title: "Share Link Popover Card",
    description: "Arrow-free Popover revealing link sharing controls, access toggle, and CopyButton.",
    variant: "Interactive",
    tags: ["popover","copy-button","switch"],
    width: 'full',
    component: ShareSettingsPopover,
    code: ShareSettingsPopoverCode,
  },
  {
    id: 'ovl-tooltip-cluster',
    number: 152,
    title: "Multi-Position Tooltip Bar",
    description: "Icon group demonstrating crisp top, bottom, left, and right Tooltip alignments.",
    variant: "Interactive",
    tags: ["tooltip","action-icon","group"],
    width: 'full',
    component: IconHintCluster,
    code: IconHintClusterCode,
  },
  {
    id: 'ovl-hover-directory',
    number: 153,
    title: "Contributor HoverCard Row",
    description: "Hover inline author handles to preview rich Persona cards without leaving context.",
    variant: "Interactive",
    tags: ["hover-card","persona","badge"],
    width: 'full',
    component: ContributorHoverDirectory,
    code: ContributorHoverDirectoryCode,
  },
  {
    id: 'ovl-context-menu',
    number: 154,
    title: "Document Row Context Menu",
    description: "Card header with nested Menu.Sub export choices and shortcut hints.",
    variant: "Interactive",
    tags: ["menu","submenu","action-icon"],
    width: 'full',
    component: ContextActionsMenuCard,
    code: ContextActionsMenuCardCode,
  },
  {
    id: 'ovl-studio-menubar',
    number: 155,
    title: "Desktop App Menubar Chrome",
    description: "Native macOS-inspired top menubar hosting File, Edit, and View menus.",
    variant: "App",
    tags: ["menubar","desktop","shortcuts"],
    width: 'full',
    component: DesktopStudioMenubar,
    code: DesktopStudioMenubarCode,
  },
  {
    id: 'ovl-floating-indicator',
    number: 156,
    title: "Sliding FloatingIndicator Tabs",
    description: "Smooth animated tab highlight rail measuring DOM target rects automatically.",
    variant: "Interactive",
    tags: ["floating-indicator","tabs","animation"],
    width: 'full',
    component: SlidingTabIndicatorBar,
    code: SlidingTabIndicatorBarCode,
  },
  {
    id: 'ovl-bulk-action-bar',
    number: 157,
    title: "Bulk Row Selection ActionBar",
    description: "Interactive checkbox list docking a floating bottom ActionBar when rows are selected.",
    variant: "Interactive",
    tags: ["action-bar","checkbox","bulk"],
    width: 'full',
    component: BulkSelectionBarDemo,
    code: BulkSelectionBarDemoCode,
  },
  {
    id: 'ovl-corner-dialog',
    number: 158,
    title: "Non-Blocking Update Dialog",
    description: "Toggle a floating corner Dialog showing background download progress.",
    variant: "Interactive",
    tags: ["dialog","progress","notification"],
    width: 'full',
    component: CornerUpdateDialogDemo,
    code: CornerUpdateDialogDemoCode,
  },
  {
    id: 'ovl-floating-window',
    number: 159,
    title: "Scoped Draggable Inspector Window",
    description: "macOS traffic-light FloatingWindow bounded cleanly inside a studio canvas.",
    variant: "Interactive",
    tags: ["floating-window","inspector","draggable"],
    width: 'full',
    component: DraggableInspectorCanvas,
    code: DraggableInspectorCanvasCode,
  },
  {
    id: 'ovl-loading-scrim',
    number: 160,
    title: "Revalidating Table LoadingOverlay",
    description: "Lock table interaction softly with frosted LoadingOverlay during refreshes.",
    variant: "Interactive",
    tags: ["loading-overlay","table","async"],
    width: 'full',
    component: AsyncTableScrimCard,
    code: AsyncTableScrimCardCode,
  },
];
