export interface EcosystemPackage {
  slug: string;
  name: string;
  shortName: string;
  category: 'Hooks' | 'Notifications' | 'Media' | 'Icons' | 'UI Kit' | 'Typography';
  url: string;
  tagline: string;
  description: string;
  highlights: string[];
  integrationTip: string;
  useCases: string[];
  accent: string;
}

export const ecosystemPackages: EcosystemPackage[] = [
  {
    slug: 'hooks',
    name: 'Kalki UI Hooks',
    shortName: 'Hooks',
    category: 'Hooks',
    url: 'https://kalki-ui-hooks-docs.vercel.app/',
    tagline: 'Composable React hooks for state, DOM, media, and interaction logic.',
    description:
      'A focused collection of reusable, TypeScript-first React hooks engineered to pair cleanly with Kalki UI components—handling debouncing, clipboard, media queries, scroll locks, hotkeys, and browser APIs without boilerplate.',
    highlights: [
      'Zero-bloat, tree-shakeable hook modules',
      'SSR-safe window and DOM guards',
      'Full TypeScript inference for React 16.8–19',
      'Designed to compose cleanly with Kalki UI overlays and inputs',
    ],
    useCases: [
      'Debouncing search queries inside Autocomplete or Table filters',
      'Persisting theme, sidebar collapse, or table density preferences',
      'Binding keyboard shortcuts and outside-click dismissal across custom shells',
    ],
    integrationTip:
      'Pair Kalki UI Hooks directly with controlled props (`value`/`onChange`, `opened`/`onClose`) across Kalki UI forms, drawers, and overlays.',
    accent: '#007aff',
  },
  {
    slug: 'toast',
    name: 'Kalki UI Toast',
    shortName: 'Toast',
    category: 'Notifications',
    url: 'https://kalki-ui-toast-docs.vercel.app/',
    tagline: 'Non-blocking toast notifications with smooth stacking and promise states.',
    description:
      'Dedicated toast notification system in the Kalki UI ecosystem supporting stacked alerts, semantic statuses, dismissible queues, and async promise transitions that harmonize with Kalki UI light and dark surfaces.',
    highlights: [
      'Semantic info, success, warning, and error notifications',
      'Async loading-to-resolved promise toast updates',
      'Accessible live-region announcements and keyboard dismiss',
      'Consistent macOS-inspired elevation and blur surfaces',
    ],
    useCases: [
      'Confirming form submissions, saves, and clipboard copy actions',
      'Tracking background uploads, exports, and API mutations',
      'Surfacing non-fatal network errors without blocking the active workflow',
    ],
    integrationTip:
      'Trigger toast notifications from `CopyButton`, `UploadPreview`, `DownloadTrigger`, and `Form` submit callbacks for instant user feedback.',
    accent: '#34c759',
  },
  {
    slug: 'image-viewer',
    name: 'Kalki UI Image Viewer',
    shortName: 'Image Viewer',
    category: 'Media',
    url: 'https://kalki-ui-image-viewer-docs.vercel.app/',
    tagline: 'Interactive image inspection with zoom, pan, rotate, and fullscreen browsing.',
    description:
      'Specialized image viewing package built for high-resolution photography, design assets, product galleries, and document scans—providing smooth gesture controls and keyboard-friendly navigation.',
    highlights: [
      'Smooth zoom, pan, and rotation inspection controls',
      'Gallery-ready multi-image navigation',
      'Responsive touch and desktop pointer interactions',
      'Dark backdrop focus mode for distraction-free viewing',
    ],
    useCases: [
      'Inspecting product photos and high-DPI design mocks at full scale',
      'Reviewing uploaded receipts, diagrams, or medical/CAD scans',
      'Adding lightbox-grade browsing to portfolio and CMS apps',
    ],
    integrationTip:
      'Combine with `Gallery`, `UploadPreview`, and `ImageEditor` in Kalki UI to build complete media review and publishing workflows.',
    accent: '#af52de',
  },
  {
    slug: 'icons',
    name: 'React UI Essentials Icons',
    shortName: 'Icons',
    category: 'Icons',
    url: 'https://react-ui-essentials-icons.vercel.app/',
    tagline: 'Crisp, lightweight React icon library tailored for modern interfaces.',
    description:
      'A searchable icon collection crafted to align seamlessly with buttons, navigation bars, sidebars, and status indicators across React applications.',
    highlights: [
      'Consistent stroke weight and optical alignment',
      'Clean React component API with size and color control',
      'Fast searchable reference catalog',
      'Drop-in compatibility with ActionIcon, NavLink, and Toolbar',
    ],
    useCases: [
      'Populating toolbar actions, sidebar navigation, and compact icon buttons',
      'Pairing clear visual glyphs with Notification, Badge, and Alert banners',
      'Building custom dashboards with uniform iconography',
    ],
    integrationTip:
      'Pass icons directly into `Button`, `ActionIcon`, `Menu.Item` `leftSection`, and `NavLink` slots for sharp alignment at every size.',
    accent: '#ff9500',
  },
  {
    slug: 'essentials',
    name: 'React UI Essentials',
    shortName: 'UI Essentials',
    category: 'UI Kit',
    url: 'https://react-ui-essentials.vercel.app/',
    tagline: 'Essential React UI building blocks for fast, dependable web apps.',
    description:
      'Companion UI library providing practical everyday components and utilities from the React UI Essentials ecosystem, ideal alongside Kalki UI in multi-package frontend architectures.',
    highlights: [
      'Pragmatic, easy-to-adopt React component patterns',
      'Consistent developer ergonomics and responsive defaults',
      'Clear interactive documentation and live examples',
      'Smooth integration inside Vite, Next.js, and CRA stacks',
    ],
    useCases: [
      'Rapidly assembling internal dashboards, admin panels, and prototypes',
      'Reusing battle-tested UI primitives across multiple team repos',
      'Exploring complementary design and layout patterns alongside Kalki UI',
    ],
    integrationTip:
      'Keep Kalki UI scoped cleanly (automatic `.kalki-ui` roots) so both packages coexist peacefully inside the same React application.',
    accent: '#5856d6',
  },
  {
    slug: 'creative-text',
    name: 'React Creative Text',
    shortName: 'Creative Text',
    category: 'Typography',
    url: 'https://react-creative-text-docs.vercel.app/',
    tagline: 'Expressive SVG text effects with custom fonts, strokes, shadows, and fills.',
    description:
      'A specialized React component library for rendering stylized SVG headlines, gradients, outlines, shadows, and Google Fonts display typography for hero sections, campaigns, and visual showcases.',
    highlights: [
      'Customizable SVG text strokes, gradients, and shadow effects',
      'Built-in support for expressive Google Fonts pairings',
      'Crisp vector rendering at every screen resolution and DPI',
      'Ideal for landing heroes, banners, and promotional graphics',
    ],
    useCases: [
      'Creating high-impact hero display titles and campaign headlines',
      'Rendering stylized wordmarks, badges, and interactive poster cards',
      'Adding standout visual typography to marketing and showcase pages',
    ],
    integrationTip:
      'Pair React Creative Text headlines with Kalki UI `Banner`, `BackgroundImage`, `AspectRatio`, and hero blocks for striking above-the-fold sections.',
    accent: '#ff2d55',
  },
];

export const getEcosystemPackage = (slug: string | undefined) =>
  ecosystemPackages.find((pkg) => pkg.slug === slug);
