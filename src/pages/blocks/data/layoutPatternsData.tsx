import type { BlockEntry } from '@/components/Blocks/blockTypes';
import TwelveColDashboardGrid from '@/components/Blocks/LayoutPatterns/TwelveColDashboardGrid';
import TwelveColDashboardGridCode from '@/components/Blocks/LayoutPatterns/TwelveColDashboardGrid.tsx?raw';
import ResponsiveReflowFormGrid from '@/components/Blocks/LayoutPatterns/ResponsiveReflowFormGrid';
import ResponsiveReflowFormGridCode from '@/components/Blocks/LayoutPatterns/ResponsiveReflowFormGrid.tsx?raw';
import BalancedCatalogGrid from '@/components/Blocks/LayoutPatterns/BalancedCatalogGrid';
import BalancedCatalogGridCode from '@/components/Blocks/LayoutPatterns/BalancedCatalogGrid.tsx?raw';
import JustifiedCardHeaderGroup from '@/components/Blocks/LayoutPatterns/JustifiedCardHeaderGroup';
import JustifiedCardHeaderGroupCode from '@/components/Blocks/LayoutPatterns/JustifiedCardHeaderGroup.tsx?raw';
import EmptyDropzoneCentered from '@/components/Blocks/LayoutPatterns/EmptyDropzoneCentered';
import EmptyDropzoneCenteredCode from '@/components/Blocks/LayoutPatterns/EmptyDropzoneCentered.tsx?raw';
import CinemaBannerRatioSplit from '@/components/Blocks/LayoutPatterns/CinemaBannerRatioSplit';
import CinemaBannerRatioSplitCode from '@/components/Blocks/LayoutPatterns/CinemaBannerRatioSplit.tsx?raw';
import VerticalSettingsStack from '@/components/Blocks/LayoutPatterns/VerticalSettingsStack';
import VerticalSettingsStackCode from '@/components/Blocks/LayoutPatterns/VerticalSettingsStack.tsx?raw';
import FramedSectionBoxCard from '@/components/Blocks/LayoutPatterns/FramedSectionBoxCard';
import FramedSectionBoxCardCode from '@/components/Blocks/LayoutPatterns/FramedSectionBoxCard.tsx?raw';
import SplitCodeInspectorPane from '@/components/Blocks/LayoutPatterns/SplitCodeInspectorPane';
import SplitCodeInspectorPaneCode from '@/components/Blocks/LayoutPatterns/SplitCodeInspectorPane.tsx?raw';
import ScrollableLogViewer from '@/components/Blocks/LayoutPatterns/ScrollableLogViewer';
import ScrollableLogViewerCode from '@/components/Blocks/LayoutPatterns/ScrollableLogViewer.tsx?raw';

export const layoutPatternsBlocks: BlockEntry[] = [
  {
    id: 'lay-12col-dashboard',
    number: 181,
    title: "12-Column Asymmetric Dashboard",
    description: "8/4 primary-secondary dashboard split built with Grid and Grid.Col.",
    variant: "Grid",
    tags: ["grid","stat","dashboard"],
    width: 'full',
    component: TwelveColDashboardGrid,
    code: TwelveColDashboardGridCode,
  },
  {
    id: 'lay-reflow-form',
    number: 182,
    title: "Address Form Responsive Grid",
    description: "Multi-row checkout address grid adapting cleanly from 1 column to 12-column splits.",
    variant: "Form",
    tags: ["grid","input","responsive"],
    width: 'full',
    component: ResponsiveReflowFormGrid,
    code: ResponsiveReflowFormGridCode,
  },
  {
    id: 'lay-catalog-grid',
    number: 183,
    title: "Equal-Width AspectRatio Gallery",
    description: "SimpleGrid ensuring uniform card spacing and zero-CLS 16:10 image thumbnails.",
    variant: "Grid",
    tags: ["simple-grid","aspect-ratio","gallery"],
    width: 'full',
    component: BalancedCatalogGrid,
    code: BalancedCatalogGridCode,
  },
  {
    id: 'lay-justified-header',
    number: 184,
    title: "Justified Toolbar Group Row",
    description: "Horizontal Group aligning section metadata opposite compact icon actions.",
    variant: "Minimal",
    tags: ["group","action-icon","header"],
    width: 'full',
    component: JustifiedCardHeaderGroup,
    code: JustifiedCardHeaderGroupCode,
  },
  {
    id: 'lay-centered-empty',
    number: 185,
    title: "Centered Empty Action Surface",
    description: "Symmetrical empty card built with Center, ThemeIcon, and clear primary CTA.",
    variant: "Minimal",
    tags: ["center","theme-icon","empty"],
    width: 'full',
    component: EmptyDropzoneCentered,
    code: EmptyDropzoneCenteredCode,
  },
  {
    id: 'lay-cinema-split',
    number: 186,
    title: "Ultrawide & Poster Ratio Split",
    description: "Asymmetric layout combining a 21:9 cinema banner alongside a 3:4 portrait card.",
    variant: "Media",
    tags: ["aspect-ratio","background-image","split"],
    width: 'full',
    component: CinemaBannerRatioSplit,
    code: CinemaBannerRatioSplitCode,
  },
  {
    id: 'lay-settings-stack',
    number: 187,
    title: "macOS Grouped Settings Stack",
    description: "Vertical Stack coordinating preference Switch rows separated by crisp Dividers.",
    variant: "Settings",
    tags: ["stack","switch","divider"],
    width: 'full',
    component: VerticalSettingsStack,
    code: VerticalSettingsStackCode,
  },
  {
    id: 'lay-framed-box',
    number: 188,
    title: "Framed Surface Box Container",
    description: "Minimal elevated Box container framing grouped metadata and status chips.",
    variant: "Minimal",
    tags: ["box","group","badge"],
    width: 'full',
    component: FramedSectionBoxCard,
    code: FramedSectionBoxCardCode,
  },
  {
    id: 'lay-split-inspector',
    number: 189,
    title: "Resizable Splitter Code Pane",
    description: "Interactive drag-resizable Splitter contrasting live preview and copyable source.",
    variant: "Interactive",
    tags: ["splitter","copy-button","ide"],
    width: 'full',
    component: SplitCodeInspectorPane,
    code: SplitCodeInspectorPaneCode,
  },
  {
    id: 'lay-log-scroll',
    number: 190,
    title: "Hover-Scroll Log Stream Box",
    description: "ContentScrollable container revealing its thin scrollbar exclusively on hover.",
    variant: "Utility",
    tags: ["content-scrollable","logs","hover"],
    width: 'full',
    component: ScrollableLogViewer,
    code: ScrollableLogViewerCode,
  },
];
