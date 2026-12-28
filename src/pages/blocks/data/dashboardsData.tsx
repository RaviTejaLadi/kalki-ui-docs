import type { BlockEntry } from '@/components/Blocks/blockTypes';
import DashKpiStrip from '@/components/Blocks/Dashboards/DashKpiStrip';
import DashKpiStripCode from '@/components/Blocks/Dashboards/DashKpiStrip.tsx?raw';
import DashRevenueChart from '@/components/Blocks/Dashboards/DashRevenueChart';
import DashRevenueChartCode from '@/components/Blocks/Dashboards/DashRevenueChart.tsx?raw';
import DashMembersTable from '@/components/Blocks/Dashboards/DashMembersTable';
import DashMembersTableCode from '@/components/Blocks/Dashboards/DashMembersTable.tsx?raw';
import DashSystemStatus from '@/components/Blocks/Dashboards/DashSystemStatus';
import DashSystemStatusCode from '@/components/Blocks/Dashboards/DashSystemStatus.tsx?raw';
import DashActivityFeed from '@/components/Blocks/Dashboards/DashActivityFeed';
import DashActivityFeedCode from '@/components/Blocks/Dashboards/DashActivityFeed.tsx?raw';
import DashKanbanMini from '@/components/Blocks/Dashboards/DashKanbanMini';
import DashKanbanMiniCode from '@/components/Blocks/Dashboards/DashKanbanMini.tsx?raw';
import DashUsageBreakdown from '@/components/Blocks/Dashboards/DashUsageBreakdown';
import DashUsageBreakdownCode from '@/components/Blocks/Dashboards/DashUsageBreakdown.tsx?raw';
import DashDeployPipeline from '@/components/Blocks/Dashboards/DashDeployPipeline';
import DashDeployPipelineCode from '@/components/Blocks/Dashboards/DashDeployPipeline.tsx?raw';
import DashNotificationInbox from '@/components/Blocks/Dashboards/DashNotificationInbox';
import DashNotificationInboxCode from '@/components/Blocks/Dashboards/DashNotificationInbox.tsx?raw';
import DashFinanceWallet from '@/components/Blocks/Dashboards/DashFinanceWallet';
import DashFinanceWalletCode from '@/components/Blocks/Dashboards/DashFinanceWallet.tsx?raw';

export const dashboardsBlocks: BlockEntry[] = [
  {
    id: 'dash-kpi-strip',
    number: 71,
    title: 'Four-Card KPI Stat Strip',
    description: 'Compact analytics row pairing headline metrics, delta badges, and micro SVG sparklines.',
    variant: 'Metrics',
    tags: ['kpi', 'stats', 'sparkline', 'dashboard', 'trends'],
    width: 'full',
    component: DashKpiStrip,
    code: DashKpiStripCode,
  },
  {
    id: 'dash-revenue-chart',
    number: 72,
    title: 'Interactive Revenue Chart',
    description: 'Responsive bar chart card with 7D / 30D / 12M period switching and hover value tooltips.',
    variant: 'Chart',
    tags: ['chart', 'revenue', 'analytics', 'bars', 'interactive'],
    width: 'contained',
    component: DashRevenueChart,
    code: DashRevenueChartCode,
  },
  {
    id: 'dash-members-table',
    number: 73,
    title: 'Searchable Members Table',
    description: 'Filterable team directory table built with Kalki UI Table, role filters, and status badges.',
    variant: 'Table',
    tags: ['table', 'members', 'search', 'filter', 'directory'],
    width: 'contained',
    component: DashMembersTable,
    code: DashMembersTableCode,
  },
  {
    id: 'dash-system-status',
    number: 74,
    title: 'Uptime Status Monitor',
    description: 'Service health board with 30-day uptime bar histories, latency readouts, and overall status.',
    variant: 'Monitor',
    tags: ['status', 'uptime', 'health', 'services', 'latency'],
    width: 'contained',
    component: DashSystemStatus,
    code: DashSystemStatusCode,
  },
  {
    id: 'dash-activity-feed',
    number: 75,
    title: 'Recent Activity Audit Log',
    description: 'Chronological workspace feed combining avatar markers, action summaries, and category filter.',
    variant: 'Feed',
    tags: ['activity', 'audit', 'log', 'timeline', 'events'],
    width: 'contained',
    component: DashActivityFeed,
    code: DashActivityFeedCode,
  },
  {
    id: 'dash-kanban-mini',
    number: 76,
    title: 'Mini Project Kanban Board',
    description: 'Three-column sprint board showing Backlog, In Progress, and Done cards with quick move action.',
    variant: 'Board',
    tags: ['kanban', 'board', 'tasks', 'sprint', 'workflow'],
    width: 'full',
    component: DashKanbanMini,
    code: DashKanbanMiniCode,
  },
  {
    id: 'dash-usage-breakdown',
    number: 77,
    title: 'Resource Quota Breakdown',
    description: 'Compute, bandwidth, storage, and build-minute progress meters with plan upgrade callout.',
    variant: 'Data',
    tags: ['usage', 'quota', 'meters', 'billing', 'resources'],
    width: 'contained',
    component: DashUsageBreakdown,
    code: DashUsageBreakdownCode,
  },
  {
    id: 'dash-deploy-pipeline',
    number: 78,
    title: 'Deployment Pipeline Card',
    description: 'CI/CD build history listing commit hashes, branches, durations, and live status badges.',
    variant: 'DevOps',
    tags: ['deploy', 'ci-cd', 'pipeline', 'builds', 'commits'],
    width: 'contained',
    component: DashDeployPipeline,
    code: DashDeployPipelineCode,
  },
  {
    id: 'dash-notification-inbox',
    number: 79,
    title: 'Interactive Notification Inbox',
    description: 'Compact inbox panel with All/Unread tabs, dot indicators, and one-click mark-all-read.',
    variant: 'Interactive',
    tags: ['notifications', 'inbox', 'unread', 'tabs', 'alerts'],
    width: 'compact',
    component: DashNotificationInbox,
    code: DashNotificationInboxCode,
  },
  {
    id: 'dash-finance-wallet',
    number: 80,
    title: 'Balance & Quick Transfer',
    description: 'Fintech wallet overview displaying available balance, recent payouts, and quick send UI.',
    variant: 'Fintech',
    tags: ['wallet', 'finance', 'balance', 'transfer', 'payouts'],
    width: 'contained',
    component: DashFinanceWallet,
    code: DashFinanceWalletCode,
  },
];
