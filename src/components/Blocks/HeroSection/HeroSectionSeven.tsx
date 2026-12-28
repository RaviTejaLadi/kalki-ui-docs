import { useState } from 'react';
import { Avatar, AvatarFallback, Badge, Button, Heading, Paragraph } from 'kalki-ui';
import { ArrowRight, Check, CheckCircle2, Palette, Shield, Sparkles, TrendingUp } from 'lucide-react';

const ACCENT_SWATCHES = [
  { id: 'blue', label: 'Cobalt', barClass: 'bg-blue-500', textClass: 'text-blue-600 dark:text-blue-400', ringClass: 'ring-blue-500/40' },
  { id: 'emerald', label: 'Mint', barClass: 'bg-emerald-500', textClass: 'text-emerald-600 dark:text-emerald-400', ringClass: 'ring-emerald-500/40' },
  { id: 'violet', label: 'Iris', barClass: 'bg-violet-500', textClass: 'text-violet-600 dark:text-violet-400', ringClass: 'ring-violet-500/40' },
  { id: 'amber', label: 'Solar', barClass: 'bg-amber-500', textClass: 'text-amber-600 dark:text-amber-400', ringClass: 'ring-amber-500/40' },
];

const HeroSectionSeven = () => {
  const [accentIdx, setAccentIdx] = useState(0);
  const [autoSync, setAutoSync] = useState(true);
  const [strictA11y, setStrictA11y] = useState(true);

  const accent = ACCENT_SWATCHES[accentIdx];

  return (
    <section className="relative overflow-hidden bg-background text-foreground">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
        {/* Left Value Proposition */}
        <div className="min-w-0 lg:col-span-5">
          <Badge variant="outline" pill size="sm" className="mb-5 inline-flex items-center gap-1.5">
            <Sparkles className="size-3.5 text-primary" aria-hidden="true" />
            Modular workspace kit
          </Badge>

          <Heading
            as="h1"
            className="text-[2.2rem] font-bold leading-[1.06] tracking-[-0.04em] text-foreground sm:text-[2.95rem] lg:text-[3.2rem]"
          >
            Compose rich product surfaces in minutes
          </Heading>

          <Paragraph className="mt-4 text-md leading-relaxed text-muted-foreground">
            Mix live analytics tiles, theme controls, team status cards, and toggle panels without losing visual
            harmony across light and dark modes.
          </Paragraph>

          <ul className="mt-6 space-y-2.5 text-sm text-foreground">
            {[
              'Adaptive responsive tiles down to 375px viewports',
              'Instant accent switching powered by semantic variables',
              'Zero layout shift with strict TypeScript contracts',
            ].map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                  <Check className="size-3" aria-hidden="true" />
                </span>
                <span className="text-sm text-muted-foreground">{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button type="button" variant="primary" size="lg" rounded className="max-sm:w-full px-6">
              Start composing
              <ArrowRight className="ml-2 size-4" aria-hidden="true" />
            </Button>
            <Button type="button" variant="outline" size="lg" rounded className="max-sm:w-full px-6">
              Preview kit
            </Button>
          </div>
        </div>

        {/* Right Bento Collage Mosaic */}
        <div className="grid min-w-0 grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-7">
          {/* Tile 1: Velocity Sparkline */}
          <div className="flex flex-col justify-between rounded-2xl border border-border/85 bg-card p-4 shadow-sm sm:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className={`flex size-8 items-center justify-center rounded-lg bg-muted ${accent.textClass}`}>
                  <TrendingUp className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-foreground">Sprint Velocity</p>
                  <p className="text-3xs text-muted-foreground">Last 8 releases · {accent.label} theme</p>
                </div>
              </div>
              <Badge variant="success" size="sm" pill>
                +28.4%
              </Badge>
            </div>

            <div className="mt-4 flex h-16 items-end gap-1.5" aria-hidden="true">
              {[34, 48, 42, 62, 58, 76, 70, 92].map((height, idx) => (
                <div key={height} className="flex h-full flex-1 items-end">
                  <div
                    className={`w-full rounded-t-md transition-all duration-300 ${
                      idx === 7 ? accent.barClass : 'bg-muted-foreground/20'
                    }`}
                    style={{ height: `${height}%` }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Tile 2: Theme Swatch Switcher */}
          <div className="rounded-2xl border border-border/85 bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground">
                <Palette className="size-3.5 text-muted-foreground" aria-hidden="true" />
                Accent Token
              </p>
              <span className={`text-3xs font-semibold ${accent.textClass}`}>{accent.label}</span>
            </div>
            <p className="mt-1.5 text-2xs text-muted-foreground">Click a swatch to tint the mosaic live.</p>
            <div className="mt-4 flex items-center gap-2.5" role="group" aria-label="Choose accent color">
              {ACCENT_SWATCHES.map((swatch, idx) => {
                const isSelected = idx === accentIdx;
                return (
                  <button
                    key={swatch.id}
                    type="button"
                    aria-label={`${swatch.label} accent`}
                    aria-pressed={isSelected}
                    onClick={() => setAccentIdx(idx)}
                    className={`flex size-8 items-center justify-center rounded-full transition-transform hover:scale-105 ${swatch.barClass} ${
                      isSelected ? `ring-2 ring-offset-2 ring-offset-card ${swatch.ringClass}` : ''
                    }`}
                  >
                    {isSelected && <Check className="size-3.5 text-white" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tile 3: Active Collaborators */}
          <div className="rounded-2xl border border-border/85 bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-foreground">Reviewers Online</p>
              <span className="inline-flex items-center gap-1 text-3xs font-medium text-emerald-600 dark:text-emerald-400">
                <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                4 active
              </span>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <div className="flex -space-x-2">
                {['AR', 'KM', 'SL', 'JN'].map((initials) => (
                  <Avatar key={initials} size="sm" shape="circle" className="ring-2 ring-card">
                    <AvatarFallback className="text-3xs font-semibold">{initials}</AvatarFallback>
                  </Avatar>
                ))}
              </div>
              <span className="rounded-full bg-muted px-2 py-0.5 text-3xs font-medium text-muted-foreground">
                PR #418
              </span>
            </div>
          </div>

          {/* Tile 4: Deployment Status */}
          <div className="rounded-2xl border border-border/85 bg-card p-4 shadow-sm">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="size-4 shrink-0 text-success" aria-hidden="true" />
              <p className="text-xs font-semibold text-foreground">Production Build</p>
            </div>
            <div className="mt-3 flex items-center justify-between rounded-xl border border-border/70 bg-muted/40 px-3 py-2 text-2xs">
              <span className="font-mono text-foreground">main</span>
              <span className="tabular-nums text-muted-foreground">1.8s · Healthy</span>
            </div>
          </div>

          {/* Tile 5: Interactive Policy Toggles */}
          <div className="rounded-2xl border border-border/85 bg-card p-4 shadow-sm">
            <div className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold text-foreground">
              <Shield className="size-3.5 text-muted-foreground" aria-hidden="true" />
              Workspace Guardrails
            </div>
            <div className="space-y-2">
              <button
                type="button"
                role="switch"
                aria-checked={autoSync}
                onClick={() => setAutoSync((v) => !v)}
                className="flex w-full items-center justify-between text-2xs text-foreground"
              >
                <span>Auto-sync tokens</span>
                <span
                  className={`relative inline-flex h-5 w-9 shrink-0 rounded-full transition-colors ${
                    autoSync ? accent.barClass : 'bg-muted-foreground/30'
                  }`}
                >
                  <span
                    className={`mt-0.5 size-4 rounded-full bg-white shadow transition-transform ${
                      autoSync ? 'translate-x-[18px]' : 'translate-x-0.5'
                    }`}
                  />
                </span>
              </button>
              <button
                type="button"
                role="switch"
                aria-checked={strictA11y}
                onClick={() => setStrictA11y((v) => !v)}
                className="flex w-full items-center justify-between text-2xs text-foreground"
              >
                <span>Strict contrast lint</span>
                <span
                  className={`relative inline-flex h-5 w-9 shrink-0 rounded-full transition-colors ${
                    strictA11y ? accent.barClass : 'bg-muted-foreground/30'
                  }`}
                >
                  <span
                    className={`mt-0.5 size-4 rounded-full bg-white shadow transition-transform ${
                      strictA11y ? 'translate-x-[18px]' : 'translate-x-0.5'
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSectionSeven;
