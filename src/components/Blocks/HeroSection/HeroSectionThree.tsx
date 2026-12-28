import { useState } from 'react';
import { Badge, Button, Heading, Paragraph } from 'kalki-ui';
import { ArrowRight, Layers, Sparkles, Wand2, Zap } from 'lucide-react';

const HIGHLIGHTS = [
  {
    id: 'tokens',
    label: 'Semantic Tokens',
    detail: 'Synchronized light, dark, and high-contrast palettes generated from one source.',
    icon: Layers,
  },
  {
    id: 'motion',
    label: 'Optical Motion',
    detail: 'Restrained spring timings respecting reduced-motion preferences out of the box.',
    icon: Wand2,
  },
  {
    id: 'speed',
    label: 'Zero Runtime Bloat',
    detail: 'Tree-shakable primitives tuned for instant hydration and crisp INP scores.',
    icon: Zap,
  },
];

const HeroSectionThree = () => {
  const [selectedNote, setSelectedNote] = useState('Autumn Release v3.2');

  return (
    <section className="relative overflow-hidden bg-background text-foreground">
      {/* Soft Aurora Glow Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl dark:bg-sky-500/20" />
        <div className="absolute left-1/2 top-0 h-72 w-[34rem] -translate-x-1/2 rounded-full bg-indigo-500/18 blur-3xl dark:bg-indigo-500/25" />
        <div className="absolute -right-20 top-10 h-72 w-72 rounded-full bg-emerald-400/18 blur-3xl dark:bg-emerald-500/16" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 py-16 text-center sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <button
          type="button"
          onClick={() => setSelectedNote('Inspecting v3.2 release notes & migration guide')}
          className="mb-7 inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/80 px-3.5 py-1.5 text-xs font-medium text-foreground shadow-sm backdrop-blur-md transition-colors hover:bg-card"
        >
          <Sparkles className="size-3.5 text-indigo-500 dark:text-sky-400" aria-hidden="true" />
          <span>{selectedNote}</span>
          <Badge variant="info" size="sm" pill>
            Live
          </Badge>
        </button>

        <Heading
          as="h1"
          className="mx-auto max-w-4xl text-[2.3rem] font-bold leading-[1.06] tracking-[-0.04em] text-foreground sm:text-[3.2rem] lg:text-[3.8rem]"
        >
          Design systems engineered for{' '}
          <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-teal-500 bg-clip-text text-transparent dark:from-sky-400 dark:via-indigo-300 dark:to-emerald-300">
            effortless clarity
          </span>
        </Heading>

        <Paragraph className="mx-auto mt-6 max-w-2xl text-md leading-relaxed text-muted-foreground sm:text-lg">
          Deliver cohesive interfaces across web dashboards, documentation hubs, and customer storefronts with vibrant
          theming and battle-tested accessibility built in.
        </Paragraph>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            type="button"
            variant="primary"
            size="lg"
            rounded
            className="max-sm:w-full px-6"
            onClick={() => setSelectedNote('Created fresh starter configuration')}
          >
            Explore the release
            <ArrowRight className="ml-2 size-4" aria-hidden="true" />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="lg"
            rounded
            className="max-sm:w-full bg-card/70 px-6 backdrop-blur-sm"
            onClick={() => setSelectedNote('Opened interactive token playground')}
          >
            Browse components
          </Button>
        </div>

        {/* Editorial Highlight Strip */}
        <div className="mt-14 grid gap-4 border-t border-border/80 pt-10 text-left sm:grid-cols-3 sm:gap-6">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="rounded-2xl border border-border/75 bg-card/70 p-4 backdrop-blur-md transition-colors hover:bg-card"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-600 dark:bg-sky-500/15 dark:text-sky-300">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <h2 className="text-sm font-semibold tracking-[-0.015em] text-foreground">{item.label}</h2>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">{item.detail}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HeroSectionThree;
