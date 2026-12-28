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
    title: 'React UI Blocks',
    description: 'Browse reusable Kalki UI blocks for hero sections, cards, and error pages.',
  },
  '/blocks/hero-section': {
    title: 'Hero Section Blocks',
    description: 'Explore React hero section examples built with Kalki UI and Tailwind CSS.',
  },
  '/blocks/cards': {
    title: 'Card Blocks',
    description: 'Explore reusable React card layouts built with Kalki UI and Tailwind CSS.',
  },
  '/blocks/error-pages': {
    title: 'Error Page Blocks',
    description: 'Explore error page layouts built with Kalki UI for React apps.',
  },
  '/colors': {
    title: 'Tailwind CSS Colors',
    description: 'Browse and copy Tailwind CSS colors in HEX, RGB, and HSL formats.',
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
