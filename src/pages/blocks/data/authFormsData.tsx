import type { BlockEntry } from '@/components/Blocks/blockTypes';
import AuthSignInMinimal from '@/components/Blocks/AuthForms/AuthSignInMinimal';
import AuthSignInMinimalCode from '@/components/Blocks/AuthForms/AuthSignInMinimal.tsx?raw';
import AuthSplitSignUp from '@/components/Blocks/AuthForms/AuthSplitSignUp';
import AuthSplitSignUpCode from '@/components/Blocks/AuthForms/AuthSplitSignUp.tsx?raw';
import AuthMagicLink from '@/components/Blocks/AuthForms/AuthMagicLink';
import AuthMagicLinkCode from '@/components/Blocks/AuthForms/AuthMagicLink.tsx?raw';
import AuthOtpVerify from '@/components/Blocks/AuthForms/AuthOtpVerify';
import AuthOtpVerifyCode from '@/components/Blocks/AuthForms/AuthOtpVerify.tsx?raw';
import AuthForgotPassword from '@/components/Blocks/AuthForms/AuthForgotPassword';
import AuthForgotPasswordCode from '@/components/Blocks/AuthForms/AuthForgotPassword.tsx?raw';
import FormContactSales from '@/components/Blocks/AuthForms/FormContactSales';
import FormContactSalesCode from '@/components/Blocks/AuthForms/FormContactSales.tsx?raw';
import FormOnboardingWizard from '@/components/Blocks/AuthForms/FormOnboardingWizard';
import FormOnboardingWizardCode from '@/components/Blocks/AuthForms/FormOnboardingWizard.tsx?raw';
import FormAccountSettings from '@/components/Blocks/AuthForms/FormAccountSettings';
import FormAccountSettingsCode from '@/components/Blocks/AuthForms/FormAccountSettings.tsx?raw';
import FormTeamInvite from '@/components/Blocks/AuthForms/FormTeamInvite';
import FormTeamInviteCode from '@/components/Blocks/AuthForms/FormTeamInvite.tsx?raw';
import FormFeedbackReport from '@/components/Blocks/AuthForms/FormFeedbackReport';
import FormFeedbackReportCode from '@/components/Blocks/AuthForms/FormFeedbackReport.tsx?raw';

export const authFormsBlocks: BlockEntry[] = [
  {
    id: 'auth-signin-minimal',
    number: 61,
    title: 'Minimal Sign-In Card',
    description: 'Clean login form with OAuth buttons, password visibility toggle, and remember-me control.',
    variant: 'Compact',
    tags: ['login', 'signin', 'auth', 'password', 'oauth'],
    width: 'compact',
    component: AuthSignInMinimal,
    code: AuthSignInMinimalCode,
  },
  {
    id: 'auth-split-signup',
    number: 62,
    title: 'Split Branded Sign-Up',
    description: 'Two-column registration screen pairing a curated brand panel with a complete signup form.',
    variant: 'Split',
    tags: ['signup', 'register', 'auth', 'split', 'branded'],
    width: 'contained',
    component: AuthSplitSignUp,
    code: AuthSplitSignUpCode,
  },
  {
    id: 'auth-magic-link',
    number: 63,
    title: 'Magic Link Passwordless',
    description: 'Single-field email auth card that transitions cleanly into an interactive inbox-sent state.',
    variant: 'Interactive',
    tags: ['magic-link', 'passwordless', 'email', 'auth', 'signin'],
    width: 'compact',
    component: AuthMagicLink,
    code: AuthMagicLinkCode,
  },
  {
    id: 'auth-otp-verify',
    number: 64,
    title: 'Six-Digit OTP Verification',
    description: 'Auto-advancing 2FA code input boxes with paste support, error validation, and resend timer.',
    variant: 'Interactive',
    tags: ['otp', '2fa', 'verification', 'security', 'code'],
    width: 'compact',
    component: AuthOtpVerify,
    code: AuthOtpVerifyCode,
  },
  {
    id: 'auth-forgot-password',
    number: 65,
    title: 'Password Reset Flow',
    description: 'Recovery request screen with helpful hint text, instant success banner, and return link.',
    variant: 'Form',
    tags: ['password', 'reset', 'recovery', 'auth', 'email'],
    width: 'compact',
    component: AuthForgotPassword,
    code: AuthForgotPasswordCode,
  },
  {
    id: 'form-contact-sales',
    number: 66,
    title: 'Contact Sales Split Form',
    description: 'Two-column inquiry layout pairing office/SLA metadata with a structured contact form.',
    variant: 'Split',
    tags: ['contact', 'sales', 'form', 'inquiry', 'enterprise'],
    width: 'contained',
    component: FormContactSales,
    code: FormContactSalesCode,
  },
  {
    id: 'form-onboarding-wizard',
    number: 67,
    title: 'Multi-Step Onboarding Wizard',
    description: 'Interactive 3-step workspace setup wizard with progress indicator, validation, and finish view.',
    variant: 'Interactive',
    tags: ['onboarding', 'wizard', 'steps', 'setup', 'workspace'],
    width: 'contained',
    component: FormOnboardingWizard,
    code: FormOnboardingWizardCode,
  },
  {
    id: 'form-account-settings',
    number: 68,
    title: 'Notification Settings Panel',
    description: 'Grouped macOS-style preference switches for email alerts, digests, and security notices.',
    variant: 'Settings',
    tags: ['settings', 'preferences', 'notifications', 'switches', 'account'],
    width: 'contained',
    component: FormAccountSettings,
    code: FormAccountSettingsCode,
  },
  {
    id: 'form-team-invite',
    number: 69,
    title: 'Team Invite & Role Form',
    description: 'Interactive collaborator invite card allowing email entry, role dropdown, and pending list.',
    variant: 'Interactive',
    tags: ['invite', 'team', 'roles', 'dropdown', 'members'],
    width: 'contained',
    component: FormTeamInvite,
    code: FormTeamInviteCode,
  },
  {
    id: 'form-feedback-report',
    number: 70,
    title: 'Feedback & Bug Report Form',
    description: 'Issue submission card with category chips, severity selector, description field, and confirmation.',
    variant: 'Form',
    tags: ['feedback', 'bug', 'report', 'support', 'form'],
    width: 'compact',
    component: FormFeedbackReport,
    code: FormFeedbackReportCode,
  },
];
