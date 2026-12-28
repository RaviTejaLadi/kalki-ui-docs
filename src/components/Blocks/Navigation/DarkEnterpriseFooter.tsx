import { Button } from 'kalki-ui';
import { ArrowRight, FileCheck2, Globe2, Lock, ShieldCheck, Layers } from 'lucide-react';

const FOOTER_COLUMNS = [
  {
    title: 'Platform',
    links: ['Edge Network', 'Security Controls', 'Observability', 'Global Routing', 'SLA Guarantees'],
  },
  {
    title: 'Solutions',
    links: ['Financial Services', 'Healthcare SaaS', 'Developer Tools', 'E-Commerce', 'Enterprise Migration'],
  },
  {
    title: 'Resources',
    links: ['Documentation', 'Trust Center', 'Status Page', 'Release Notes', 'Customer Stories'],
  },
  {
    title: 'Organization',
    links: ['About Us', 'Careers', 'Press Kit', 'Contact Sales', 'Legal & Privacy'],
  },
];

const COMPLIANCE_SEALS = [
  { code: 'SOC 2 Type II', note: 'Annual audit', icon: ShieldCheck },
  { code: 'ISO 27001', note: 'Certified', icon: FileCheck2 },
  { code: 'GDPR Ready', note: 'EU residency', icon: Globe2 },
  { code: 'HIPAA Eligible', note: 'BAA supported', icon: Lock },
];

const DarkEnterpriseFooter = () => {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-950 text-zinc-50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {/* Pre-Footer CTA Banner */}
        <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/90 p-6 sm:p-8 lg:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl"
          />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <p className="text-2xs font-semibold uppercase tracking-[0.14em] text-sky-400">
                Enterprise Readiness
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-[-0.03em] text-zinc-50 sm:text-3xl">
                Ready to standardize your global platform?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Dedicated solutions architects, private VPC peering, and 24/7 response SLAs tailored to regulated
                engineering organizations.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Button type="button" variant="primary" size="lg" rounded className="max-sm:w-full px-6">
                Schedule briefing
                <ArrowRight className="ml-2 size-4" aria-hidden="true" />
              </Button>
              <button
                type="button"
                className="inline-flex h-11 w-full items-center justify-center rounded-full border border-zinc-700 bg-zinc-950 px-6 text-sm font-medium text-zinc-100 transition-colors hover:border-zinc-600 hover:bg-zinc-800 sm:w-auto"
              >
                Explore trust center
              </button>
            </div>
          </div>
        </div>

        {/* Sitemap Columns */}
        <div className="mt-14 grid grid-cols-2 gap-8 sm:grid-cols-4 lg:grid-cols-12">
          <div className="col-span-2 sm:col-span-4 lg:col-span-4">
            <div className="inline-flex items-center gap-2 text-sm font-bold tracking-[-0.02em] text-zinc-50">
              <span className="flex size-8 items-center justify-center rounded-lg bg-zinc-100 text-zinc-950">
                <Layers className="size-4" aria-hidden="true" />
              </span>
              <span>Kestrel Cloud</span>
            </div>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-zinc-400 sm:text-sm">
              Mission-critical edge compute, observability, and compliance primitives engineered for zero-downtime
              enterprises.
            </p>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="col-span-1 lg:col-span-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-100">{col.title}</h3>
              <ul className="mt-3.5 space-y-2.5">
                {col.links.map((label) => (
                  <li key={label}>
                    <button
                      type="button"
                      className="text-left text-xs text-zinc-400 transition-colors hover:text-zinc-100"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Compliance Seals Row */}
        <div className="mt-12 grid grid-cols-2 gap-3 border-t border-zinc-800 pt-8 sm:grid-cols-4">
          {COMPLIANCE_SEALS.map((seal) => {
            const Icon = seal.icon;
            return (
              <div
                key={seal.code}
                className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900/60 px-3.5 py-3"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-zinc-100">{seal.code}</p>
                  <p className="truncate text-3xs text-zinc-400">{seal.note}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Legal Bottom Strip */}
        <div className="mt-8 flex flex-col gap-3 border-t border-zinc-800/80 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Kestrel Cloud Technologies Inc. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {['Privacy', 'Terms', 'Cookies', 'Vulnerability Disclosure'].map((item) => (
              <button key={item} type="button" className="transition-colors hover:text-zinc-200">
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default DarkEnterpriseFooter;
