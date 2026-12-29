export const siteOrigin = 'https://kalki-ui.vercel.app';
export const siteName = 'Kalki UI';
export const siteDescription =
  'Build React interfaces with Kalki UI, a TypeScript component library styled with Tailwind CSS. Browse documentation, examples, and reusable blocks.';
export const socialImage = `${siteOrigin  }/android-chrome-512x512.png`;

export const pages = {
  '/': { title: 'React Component Library', description: siteDescription },
  '/get-started': {
    title: 'Quick Start',
    description: 'Install Kalki UI, import its Tailwind CSS styles, and use your first React component.',
  },
  '/components': {
    title: 'React Components',
    description: 'Browse Kalki UI components for React, with interactive examples, usage guides, and prop references.',
  },
  '/components-showcase': {
    title: 'Component Showcase',
    description:
      'Explore interactive previews of Kalki UI React components, including buttons, accordions, badges, and more.',
  },
  '/blocks': {
    title: '200 React UI Blocks',
    description: 'Browse 200 unique, responsive Kalki UI blocks across 20 categories with live previews and copy-paste TSX.',
  },
  '/ecosystem': {
    title: 'Ecosystem & Sub-Packages',
    description: 'Explore companion sub-packages: Kalki UI Hooks, Toast, Image Viewer, React UI Essentials Icons, React UI Essentials, and React Creative Text.',
  },
  '/ecosystem/hooks': {
    title: 'Kalki UI Hooks',
    description: 'Composable React hooks for state, DOM, media, and interaction logic.',
  },
  '/ecosystem/toast': {
    title: 'Kalki UI Toast',
    description: 'Non-blocking toast notifications with smooth stacking and promise states.',
  },
  '/ecosystem/image-viewer': {
    title: 'Kalki UI Image Viewer',
    description: 'Interactive image inspection with zoom, pan, rotate, and fullscreen browsing.',
  },
  '/ecosystem/icons': {
    title: 'React UI Essentials Icons',
    description: 'Crisp, lightweight React icon library tailored for modern interfaces.',
  },
  '/ecosystem/essentials': {
    title: 'React UI Essentials',
    description: 'Essential React UI building blocks for fast, dependable web apps.',
  },
  '/ecosystem/creative-text': {
    title: 'React Creative Text',
    description: 'Expressive SVG text effects with custom fonts, strokes, shadows, and fills.',
  },
  '/blocks/media-studio': {
    title: 'Media Studio Blocks',
    description: 'Explore 10 unique React image, video, audio, and waveform studio blocks built with Kalki UI.',
  },
  '/blocks/file-capture': {
    title: 'Files & Capture Blocks',
    description: 'Explore 10 unique React PDF, upload, camera, screen capture, and gallery blocks built with Kalki UI.',
  },
  '/blocks/color-design': {
    title: 'Color & Design Blocks',
    description: 'Explore 10 unique React color picker, wheel, swatch, backdrop, and theme blocks built with Kalki UI.',
  },
  '/blocks/advanced-inputs': {
    title: 'Advanced Inputs Blocks',
    description: 'Explore 10 unique React password, OTP, phone, mask, JSON, range, and rating blocks built with Kalki UI.',
  },
  '/blocks/combobox-pickers': {
    title: 'Combobox & Pickers Blocks',
    description: 'Explore 10 unique React autocomplete, multi-select, cascader, tree-select, and mentions blocks.',
  },
  '/blocks/overlays-workspace': {
    title: 'Overlays & Workspace Blocks',
    description: 'Explore 10 unique React popover, menu, menubar, action bar, dialog, and floating window blocks.',
  },
  '/blocks/data-telemetry': {
    title: 'Data & Telemetry Blocks',
    description: 'Explore 10 unique React QR code, KPI stat, rolling number, gauge, timeline, and persona blocks.',
  },
  '/blocks/navigation-hierarchy': {
    title: 'Navigation & Hierarchy Blocks',
    description: 'Explore 10 unique React AppShell, nav link, tree, pagination, TOC, and stepper blocks.',
  },
  '/blocks/layout-patterns': {
    title: 'Layout Patterns Blocks',
    description: 'Explore 10 unique React grid, splitter, aspect ratio, group, center, and scroll frame blocks.',
  },
  '/blocks/feedback-content': {
    title: 'Feedback & Content Blocks',
    description: 'Explore 10 unique React loader, notification, spoiler, overflow list, marquee, and toolbar blocks.',
  },
  '/blocks/hero-section': {
    title: 'Hero Section Blocks',
    description: 'Explore 10 unique React hero section blocks built with Kalki UI and Tailwind CSS.',
  },
  '/blocks/navigation': {
    title: 'Navigation & Footer Blocks',
    description: 'Explore 10 unique React navbar, sidebar shell, and footer blocks built with Kalki UI.',
  },
  '/blocks/features': {
    title: 'Features & Bento Blocks',
    description: 'Explore 10 unique React feature grid, bento showcase, and walkthrough blocks built with Kalki UI.',
  },
  '/blocks/cards': {
    title: 'Card & Profile Blocks',
    description: 'Explore 10 unique React card, profile, product, poll, and media player blocks built with Kalki UI.',
  },
  '/blocks/pricing': {
    title: 'Pricing & Commerce Blocks',
    description: 'Explore 10 unique React pricing, comparison table, calculator, cart, and invoice blocks.',
  },
  '/blocks/social-proof': {
    title: 'Social Proof & CTA Blocks',
    description: 'Explore 10 unique React testimonial, logo cloud, review breakdown, and CTA blocks.',
  },
  '/blocks/auth-forms': {
    title: 'Auth, Form & Onboarding Blocks',
    description: 'Explore 10 unique React authentication, OTP, contact form, wizard, and settings blocks.',
  },
  '/blocks/dashboards': {
    title: 'Dashboard & Stats Blocks',
    description: 'Explore 10 unique React KPI, chart, table, status monitor, kanban, and inbox blocks.',
  },
  '/blocks/content': {
    title: 'Content, FAQ & Timeline Blocks',
    description: 'Explore 10 unique React FAQ, changelog, roadmap, blog, stepper, and job board blocks.',
  },
  '/blocks/error-pages': {
    title: 'Error & Status Page Blocks',
    description: 'Explore 10 unique React HTTP error and recovery page blocks built with Kalki UI.',
  },
  '/components/grid-background': {
    title: 'Grid Background',
    description: 'Learn how to add a grid background to React layouts with Kalki UI.',
  },
  '/components/popover': {
    title: 'Popover',
    description: 'Learn how to use the Kalki UI Popover component in a React app.',
  },
  '/components/typography': { title: 'Typography', description: 'Explore Kalki UI typography components for React.' },
  '/404': { title: 'Page not found', description: 'The requested Kalki UI documentation page could not be found.' },
} as const;

export function canonicalPath(pathname: string) {
  const path = pathname.replace(/\/+$/, '') || '/';
  const normalized = path.toLowerCase();
  if (normalized === '/components/model') return '/components/modal';
  if (normalized === '/components/nonidealstate') return '/components/nonIdealState';
  return normalized;
}
