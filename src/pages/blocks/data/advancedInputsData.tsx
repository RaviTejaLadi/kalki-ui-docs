import type { BlockEntry } from '@/components/Blocks/blockTypes';
import SecurePasswordCard from '@/components/Blocks/AdvancedInputs/SecurePasswordCard';
import SecurePasswordCardCode from '@/components/Blocks/AdvancedInputs/SecurePasswordCard.tsx?raw';
import PricingCalculatorInputs from '@/components/Blocks/AdvancedInputs/PricingCalculatorInputs';
import PricingCalculatorInputsCode from '@/components/Blocks/AdvancedInputs/PricingCalculatorInputs.tsx?raw';
import InternationalPhoneForm from '@/components/Blocks/AdvancedInputs/InternationalPhoneForm';
import InternationalPhoneFormCode from '@/components/Blocks/AdvancedInputs/InternationalPhoneForm.tsx?raw';
import TwoFactorPinPanel from '@/components/Blocks/AdvancedInputs/TwoFactorPinPanel';
import TwoFactorPinPanelCode from '@/components/Blocks/AdvancedInputs/TwoFactorPinPanel.tsx?raw';
import LicenseKeyActivation from '@/components/Blocks/AdvancedInputs/LicenseKeyActivation';
import LicenseKeyActivationCode from '@/components/Blocks/AdvancedInputs/LicenseKeyActivation.tsx?raw';
import WebhookJsonConsole from '@/components/Blocks/AdvancedInputs/WebhookJsonConsole';
import WebhookJsonConsoleCode from '@/components/Blocks/AdvancedInputs/WebhookJsonConsole.tsx?raw';
import ResumeUploadFormCard from '@/components/Blocks/AdvancedInputs/ResumeUploadFormCard';
import ResumeUploadFormCardCode from '@/components/Blocks/AdvancedInputs/ResumeUploadFormCard.tsx?raw';
import CustomerReviewComposer from '@/components/Blocks/AdvancedInputs/CustomerReviewComposer';
import CustomerReviewComposerCode from '@/components/Blocks/AdvancedInputs/CustomerReviewComposer.tsx?raw';
import EcommercePriceFacet from '@/components/Blocks/AdvancedInputs/EcommercePriceFacet';
import EcommercePriceFacetCode from '@/components/Blocks/AdvancedInputs/EcommercePriceFacet.tsx?raw';
import AnalyticsPeriodToolbar from '@/components/Blocks/AdvancedInputs/AnalyticsPeriodToolbar';
import AnalyticsPeriodToolbarCode from '@/components/Blocks/AdvancedInputs/AnalyticsPeriodToolbar.tsx?raw';

export const advancedInputsBlocks: BlockEntry[] = [
  {
    id: 'input-secure-password',
    number: 131,
    title: "Password Policy & Strength Card",
    description: "PasswordInput paired with live strength meter and policy progress check.",
    variant: "Form",
    tags: ["password-input","security","auth"],
    width: 'full',
    component: SecurePasswordCard,
    code: SecurePasswordCardCode,
  },
  {
    id: 'input-pricing-calc',
    number: 132,
    title: "Interactive Seat & Price Estimator",
    description: "Combine NumberInput, RangeSlider, and NumberFormatter for real-time billing quotes.",
    variant: "Interactive",
    tags: ["number-input","range-slider","number-formatter"],
    width: 'full',
    component: PricingCalculatorInputs,
    code: PricingCalculatorInputsCode,
  },
  {
    id: 'input-intl-phone',
    number: 133,
    title: "International SMS Signup Form",
    description: "Country dial-code PhoneInput card for SMS notifications or support callbacks.",
    variant: "Form",
    tags: ["phone-input","sms","international"],
    width: 'full',
    component: InternationalPhoneForm,
    code: InternationalPhoneFormCode,
  },
  {
    id: 'input-2fa-pin',
    number: 134,
    title: "2FA Verification Code Card",
    description: "Single-input OTP PinInput styled cleanly as slots with autofill and completion state.",
    variant: "Interactive",
    tags: ["pin-input","otp","2fa"],
    width: 'full',
    component: TwoFactorPinPanel,
    code: TwoFactorPinPanelCode,
  },
  {
    id: 'input-license-mask',
    number: 135,
    title: "Product License Key Activation",
    description: "Pattern-formatted MaskInput paired with CopyButton for software licensing screens.",
    variant: "Form",
    tags: ["mask-input","license","copy-button"],
    width: 'full',
    component: LicenseKeyActivation,
    code: LicenseKeyActivationCode,
  },
  {
    id: 'input-webhook-json',
    number: 136,
    title: "Webhook Payload JSON Editor",
    description: "Monospaced JsonInput with live syntax validation and one-click clipboard export.",
    variant: "Developer",
    tags: ["json-input","webhook","copy-button"],
    width: 'full',
    component: WebhookJsonConsole,
    code: WebhookJsonConsoleCode,
  },
  {
    id: 'input-resume-file',
    number: 137,
    title: "Candidate Application File Card",
    description: "Clean FileInput acceptance card for recruiting portals and submission forms.",
    variant: "Form",
    tags: ["file-input","careers","upload"],
    width: 'full',
    component: ResumeUploadFormCard,
    code: ResumeUploadFormCardCode,
  },
  {
    id: 'input-review-composer',
    number: 138,
    title: "Star Rating Review Composer",
    description: "Interactive half-star Rating control paired with review Textarea and live score.",
    variant: "Interactive",
    tags: ["rating","textarea","reviews"],
    width: 'full',
    component: CustomerReviewComposer,
    code: CustomerReviewComposerCode,
  },
  {
    id: 'input-price-facet',
    number: 139,
    title: "Storefront Filter Facet Panel",
    description: "Dual-thumb RangeSlider combined with multi-select ChipGroup filters.",
    variant: "Commerce",
    tags: ["range-slider","chip","filters"],
    width: 'full',
    component: EcommercePriceFacet,
    code: EcommercePriceFacetCode,
  },
  {
    id: 'input-period-toolbar',
    number: 140,
    title: "Segmented Analytics Filter Bar",
    description: "Responsive header combining SegmentedControl range picker with status ChipGroup.",
    variant: "Toolbar",
    tags: ["segmented-control","chip","analytics"],
    width: 'full',
    component: AnalyticsPeriodToolbar,
    code: AnalyticsPeriodToolbarCode,
  },
];
