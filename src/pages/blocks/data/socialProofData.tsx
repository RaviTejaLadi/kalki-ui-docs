import type { BlockEntry } from '@/components/Blocks/blockTypes';

import ProofQuoteWall from '@/components/Blocks/SocialProof/ProofQuoteWall';
import proofQuoteWallCode from '@/components/Blocks/SocialProof/ProofQuoteWall.tsx?raw';
import ProofFeaturedQuote from '@/components/Blocks/SocialProof/ProofFeaturedQuote';
import proofFeaturedQuoteCode from '@/components/Blocks/SocialProof/ProofFeaturedQuote.tsx?raw';
import ProofLogoCloud from '@/components/Blocks/SocialProof/ProofLogoCloud';
import proofLogoCloudCode from '@/components/Blocks/SocialProof/ProofLogoCloud.tsx?raw';
import ProofReviewBreakdown from '@/components/Blocks/SocialProof/ProofReviewBreakdown';
import proofReviewBreakdownCode from '@/components/Blocks/SocialProof/ProofReviewBreakdown.tsx?raw';
import ProofCaseStudy from '@/components/Blocks/SocialProof/ProofCaseStudy';
import proofCaseStudyCode from '@/components/Blocks/SocialProof/ProofCaseStudy.tsx?raw';
import ProofSocialFeed from '@/components/Blocks/SocialProof/ProofSocialFeed';
import proofSocialFeedCode from '@/components/Blocks/SocialProof/ProofSocialFeed.tsx?raw';
import CtaGradientBanner from '@/components/Blocks/SocialProof/CtaGradientBanner';
import ctaGradientBannerCode from '@/components/Blocks/SocialProof/CtaGradientBanner.tsx?raw';
import CtaNewsletterSplit from '@/components/Blocks/SocialProof/CtaNewsletterSplit';
import ctaNewsletterSplitCode from '@/components/Blocks/SocialProof/CtaNewsletterSplit.tsx?raw';
import CtaDualPath from '@/components/Blocks/SocialProof/CtaDualPath';
import ctaDualPathCode from '@/components/Blocks/SocialProof/CtaDualPath.tsx?raw';
import CtaDarkConversion from '@/components/Blocks/SocialProof/CtaDarkConversion';
import ctaDarkConversionCode from '@/components/Blocks/SocialProof/CtaDarkConversion.tsx?raw';

export const socialProofBlocks: BlockEntry[] = [
  {
    id: 'proof-quote-wall',
    number: 51,
    title: 'Three-Column Quote Wall',
    description: 'Balanced customer testimonial grid with avatars, roles, ratings, and subtle quote marks.',
    variant: 'Grid',
    tags: ['testimonials', 'quotes', 'grid', 'reviews', 'wall'],
    width: 'full',
    component: ProofQuoteWall,
    code: proofQuoteWallCode,
  },
  {
    id: 'proof-featured-quote',
    number: 52,
    title: 'Executive Pull Quote',
    description: 'Centered editorial quote spotlight with company mark, attribution, and impact stat.',
    variant: 'Editorial',
    tags: ['quote', 'executive', 'spotlight', 'pull-quote', 'story'],
    width: 'full',
    component: ProofFeaturedQuote,
    code: proofFeaturedQuoteCode,
  },
  {
    id: 'proof-logo-cloud',
    number: 53,
    title: 'Trusted Teams Logo Cloud',
    description: 'Monochrome geometric customer wordmarks paired with aggregate adoption metrics below.',
    variant: 'Minimal',
    tags: ['logos', 'cloud', 'brands', 'trust', 'customers'],
    width: 'full',
    component: ProofLogoCloud,
    code: proofLogoCloudCode,
  },
  {
    id: 'proof-review-breakdown',
    number: 54,
    title: 'Star Rating Breakdown',
    description: 'Score overview panel displaying average rating, distribution bars, and verified review sample.',
    variant: 'Data',
    tags: ['ratings', 'stars', 'reviews', 'breakdown', 'verified'],
    width: 'contained',
    component: ProofReviewBreakdown,
    code: proofReviewBreakdownCode,
  },
  {
    id: 'proof-case-study',
    number: 55,
    title: 'Case Study Metric Story',
    description: 'Split customer story pairing outcome KPI tiles with a narrative summary and CTA link.',
    variant: 'Split',
    tags: ['case-study', 'metrics', 'story', 'outcome', 'enterprise'],
    width: 'full',
    component: ProofCaseStudy,
    code: proofCaseStudyCode,
  },
  {
    id: 'proof-social-feed',
    number: 56,
    title: 'Community Mention Cards',
    description: 'Compact social post cards with handles, timestamps, verified ticks, and reply counts.',
    variant: 'Feed',
    tags: ['social', 'mentions', 'community', 'feed', 'posts'],
    width: 'full',
    component: ProofSocialFeed,
    code: proofSocialFeedCode,
  },
  {
    id: 'cta-gradient-banner',
    number: 57,
    title: 'Centered Gradient CTA',
    description: 'Vibrant call-to-action banner with soft radial glow, concise pitch, and dual buttons.',
    variant: 'Gradient',
    tags: ['cta', 'banner', 'gradient', 'conversion', 'centered'],
    width: 'full',
    component: CtaGradientBanner,
    code: ctaGradientBannerCode,
  },
  {
    id: 'cta-newsletter-split',
    number: 58,
    title: 'Split Newsletter CTA',
    description: 'Two-column email digest signup featuring frequency badges and instant subscribed feedback.',
    variant: 'Form',
    tags: ['newsletter', 'cta', 'split', 'email', 'digest'],
    width: 'contained',
    component: CtaNewsletterSplit,
    code: ctaNewsletterSplitCode,
  },
  {
    id: 'cta-dual-path',
    number: 59,
    title: 'Dual-Audience CTA Split',
    description: 'Side-by-side conversion cards tailored separately for individual developers and large teams.',
    variant: 'Dual',
    tags: ['dual', 'cta', 'developers', 'teams', 'paths'],
    width: 'full',
    component: CtaDualPath,
    code: ctaDualPathCode,
  },
  {
    id: 'cta-dark-conversion',
    number: 60,
    title: 'Dark High-Contrast CTA',
    description: 'Sleek dark launch card with trust checklist, SLA badge, and crisp primary action button.',
    variant: 'Dark',
    tags: ['dark', 'cta', 'conversion', 'launch', 'trust'],
    width: 'contained',
    component: CtaDarkConversion,
    code: ctaDarkConversionCode,
  },
];
