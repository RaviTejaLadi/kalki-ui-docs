import type { BlockEntry } from '@/components/Blocks/blockTypes';
import EventTicketQrCard from '@/components/Blocks/DataTelemetry/EventTicketQrCard';
import EventTicketQrCardCode from '@/components/Blocks/DataTelemetry/EventTicketQrCard.tsx?raw';
import TotpEnrollmentPanel from '@/components/Blocks/DataTelemetry/TotpEnrollmentPanel';
import TotpEnrollmentPanelCode from '@/components/Blocks/DataTelemetry/TotpEnrollmentPanel.tsx?raw';
import ExecutiveStatMatrix from '@/components/Blocks/DataTelemetry/ExecutiveStatMatrix';
import ExecutiveStatMatrixCode from '@/components/Blocks/DataTelemetry/ExecutiveStatMatrix.tsx?raw';
import LiveMetricsTickerCard from '@/components/Blocks/DataTelemetry/LiveMetricsTickerCard';
import LiveMetricsTickerCardCode from '@/components/Blocks/DataTelemetry/LiveMetricsTickerCard.tsx?raw';
import StorageRingDashboard from '@/components/Blocks/DataTelemetry/StorageRingDashboard';
import StorageRingDashboardCode from '@/components/Blocks/DataTelemetry/StorageRingDashboard.tsx?raw';
import WebVitalsSemiGauge from '@/components/Blocks/DataTelemetry/WebVitalsSemiGauge';
import WebVitalsSemiGaugeCode from '@/components/Blocks/DataTelemetry/WebVitalsSemiGauge.tsx?raw';
import MultiTierQuotaBar from '@/components/Blocks/DataTelemetry/MultiTierQuotaBar';
import MultiTierQuotaBarCode from '@/components/Blocks/DataTelemetry/MultiTierQuotaBar.tsx?raw';
import DeploymentAuditTimeline from '@/components/Blocks/DataTelemetry/DeploymentAuditTimeline';
import DeploymentAuditTimelineCode from '@/components/Blocks/DataTelemetry/DeploymentAuditTimeline.tsx?raw';
import OnCallTeamRoster from '@/components/Blocks/DataTelemetry/OnCallTeamRoster';
import OnCallTeamRosterCode from '@/components/Blocks/DataTelemetry/OnCallTeamRoster.tsx?raw';
import LiveServicesPulseGrid from '@/components/Blocks/DataTelemetry/LiveServicesPulseGrid';
import LiveServicesPulseGridCode from '@/components/Blocks/DataTelemetry/LiveServicesPulseGrid.tsx?raw';

export const dataTelemetryBlocks: BlockEntry[] = [
  {
    id: 'data-event-qr',
    number: 161,
    title: "Conference Pass QR Ticket",
    description: "Scannable pure-TS QRCode badge paired with venue info and ticket ID copy.",
    variant: "Data",
    tags: ["qr-code","ticket","copy-button"],
    width: 'full',
    component: EventTicketQrCard,
    code: EventTicketQrCardCode,
  },
  {
    id: 'data-totp-setup',
    number: 162,
    title: "Authenticator App QR Setup",
    description: "Enroll 2FA cleanly combining otpauth QRCode with PinInput verification slot.",
    variant: "Security",
    tags: ["qr-code","pin-input","2fa"],
    width: 'full',
    component: TotpEnrollmentPanel,
    code: TotpEnrollmentPanelCode,
  },
  {
    id: 'data-stat-matrix',
    number: 163,
    title: "Three-Column Executive KPIs",
    description: "Equal-width SimpleGrid pairing compound Stat cards with RollingNumber counters.",
    variant: "Metrics",
    tags: ["stat","rolling-number","simple-grid"],
    width: 'full',
    component: ExecutiveStatMatrix,
    code: ExecutiveStatMatrixCode,
  },
  {
    id: 'data-rolling-switcher',
    number: 164,
    title: "Period-Switched Rolling Totals",
    description: "Toggle Weekly/Monthly/Annual intervals to animate RollingNumber and NumberFormatter.",
    variant: "Interactive",
    tags: ["rolling-number","segmented-control","number-formatter"],
    width: 'full',
    component: LiveMetricsTickerCard,
    code: LiveMetricsTickerCardCode,
  },
  {
    id: 'data-ring-dashboard',
    number: 165,
    title: "Multi-Section Ring Storage Card",
    description: "Circular SVG RingProgress breakdown paired with clean capacity legend rows.",
    variant: "Data",
    tags: ["ring-progress","storage","dashboard"],
    width: 'full',
    component: StorageRingDashboard,
    code: StorageRingDashboardCode,
  },
  {
    id: 'data-semi-vitals',
    number: 166,
    title: "Core Web Vitals Score Arch",
    description: "180° SemiCircleProgress gauge displaying Lighthouse performance benchmarks.",
    variant: "Data",
    tags: ["semi-circle-progress","performance","badge"],
    width: 'full',
    component: WebVitalsSemiGauge,
    code: WebVitalsSemiGaugeCode,
  },
  {
    id: 'data-quota-bar',
    number: 167,
    title: "Stacked Workspace Quota Meter",
    description: "Compound Progress.Root with labeled sections and upgrade action bar.",
    variant: "Data",
    tags: ["progress","quota","stacked"],
    width: 'full',
    component: MultiTierQuotaBar,
    code: MultiTierQuotaBarCode,
  },
  {
    id: 'data-deploy-timeline',
    number: 168,
    title: "Release Pipeline Timeline",
    description: "Vertical Timeline tracking build stages with commit hash CopyButton.",
    variant: "DevOps",
    tags: ["timeline","deploy","copy-button"],
    width: 'full',
    component: DeploymentAuditTimeline,
    code: DeploymentAuditTimelineCode,
  },
  {
    id: 'data-oncall-roster',
    number: 169,
    title: "On-Call Engineers Roster",
    description: "Team identity list pairing Persona presence dots with live Indicator badges.",
    variant: "Directory",
    tags: ["persona","indicator","team"],
    width: 'full',
    component: OnCallTeamRoster,
    code: OnCallTeamRosterCode,
  },
  {
    id: 'data-pulse-grid',
    number: 170,
    title: "Service Health Pulse Grid",
    description: "Operational cards decorated with animated Indicator status dots.",
    variant: "Monitor",
    tags: ["indicator","stat","monitor"],
    width: 'full',
    component: LiveServicesPulseGrid,
    code: LiveServicesPulseGridCode,
  },
];
