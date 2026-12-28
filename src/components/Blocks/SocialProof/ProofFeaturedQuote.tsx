import { ArrowUpRight, Layers, Quote } from 'lucide-react';
import { Avatar, AvatarFallback, Badge } from 'kalki-ui';

export default function ProofFeaturedQuote() {
  return (
    <section className="w-full bg-background px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-4xl text-center">
        {/* Company mark */}
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 shadow-sm">
          <span className="flex h-5 w-5 items-center justify-center rounded-md bg-foreground text-background">
            <Layers className="h-3 w-3" aria-hidden="true" />
          </span>
          <span className="text-xs font-bold tracking-tight text-foreground">Meridian Systems</span>
          <span className="h-3 w-px bg-border" aria-hidden="true" />
          <Badge variant="outline" size="sm" pill>
            Series C Fintech
          </Badge>
        </div>

        <div className="mx-auto mt-8 flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <Quote className="h-4 w-4" aria-hidden="true" />
        </div>

        <blockquote className="mt-6 text-balance text-2xl font-semibold leading-[1.35] tracking-[-0.03em] text-foreground sm:text-3xl lg:text-[2.15rem]">
          &ldquo;Standardizing on a single accessible component architecture saved our six product squads over 400
          engineering hours in Q1 — and our customer onboarding conversion climbed immediately.&rdquo;
        </blockquote>

        {/* Attribution */}
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <Avatar size="md" shape="circle">
            <AvatarFallback className="bg-primary text-primary-foreground">HN</AvatarFallback>
          </Avatar>
          <div className="text-center sm:text-left">
            <p className="text-sm font-semibold text-foreground">Hannah Nguyen</p>
            <p className="text-xs text-muted-foreground">SVP of Product Engineering, Meridian Systems</p>
          </div>
        </div>

        {/* Impact stat band */}
        <div className="mx-auto mt-10 grid max-w-2xl grid-cols-1 divide-y divide-border rounded-2xl border border-border bg-card shadow-sm sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="px-6 py-5">
            <p className="text-2xl font-bold tracking-tight tabular-nums text-foreground">420 hrs</p>
            <p className="mt-1 text-[11px] text-muted-foreground">UI engineering time saved</p>
          </div>
          <div className="px-6 py-5">
            <p className="text-2xl font-bold tracking-tight tabular-nums text-success">+31%</p>
            <p className="mt-1 text-[11px] text-muted-foreground">Trial-to-paid conversion</p>
          </div>
          <div className="flex flex-col items-center justify-center px-6 py-5">
            <p className="text-2xl font-bold tracking-tight tabular-nums text-foreground">6 squads</p>
            <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-primary">
              Unified in 3 weeks
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
