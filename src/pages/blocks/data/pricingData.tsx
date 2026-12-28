import type { BlockEntry } from '@/components/Blocks/blockTypes';

import PricingThreeTier from '@/components/Blocks/Pricing/PricingThreeTier';
import pricingThreeTierCode from '@/components/Blocks/Pricing/PricingThreeTier.tsx?raw';
import PricingSinglePass from '@/components/Blocks/Pricing/PricingSinglePass';
import pricingSinglePassCode from '@/components/Blocks/Pricing/PricingSinglePass.tsx?raw';
import PricingEnterpriseBanner from '@/components/Blocks/Pricing/PricingEnterpriseBanner';
import pricingEnterpriseBannerCode from '@/components/Blocks/Pricing/PricingEnterpriseBanner.tsx?raw';
import PricingComparisonTable from '@/components/Blocks/Pricing/PricingComparisonTable';
import pricingComparisonTableCode from '@/components/Blocks/Pricing/PricingComparisonTable.tsx?raw';
import PricingUsageSlider from '@/components/Blocks/Pricing/PricingUsageSlider';
import pricingUsageSliderCode from '@/components/Blocks/Pricing/PricingUsageSlider.tsx?raw';
import PricingStartupScale from '@/components/Blocks/Pricing/PricingStartupScale';
import pricingStartupScaleCode from '@/components/Blocks/Pricing/PricingStartupScale.tsx?raw';
import PricingIndieMinimal from '@/components/Blocks/Pricing/PricingIndieMinimal';
import pricingIndieMinimalCode from '@/components/Blocks/Pricing/PricingIndieMinimal.tsx?raw';
import CommerceCartSummary from '@/components/Blocks/Pricing/CommerceCartSummary';
import commerceCartSummaryCode from '@/components/Blocks/Pricing/CommerceCartSummary.tsx?raw';
import CommerceInvoiceReceipt from '@/components/Blocks/Pricing/CommerceInvoiceReceipt';
import commerceInvoiceReceiptCode from '@/components/Blocks/Pricing/CommerceInvoiceReceipt.tsx?raw';
import CommerceAddonSelector from '@/components/Blocks/Pricing/CommerceAddonSelector';
import commerceAddonSelectorCode from '@/components/Blocks/Pricing/CommerceAddonSelector.tsx?raw';

export const pricingBlocks: BlockEntry[] = [
  {
    id: 'pricing-three-tier',
    number: 41,
    title: 'Three-Tier SaaS Pricing',
    description: 'Starter, Pro, and Scale plan grid with live Monthly/Annual billing toggle and savings badge.',
    variant: 'Interactive',
    tags: ['pricing', 'saas', 'toggle', 'annual', 'tiers'],
    width: 'full',
    component: PricingThreeTier,
    code: pricingThreeTierCode,
  },
  {
    id: 'pricing-single-pass',
    number: 42,
    title: 'Single All-Access Pass',
    description: 'One-time lifetime license card featuring two-column perk list and money-back guarantee.',
    variant: 'Featured',
    tags: ['lifetime', 'license', 'single', 'all-access', 'card'],
    width: 'contained',
    component: PricingSinglePass,
    code: pricingSinglePassCode,
  },
  {
    id: 'pricing-enterprise-banner',
    number: 43,
    title: 'Enterprise Horizontal Banner',
    description: 'Full-width custom contract card pairing SLA deliverables with direct sales CTAs.',
    variant: 'Banner',
    tags: ['enterprise', 'banner', 'custom', 'sla', 'sales'],
    width: 'contained',
    component: PricingEnterpriseBanner,
    code: pricingEnterpriseBannerCode,
  },
  {
    id: 'pricing-comparison-table',
    number: 44,
    title: 'Plan Comparison Matrix',
    description: 'Structured multi-tier feature matrix table with sticky plan headers and crisp checkmarks.',
    variant: 'Table',
    tags: ['comparison', 'matrix', 'table', 'features', 'plans'],
    width: 'full',
    component: PricingComparisonTable,
    code: pricingComparisonTableCode,
  },
  {
    id: 'pricing-usage-slider',
    number: 45,
    title: 'Usage Estimator Calculator',
    description: 'Interactive range slider dynamically calculating monthly seats, API volume, and estimated cost.',
    variant: 'Interactive',
    tags: ['calculator', 'slider', 'usage', 'estimator', 'seats'],
    width: 'contained',
    component: PricingUsageSlider,
    code: pricingUsageSliderCode,
  },
  {
    id: 'pricing-startup-scale',
    number: 46,
    title: 'Startup vs Scale Split',
    description: 'Dual-contrast pricing comparison juxtaposing a light Startup card with a dark Scale card.',
    variant: 'Contrast',
    tags: ['split', 'startup', 'scale', 'dark', 'contrast'],
    width: 'contained',
    component: PricingStartupScale,
    code: pricingStartupScaleCode,
  },
  {
    id: 'pricing-indie-minimal',
    number: 47,
    title: 'Minimal Two-Column Plans',
    description: 'Calm typographic pricing layout ideal for developer tools, plugins, and indie apps.',
    variant: 'Minimal',
    tags: ['minimal', 'indie', 'two-column', 'simple', 'developer'],
    width: 'contained',
    component: PricingIndieMinimal,
    code: pricingIndieMinimalCode,
  },
  {
    id: 'commerce-cart-summary',
    number: 48,
    title: 'Checkout Cart & Promo',
    description: 'Interactive order summary allowing quantity changes, item removal, and promo code apply.',
    variant: 'Interactive',
    tags: ['cart', 'checkout', 'promo', 'ecommerce', 'summary'],
    width: 'compact',
    component: CommerceCartSummary,
    code: commerceCartSummaryCode,
  },
  {
    id: 'commerce-invoice-receipt',
    number: 49,
    title: 'Invoice & Receipt Card',
    description: 'Clean printable billing statement with invoice number, itemized lines, tax, and status badge.',
    variant: 'Document',
    tags: ['invoice', 'receipt', 'billing', 'payment', 'table'],
    width: 'compact',
    component: CommerceInvoiceReceipt,
    code: commerceInvoiceReceiptCode,
  },
  {
    id: 'commerce-addon-selector',
    number: 50,
    title: 'Add-On Modules Configurator',
    description: 'Selectable add-on cards calculating a live subtotal bar for optional workspace upgrades.',
    variant: 'Interactive',
    tags: ['addons', 'configurator', 'modules', 'subtotal', 'upgrades'],
    width: 'contained',
    component: CommerceAddonSelector,
    code: commerceAddonSelectorCode,
  },
];
