import type { BlockEntry } from '@/components/Blocks/blockTypes';
import CardOne from '@/components/Blocks/Cards/CardOne';
import CardOneCode from '@/components/Blocks/Cards/CardOne.tsx?raw';
import CardTwo from '@/components/Blocks/Cards/CardTwo';
import CardTwoCode from '@/components/Blocks/Cards/CardTwo.tsx?raw';
import CardThree from '@/components/Blocks/Cards/CardThree';
import CardThreeCode from '@/components/Blocks/Cards/CardThree.tsx?raw';
import CardFour from '@/components/Blocks/Cards/CardFour';
import CardFourCode from '@/components/Blocks/Cards/CardFour.tsx?raw';
import CardFive from '@/components/Blocks/Cards/CardFive';
import CardFiveCode from '@/components/Blocks/Cards/CardFive.tsx?raw';
import CardSix from '@/components/Blocks/Cards/CardSix';
import CardSixCode from '@/components/Blocks/Cards/CardSix.tsx?raw';
import CardSeven from '@/components/Blocks/Cards/CardSeven';
import CardSevenCode from '@/components/Blocks/Cards/CardSeven.tsx?raw';
import CardEight from '@/components/Blocks/Cards/CardEight';
import CardEightCode from '@/components/Blocks/Cards/CardEight.tsx?raw';
import CardNine from '@/components/Blocks/Cards/CardNine';
import CardNineCode from '@/components/Blocks/Cards/CardNine.tsx?raw';
import CardTen from '@/components/Blocks/Cards/CardTen';
import CardTenCode from '@/components/Blocks/Cards/CardTen.tsx?raw';

export const cardsBlocks: BlockEntry[] = [
  {
    id: 'card-editorial-action',
    number: 31,
    title: 'Editorial Action Card',
    description: 'Crisp text-focused card with header metadata, reading highlight box, and dual footer actions.',
    variant: 'Minimal',
    tags: ['card', 'editorial', 'text', 'actions', 'brief'],
    width: 'compact',
    component: CardOne,
    code: CardOneCode,
  },
  {
    id: 'card-media-article',
    number: 32,
    title: 'Media Article Preview',
    description: 'Blog story card with custom SVG artwork banner, category badge, reading time, and bookmark.',
    variant: 'Media',
    tags: ['article', 'blog', 'media', 'bookmark', 'badge'],
    width: 'compact',
    component: CardTwo,
    code: CardTwoCode,
  },
  {
    id: 'card-user-profile',
    number: 33,
    title: 'Social Profile Card',
    description: 'Creator profile with monogram avatar, follower stats row, and interactive follow toggle.',
    variant: 'Interactive',
    tags: ['profile', 'avatar', 'follow', 'social', 'creator'],
    width: 'compact',
    component: CardThree,
    code: CardThreeCode,
  },
  {
    id: 'card-feature-checklist',
    number: 34,
    title: 'Release Highlights Card',
    description: 'Structured highlight card listing verified improvements, version badge, and changelog link.',
    variant: 'Checklist',
    tags: ['highlights', 'checklist', 'release', 'product', 'updates'],
    width: 'compact',
    component: CardFour,
    code: CardFourCode,
  },
  {
    id: 'card-team-bio',
    number: 35,
    title: 'Team Member Bio Card',
    description: 'Compact directory card combining role subtitle, availability badge, skill tags, and actions.',
    variant: 'Profile',
    tags: ['team', 'bio', 'skills', 'tags', 'directory'],
    width: 'compact',
    component: CardFive,
    code: CardFiveCode,
  },
  {
    id: 'card-ecommerce-product',
    number: 36,
    title: 'E-Commerce Product Card',
    description: 'Storefront item card with interactive finish swatches, star rating, quantity pill, and cart action.',
    variant: 'Commerce',
    tags: ['product', 'ecommerce', 'swatch', 'cart', 'store'],
    width: 'compact',
    component: CardSix,
    code: CardSixCode,
  },
  {
    id: 'card-interactive-poll',
    number: 37,
    title: 'Interactive Poll Card',
    description: 'Live survey widget letting users cast votes and inspect animated percentage bars immediately.',
    variant: 'Interactive',
    tags: ['poll', 'survey', 'vote', 'progress', 'community'],
    width: 'compact',
    component: CardSeven,
    code: CardSevenCode,
  },
  {
    id: 'card-storage-quota',
    number: 38,
    title: 'Cloud Storage Quota Card',
    description: 'Segmented disk usage meter breaking down docs, media, backups, and available capacity.',
    variant: 'Data',
    tags: ['storage', 'quota', 'progress', 'usage', 'cloud'],
    width: 'compact',
    component: CardEight,
    code: CardEightCode,
  },
  {
    id: 'card-event-ticket',
    number: 39,
    title: 'Event Ticket & RSVP Card',
    description: 'Conference pass card with date badge, venue details, seat summary, and RSVP toggle state.',
    variant: 'Event',
    tags: ['event', 'ticket', 'rsvp', 'calendar', 'pass'],
    width: 'compact',
    component: CardNine,
    code: CardNineCode,
  },
  {
    id: 'card-mini-player',
    number: 40,
    title: 'Audio Mini-Player Card',
    description: 'Podcast/music control card with album visual, interactive play/pause, like, and scrub bar.',
    variant: 'Media',
    tags: ['audio', 'player', 'media', 'music', 'controls'],
    width: 'compact',
    component: CardTen,
    code: CardTenCode,
  },
];
