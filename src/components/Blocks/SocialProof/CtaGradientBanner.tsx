import { useState } from 'react';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { Badge, Button } from 'kalki-ui';

export default function CtaGradientBanner() {
  const [action, setAction] = useState<'trial' | 'demo' | null>(null);

  return (
    <section className="w-full bg-background px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-border bg-card px-6 py-14 text-center shadow-lg sm:px-12 sm:py-20">
        {/* Soft radial glows */}
        <div
          className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
          style={{
            background:
              'radial-gradient(ellipse at center, var(--primary) 0%, #7c3aed 45%, transparent 72%)',
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-28 right-1/4 h-56 w-72 rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, #06b6d4 0%, transparent 70%)' }}
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-2xl">
          <Badge variant="primary" pill size="sm">
            <Sparkles className="mr-1 h-3 w-3" aria-hidden="true" />
            Ready to ship faster
          </Badge>

          <h2 className="mt-5 text-balance text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-4xl">
            Turn your next release into your sharpest product launch yet
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-md">
            Start building with production-grade, accessible UI blocks crafted for light and dark mode. No credit card
            required, live in minutes.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              type="button"
              variant={action === 'trial' ? 'success' : 'primary'}
              size="lg"
              onClick={() => setAction('trial')}
            >
              {action === 'trial' ? (
                <>
                  <Check className="mr-1.5 h-4 w-4" aria-hidden="true" />
                  Workspace created
                </>
              ) : (
                <>
                  Start free today
                  <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                </>
              )}
            </Button>

            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={() => setAction('demo')}
            >
              {action === 'demo' ? 'Demo queued' : 'Explore live demo'}
            </Button>
          </div>

          <p className="mt-5 text-xs text-muted-foreground" role="status">
            {action === 'trial'
              ? 'Your sandbox workspace is ready to configure.'
              : action === 'demo'
                ? 'Interactive tour link ready for your team.'
                : 'Free forever for solo builders · Upgrade whenever your team grows'}
          </p>
        </div>
      </div>
    </section>
  );
}
