import type { BlockEntry } from '@/components/Blocks/blockTypes';
import NotFound404 from '@/components/Blocks/ErrorPages/NotFound404';
import notFound404Code from '@/components/Blocks/ErrorPages/NotFound404.tsx?raw';
import InternalServerError500 from '@/components/Blocks/ErrorPages/InternalServerError500';
import internalServerError500Code from '@/components/Blocks/ErrorPages/InternalServerError500.tsx?raw';
import Forbidden403 from '@/components/Blocks/ErrorPages/Forbidden403';
import forbidden403Code from '@/components/Blocks/ErrorPages/Forbidden403.tsx?raw';
import Unauthorized401 from '@/components/Blocks/ErrorPages/Unauthorized401';
import unauthorized401Code from '@/components/Blocks/ErrorPages/Unauthorized401.tsx?raw';
import RequestTimeout408 from '@/components/Blocks/ErrorPages/RequestTimeout408';
import requestTimeout408Code from '@/components/Blocks/ErrorPages/RequestTimeout408.tsx?raw';
import Gone410 from '@/components/Blocks/ErrorPages/Gone410';
import gone410Code from '@/components/Blocks/ErrorPages/Gone410.tsx?raw';
import TooManyRequests429 from '@/components/Blocks/ErrorPages/TooManyRequests429';
import tooManyRequests429Code from '@/components/Blocks/ErrorPages/TooManyRequests429.tsx?raw';
import BadGateway502 from '@/components/Blocks/ErrorPages/BadGateway502';
import badGateway502Code from '@/components/Blocks/ErrorPages/BadGateway502.tsx?raw';
import UnderMaintenance503 from '@/components/Blocks/ErrorPages/UnderMaintenance503';
import underMaintenance503Code from '@/components/Blocks/ErrorPages/UnderMaintenance503.tsx?raw';
import GatewayTimeout504 from '@/components/Blocks/ErrorPages/GatewayTimeout504';
import gatewayTimeout504Code from '@/components/Blocks/ErrorPages/GatewayTimeout504.tsx?raw';

export const errorPagesBlocks: BlockEntry[] = [
  {
    id: 'error-404-search',
    number: 91,
    title: '404 Not Found — Search Hub',
    description: 'Split recovery page with inline quick search, suggested popular links, and back/home actions.',
    variant: 'Split',
    tags: ['404', 'not-found', 'search', 'links', 'recovery'],
    width: 'full',
    component: NotFound404,
    code: notFound404Code,
  },
  {
    id: 'error-500-diagnostic',
    number: 92,
    title: '500 Server Error — Diagnostics',
    description: 'Structured outage card with copyable incident ID, timestamp metadata, and retry trigger.',
    variant: 'Diagnostic',
    tags: ['500', 'server-error', 'incident', 'copy', 'diagnostic'],
    width: 'contained',
    component: InternalServerError500,
    code: internalServerError500Code,
  },
  {
    id: 'error-403-permissions',
    number: 93,
    title: '403 Forbidden — Access Matrix',
    description: 'Permission mismatch screen comparing current vs required roles with an access-request toggle.',
    variant: 'Table',
    tags: ['403', 'forbidden', 'permissions', 'roles', 'request'],
    width: 'contained',
    component: Forbidden403,
    code: forbidden403Code,
  },
  {
    id: 'error-401-reauth',
    number: 94,
    title: '401 Unauthorized — Session Gate',
    description: 'Inline session-expired lock screen featuring quick account confirmation and sign-in form.',
    variant: 'Auth',
    tags: ['401', 'unauthorized', 'session', 'signin', 'gate'],
    width: 'compact',
    component: Unauthorized401,
    code: unauthorized401Code,
  },
  {
    id: 'error-408-countdown',
    number: 95,
    title: '408 Timeout — Auto-Retry Ring',
    description: 'Connection timeout widget with live countdown progress ring, pause/resume, and manual retry.',
    variant: 'Interactive',
    tags: ['408', 'timeout', 'countdown', 'retry', 'ring'],
    width: 'compact',
    component: RequestTimeout408,
    code: requestTimeout408Code,
  },
  {
    id: 'error-410-archived',
    number: 96,
    title: '410 Gone — Archive Redirect',
    description: 'Sunset notice banner pointing readers from removed content to its recommended replacement.',
    variant: 'Editorial',
    tags: ['410', 'gone', 'archive', 'redirect', 'deprecated'],
    width: 'contained',
    component: Gone410,
    code: gone410Code,
  },
  {
    id: 'error-429-ratelimit',
    number: 97,
    title: '429 Rate Limited — Quota Meter',
    description: 'API throttle view displaying remaining quota bar, reset countdown, and plan upgrade button.',
    variant: 'Data',
    tags: ['429', 'rate-limit', 'quota', 'meter', 'api'],
    width: 'contained',
    component: TooManyRequests429,
    code: tooManyRequests429Code,
  },
  {
    id: 'error-502-topology',
    number: 98,
    title: '502 Bad Gateway — Node Status',
    description: 'Visual topology diagram illustrating Browser → Edge → Upstream health to pinpoint the failure.',
    variant: 'Diagram',
    tags: ['502', 'bad-gateway', 'diagram', 'nodes', 'upstream'],
    width: 'full',
    component: BadGateway502,
    code: badGateway502Code,
  },
  {
    id: 'error-503-maintenance',
    number: 99,
    title: '503 Maintenance — ETA & Updates',
    description: 'Scheduled maintenance page with step checklist, ETA window, and working email alert form.',
    variant: 'Schedule',
    tags: ['503', 'maintenance', 'eta', 'subscribe', 'schedule'],
    width: 'full',
    component: UnderMaintenance503,
    code: underMaintenance503Code,
  },
  {
    id: 'error-504-terminal',
    number: 100,
    title: '504 Gateway Timeout — Trace Log',
    description: 'Dark developer-focused error screen presenting a crisp HTTP trace snippet and copyable diagnostics.',
    variant: 'Dark',
    tags: ['504', 'gateway-timeout', 'terminal', 'trace', 'dark'],
    width: 'contained',
    component: GatewayTimeout504,
    code: gatewayTimeout504Code,
  },
];
