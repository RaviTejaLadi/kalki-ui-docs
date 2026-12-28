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
    title: '100 React UI Blocks',
    description: 'Browse 100 unique, responsive Kalki UI blocks across 10 categories with live previews and copy-paste TSX.',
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
