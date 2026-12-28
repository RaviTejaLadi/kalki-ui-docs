import type { BlockEntry } from '@/components/Blocks/blockTypes';
import HeroSectionOne from '@/components/Blocks/HeroSection/HeroSectionOne';
import HeroSectionOneCode from '@/components/Blocks/HeroSection/HeroSectionOne.tsx?raw';
import HeroSectionTwo from '@/components/Blocks/HeroSection/HeroSectionTwo';
import HeroSectionTwoCode from '@/components/Blocks/HeroSection/HeroSectionTwo.tsx?raw';
import HeroSectionThree from '@/components/Blocks/HeroSection/HeroSectionThree';
import HeroSectionThreeCode from '@/components/Blocks/HeroSection/HeroSectionThree.tsx?raw';
import HeroSectionFour from '@/components/Blocks/HeroSection/HeroSectionFour';
import HeroSectionFourCode from '@/components/Blocks/HeroSection/HeroSectionFour.tsx?raw';
import HeroSectionFive from '@/components/Blocks/HeroSection/HeroSectionFive';
import HeroSectionFiveCode from '@/components/Blocks/HeroSection/HeroSectionFive.tsx?raw';
import HeroSectionSix from '@/components/Blocks/HeroSection/HeroSectionSix';
import HeroSectionSixCode from '@/components/Blocks/HeroSection/HeroSectionSix.tsx?raw';
import HeroSectionSeven from '@/components/Blocks/HeroSection/HeroSectionSeven';
import HeroSectionSevenCode from '@/components/Blocks/HeroSection/HeroSectionSeven.tsx?raw';
import HeroSectionEight from '@/components/Blocks/HeroSection/HeroSectionEight';
import HeroSectionEightCode from '@/components/Blocks/HeroSection/HeroSectionEight.tsx?raw';
import HeroSectionNine from '@/components/Blocks/HeroSection/HeroSectionNine';
import HeroSectionNineCode from '@/components/Blocks/HeroSection/HeroSectionNine.tsx?raw';
import HeroSectionTen from '@/components/Blocks/HeroSection/HeroSectionTen';
import HeroSectionTenCode from '@/components/Blocks/HeroSection/HeroSectionTen.tsx?raw';

export const heroSectionBlocks: BlockEntry[] = [
  {
    id: 'hero-saas-spotlight',
    number: 1,
    title: 'Centered SaaS Spotlight',
    description: 'Announcement pill, bold display headline, dual CTAs, and monochrome partner logo strip.',
    variant: 'Centered',
    tags: ['saas', 'spotlight', 'logos', 'announcement', 'cta'],
    width: 'full',
    component: HeroSectionOne,
    code: HeroSectionOneCode,
  },
  {
    id: 'hero-split-device',
    number: 2,
    title: 'Split Product Showcase',
    description: 'Two-column hero pairing fintech messaging with a realistic interactive mobile UI mockup.',
    variant: 'Split',
    tags: ['split', 'fintech', 'mockup', 'mobile', 'product'],
    width: 'full',
    component: HeroSectionTwo,
    code: HeroSectionTwoCode,
  },
  {
    id: 'hero-gradient-aurora',
    number: 3,
    title: 'Gradient Headline Aurora',
    description: 'Editorial hero featuring a vibrant gradient headline, soft glow backdrop, and release pill.',
    variant: 'Gradient',
    tags: ['gradient', 'aurora', 'release', 'badge', 'modern'],
    width: 'full',
    component: HeroSectionThree,
    code: HeroSectionThreeCode,
  },
  {
    id: 'hero-editorial-card',
    number: 4,
    title: 'Editorial Split & Preview Card',
    description: 'Asymmetrical hero combining sharp copy with an interactive release summary card on the right.',
    variant: 'Asymmetric',
    tags: ['editorial', 'card', 'split', 'metrics', 'docs'],
    width: 'full',
    component: HeroSectionFour,
    code: HeroSectionFourCode,
  },
  {
    id: 'hero-dashboard-frame',
    number: 5,
    title: 'Above-the-Fold App Window',
    description: 'Centered headline anchored above a macOS-framed live dashboard preview panel.',
    variant: 'Showcase',
    tags: ['dashboard', 'window', 'macos', 'preview', 'saas'],
    width: 'full',
    component: HeroSectionFive,
    code: HeroSectionFiveCode,
  },
  {
    id: 'hero-cli-developer',
    number: 6,
    title: 'Developer CLI Terminal',
    description: 'Code-first hero with an interactive terminal box, package manager tabs, and copy button.',
    variant: 'Interactive',
    tags: ['cli', 'developer', 'terminal', 'copy', 'code'],
    width: 'full',
    component: HeroSectionSix,
    code: HeroSectionSixCode,
  },
  {
    id: 'hero-bento-visual',
    number: 7,
    title: 'Bento Collage Visual',
    description: 'Left-aligned value proposition paired with a multi-tile bento mosaic of product widgets.',
    variant: 'Bento',
    tags: ['bento', 'collage', 'widgets', 'mosaic', 'creative'],
    width: 'full',
    component: HeroSectionSeven,
    code: HeroSectionSevenCode,
  },
  {
    id: 'hero-waitlist-capture',
    number: 8,
    title: 'Early Access Waitlist',
    description: 'High-conversion waitlist hero with working email validation, confirmation state, and avatar stack.',
    variant: 'Form',
    tags: ['waitlist', 'email', 'form', 'signup', 'avatars'],
    width: 'full',
    component: HeroSectionEight,
    code: HeroSectionEightCode,
  },
  {
    id: 'hero-video-trailer',
    number: 9,
    title: 'Interactive Demo Reel',
    description: 'Product tour hero with clickable preview poster, play state toggle, and key chapter chips.',
    variant: 'Media',
    tags: ['video', 'demo', 'tour', 'play', 'chapters'],
    width: 'full',
    component: HeroSectionNine,
    code: HeroSectionNineCode,
  },
  {
    id: 'hero-dark-metrics',
    number: 10,
    title: 'Dark Atmospheric Metrics',
    description: 'High-contrast dark-surface hero combining dramatic typography with live infrastructure stats.',
    variant: 'Dark',
    tags: ['dark', 'metrics', 'infrastructure', 'stats', 'enterprise'],
    width: 'full',
    component: HeroSectionTen,
    code: HeroSectionTenCode,
  },
];
