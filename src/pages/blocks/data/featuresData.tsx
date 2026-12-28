import type { BlockEntry } from '@/components/Blocks/blockTypes';
import FeatureIconGrid from '@/components/Blocks/Features/FeatureIconGrid';
import FeatureIconGridCode from '@/components/Blocks/Features/FeatureIconGrid.tsx?raw';
import FeatureAsymmetricBento from '@/components/Blocks/Features/FeatureAsymmetricBento';
import FeatureAsymmetricBentoCode from '@/components/Blocks/Features/FeatureAsymmetricBento.tsx?raw';
import FeatureZigZagTour from '@/components/Blocks/Features/FeatureZigZagTour';
import FeatureZigZagTourCode from '@/components/Blocks/Features/FeatureZigZagTour.tsx?raw';
import FeatureInteractiveTabs from '@/components/Blocks/Features/FeatureInteractiveTabs';
import FeatureInteractiveTabsCode from '@/components/Blocks/Features/FeatureInteractiveTabs.tsx?raw';
import FeatureSecurityMatrix from '@/components/Blocks/Features/FeatureSecurityMatrix';
import FeatureSecurityMatrixCode from '@/components/Blocks/Features/FeatureSecurityMatrix.tsx?raw';
import FeatureBeforeAfter from '@/components/Blocks/Features/FeatureBeforeAfter';
import FeatureBeforeAfterCode from '@/components/Blocks/Features/FeatureBeforeAfter.tsx?raw';
import FeatureNumberedPillars from '@/components/Blocks/Features/FeatureNumberedPillars';
import FeatureNumberedPillarsCode from '@/components/Blocks/Features/FeatureNumberedPillars.tsx?raw';
import FeatureDeveloperApi from '@/components/Blocks/Features/FeatureDeveloperApi';
import FeatureDeveloperApiCode from '@/components/Blocks/Features/FeatureDeveloperApi.tsx?raw';
import FeatureSpecStrip from '@/components/Blocks/Features/FeatureSpecStrip';
import FeatureSpecStripCode from '@/components/Blocks/Features/FeatureSpecStrip.tsx?raw';
import FeatureDarkSpotlight from '@/components/Blocks/Features/FeatureDarkSpotlight';
import FeatureDarkSpotlightCode from '@/components/Blocks/Features/FeatureDarkSpotlight.tsx?raw';

export const featuresBlocks: BlockEntry[] = [
  {
    id: 'feat-icon-grid',
    number: 21,
    title: 'Three-Column Feature Grid',
    description: 'Clean six-item capability grid with tinted icon squircles and balanced editorial copy.',
    variant: 'Grid',
    tags: ['features', 'grid', 'icons', 'capabilities', 'saas'],
    width: 'full',
    component: FeatureIconGrid,
    code: FeatureIconGridCode,
  },
  {
    id: 'feat-asymmetric-bento',
    number: 22,
    title: 'Asymmetric Bento Showcase',
    description: 'Five-tile responsive bento grid blending analytics visuals, shortcuts, and security badges.',
    variant: 'Bento',
    tags: ['bento', 'asymmetric', 'tiles', 'showcase', 'visual'],
    width: 'full',
    component: FeatureAsymmetricBento,
    code: FeatureAsymmetricBentoCode,
  },
  {
    id: 'feat-zigzag-walkthrough',
    number: 23,
    title: 'Alternating Zig-Zag Tour',
    description: 'Two-row narrative walkthrough alternating rich UI illustration cards and feature bullets.',
    variant: 'Editorial',
    tags: ['zigzag', 'walkthrough', 'alternating', 'story', 'product'],
    width: 'full',
    component: FeatureZigZagTour,
    code: FeatureZigZagTourCode,
  },
  {
    id: 'feat-interactive-tabs',
    number: 24,
    title: 'Interactive Feature Switcher',
    description: 'Selectable vertical feature tabs dynamically updating a live side-by-side workspace mockup.',
    variant: 'Interactive',
    tags: ['tabs', 'switcher', 'interactive', 'mockup', 'preview'],
    width: 'full',
    component: FeatureInteractiveTabs,
    code: FeatureInteractiveTabsCode,
  },
  {
    id: 'feat-security-matrix',
    number: 25,
    title: 'Security & Trust Matrix',
    description: 'Compliance overview highlighting SOC 2, SSO, encryption, audit logs, and RBAC guarantees.',
    variant: 'Enterprise',
    tags: ['security', 'compliance', 'soc2', 'sso', 'trust'],
    width: 'full',
    component: FeatureSecurityMatrix,
    code: FeatureSecurityMatrixCode,
  },
  {
    id: 'feat-before-after',
    number: 26,
    title: 'Before vs After Split',
    description: 'Side-by-side workflow comparison contrasting manual legacy steps against automated flow.',
    variant: 'Comparison',
    tags: ['before-after', 'comparison', 'workflow', 'split', 'productivity'],
    width: 'full',
    component: FeatureBeforeAfter,
    code: FeatureBeforeAfterCode,
  },
  {
    id: 'feat-sticky-highlights',
    number: 27,
    title: 'Numbered Pillar List',
    description: 'Split layout pairing an anchored intro column with numbered architectural feature milestones.',
    variant: 'Split',
    tags: ['numbered', 'pillars', 'architecture', 'split', 'list'],
    width: 'full',
    component: FeatureNumberedPillars,
    code: FeatureNumberedPillarsCode,
  },
  {
    id: 'feat-developer-api',
    number: 28,
    title: 'Developer API Code Tabs',
    description: 'SDK feature section with interactive language switcher (TypeScript, Python, cURL) and copy.',
    variant: 'Developer',
    tags: ['api', 'sdk', 'code', 'tabs', 'developer'],
    width: 'full',
    component: FeatureDeveloperApi,
    code: FeatureDeveloperApiCode,
  },
  {
    id: 'feat-spec-strip',
    number: 29,
    title: 'Compact Performance Specs',
    description: 'Scannable horizontal specification band showcasing bundle size, latency, and compatibility.',
    variant: 'Minimal',
    tags: ['specs', 'performance', 'strip', 'metrics', 'compact'],
    width: 'full',
    component: FeatureSpecStrip,
    code: FeatureSpecStripCode,
  },
  {
    id: 'feat-dark-spotlight',
    number: 30,
    title: 'Dark Spotlight Capabilities',
    description: 'Dramatic dark grid highlighting real-time edge regions, failover status, and telemetry.',
    variant: 'Dark',
    tags: ['dark', 'spotlight', 'edge', 'telemetry', 'regions'],
    width: 'full',
    component: FeatureDarkSpotlight,
    code: FeatureDarkSpotlightCode,
  },
];
