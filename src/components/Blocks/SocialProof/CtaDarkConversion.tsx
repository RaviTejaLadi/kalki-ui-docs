import { useState } from 'react';
import { ArrowRight, Check, Lock, ShieldCheck, Zap } from 'lucide-react';

const CHECKLIST = [
  'Zero lock-in — full source ownership',
  'SOC 2 Type II & GDPR aligned defaults',
  'WCAG AA contrast in light & dark mode',
  'Priority engineering Slack channel',
];

export default function CtaDarkConversion() {
  const [launched, setLaunched] = useState(false);

  return (
    <div className="mx-auto w-full max-w-5xl">
      <div className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950 p-7 text-zinc-50 shadow-2xl sm:p-10 lg:p-12">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-25 blur-3xl"
          style={{ background: 'radial-gradient(circle, #38bdf8 0%, transparent 70%)' }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, #34d399 0%, transparent 70%)' }}
          aria-hidden="true"
        />

        <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-[11px] font-semibold text-emerald-300">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                99.99% Uptime SLA
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1 text-[11px] font-medium text-zinc-300">
                <Zap className="h-3 w-3 text-sky-400" aria-hidden="true" />
                Production ready
              </span>
            </div>

            <h2 className="mt-5 text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
              Ship your next product faster without sacrificing polish.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400">
              Replace fragile ad-hoc UI code with hardened, theme-safe blocks trusted by high-velocity engineering
              teams. Go from concept to live deployment today.
            </p>

            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {CHECKLIST.map((item) => (
                <li key={item} className="flex items-center gap-2 text-xs text-zinc-200">
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
                    <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/80 p-6 backdrop-blur lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              Ready to deploy
            </p>
            <p className="mt-1.5 text-lg font-semibold text-white">Launch your workspace in 60 seconds</p>
            <p className="mt-1 text-xs leading-relaxed text-zinc-400">
              Start free with full component access. Invite teammates whenever you are ready to collaborate.
            </p>

            <div className="mt-6 space-y-2.5">
              <button
                type="button"
                onClick={() => setLaunched(true)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-zinc-50 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-sm transition-colors hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-900"
              >
                {launched ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                    Launch sequence started
                  </>
                ) : (
                  <>
                    Get started now
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>

              <p className="flex items-center justify-center gap-1.5 text-[11px] text-zinc-400" role="status">
                <Lock className="h-3 w-3" aria-hidden="true" />
                {launched
                  ? 'Sandbox environment provisioning...'
                  : 'No credit card required · Cancel anytime'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
