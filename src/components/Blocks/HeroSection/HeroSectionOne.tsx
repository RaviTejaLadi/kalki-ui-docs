import { useState } from 'react';
import { Badge, Button, Heading, Paragraph } from 'kalki-ui';
import { ArrowRight, Check, Play, Sparkles } from 'lucide-react';

const PARTNER_LOGOS = [
  {
    name: 'Meridian',
    icon: (
      <svg className="size-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2L21 7V17L12 22L3 17V7L12 2Z" stroke="currentColor" strokeWidth="1.8" />
        <path d="M12 7L17 10V14L12 17L7 14V10L12 7Z" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: 'Northstar',
    icon: (
      <svg className="size-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: 'Kestrel',
    icon: (
      <svg className="size-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="8" height="18" rx="2" fill="currentColor" />
        <circle cx="17" cy="8" r="4" stroke="currentColor" strokeWidth="1.8" />
        <rect x="13" y="14" width="8" height="7" rx="2" fill="currentColor" fillOpacity="0.45" />
      </svg>
    ),
  },
  {
    name: 'Vellum',
    icon: (
      <svg className="size-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 6H20L15 18H9L4 6Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M9 11H15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'Halcyon',
    icon: (
      <svg className="size-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="9" cy="12" r="5" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="15" cy="12" r="5" fill="currentColor" fillOpacity="0.35" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
  },
];

const HeroSectionOne = () => {
  const [statusNote, setStatusNote] = useState<string | null>(null);

  return (
    <section className="relative overflow-hidden bg-background text-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_-12%,rgba(0,113,227,0.14),transparent_68%)] dark:bg-[radial-gradient(ellipse_75%_55%_at_50%_-12%,rgba(10,132,255,0.22),transparent_68%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40 dark:opacity-25"
        style={{
          backgroundImage: 'radial-gradient(hsl(var(--border)) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative mx-auto max-w-5xl px-4 py-16 text-center sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <button
          type="button"
          onClick={() => setStatusNote('Viewing release notes for Kalki 3.2 adaptive tokens.')}
          className="group mb-7 inline-flex max-w-full items-center gap-2 rounded-full border border-border/90 bg-card/90 py-1 pl-1.5 pr-3.5 text-xs font-medium text-foreground shadow-sm backdrop-blur-sm transition-colors hover:border-blue-500/40 hover:bg-card"
        >
          <Badge variant="primary" size="sm" pill className="shrink-0">
            <Sparkles className="mr-1 size-3" aria-hidden="true" />
            New
          </Badge>
          <span className="truncate">Kalki 3.2 introduces adaptive surface tokens</span>
          <ArrowRight
            className="size-3.5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground"
            aria-hidden="true"
          />
        </button>

        <Heading
          as="h1"
          className="mx-auto max-w-4xl text-[2.25rem] font-bold leading-[1.06] tracking-[-0.04em] text-foreground sm:text-[3.1rem] lg:text-[3.75rem]"
        >
          Craft software teams ship with quiet precision
        </Heading>

        <Paragraph className="mx-auto mt-5 max-w-2xl text-md leading-relaxed text-muted-foreground sm:text-lg">
          Unify planning, design review, and release telemetry in a single calm workspace built for high-velocity SaaS
          organizations—fast on day one and resilient at enterprise scale.
        </Paragraph>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            type="button"
            variant="primary"
            size="lg"
            rounded
            className="max-sm:w-full px-6"
            onClick={() => setStatusNote('Sandbox workspace initialized for quick exploration.')}
          >
            Start building free
            <ArrowRight className="ml-2 size-4" aria-hidden="true" />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="lg"
            rounded
            className="max-sm:w-full px-6"
            onClick={() => setStatusNote('Interactive 2-minute walkthrough queued.')}
          >
            <Play className="mr-2 size-3.5 fill-current" aria-hidden="true" />
            Watch 2-min tour
          </Button>
        </div>

        <div className="mt-4 flex min-h-[1.5rem] items-center justify-center">
          {statusNote ? (
            <p
              role="status"
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300"
            >
              <Check className="size-3.5 shrink-0" aria-hidden="true" />
              {statusNote}
            </p>
          ) : (
            <p className="text-xs text-muted-foreground">No credit card required · SOC 2 Type II certified</p>
          )}
        </div>

        <div className="mt-14 border-t border-border/80 pt-10">
          <p className="text-2xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Trusted by product engineering teams at
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-5 sm:gap-x-12">
            {PARTNER_LOGOS.map((logo) => (
              <div
                key={logo.name}
                className="inline-flex items-center gap-2 text-muted-foreground/80 transition-colors hover:text-foreground"
              >
                {logo.icon}
                <span className="text-sm font-semibold tracking-[-0.02em]">{logo.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSectionOne;
