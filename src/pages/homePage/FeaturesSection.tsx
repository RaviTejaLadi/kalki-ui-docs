import type { ReactNode } from 'react';
import { Accessibility, Boxes, Code2, Layers, MoonStar, ShieldCheck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface FeaturesProps {
  id: string;
  number: string;
  title: string;
  description: ReactNode;
  icon: LucideIcon;
}

const featureList: FeaturesProps[] = [
  {
    id: 'scoped',
    number: '01',
    title: 'Zero-conflict scoped CSS',
    description: (
      <>
        Styles are prebuilt and scoped to <code className="docs-inline-code">.kalki-ui</code>. Use Tailwind v3, v4,
        vanilla CSS, or no framework without overrides.
      </>
    ),
    icon: ShieldCheck,
  },
  {
    id: 'native',
    number: '02',
    title: 'Native platform overlays',
    description: (
      <>
        Modals and drawers use native <code className="docs-inline-code">&lt;dialog&gt;</code> top-layer rendering, Esc
        dismissal, scroll containment, and automatic focus return.
      </>
    ),
    icon: Layers,
  },
  {
    id: 'a11y',
    number: '03',
    title: 'Accessible by default',
    description:
      'Keyboard navigation, unique ARIA IDs, high-contrast semantic tokens, and reduced-motion support built right in.',
    icon: Accessibility,
  },
  {
    id: 'themes',
    number: '04',
    title: 'Calibrated light & dark',
    description:
      'Apple HIG-inspired neutral elevation and system-accent tokens look crisp and legible across both appearances.',
    icon: MoonStar,
  },
  {
    id: 'treeshake',
    number: '05',
    title: '50 tree-shakeable entries',
    description: (
      <>
        Import individual modules like <code className="docs-inline-code">kalki-ui/button</code> or{' '}
        <code className="docs-inline-code">kalki-ui/dropdown</code> so unused components stay out of your bundle.
      </>
    ),
    icon: Boxes,
  },
  {
    id: 'typescript',
    number: '06',
    title: 'TypeScript-first DX',
    description: (
      <>
        Strict prop types, forwarded refs, and generated <code className="docs-inline-code">.d.ts</code> declarations
        support React 16.8 through React 19.
      </>
    ),
    icon: Code2,
  },
];

export const FeaturesSection = () => {
  return (
    <section id="features" className="docs-width border-t border-border/80 py-14 sm:py-18">
      <div className="mb-10 max-w-2xl">
        <p className="docs-eyebrow mb-2">Engineering</p>
        <h2 className="text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-3xl">
          Built for production apps
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground [text-wrap:pretty] sm:text-base">
          Cohesive macOS-inspired craft paired with reliable web platform fundamentals.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {featureList.map(({ id, number, title, description, icon: Icon }) => (
          <article key={id} className="docs-elevated-card group flex h-full flex-col p-5">
            <div className="flex items-center justify-between gap-3">
              <div className="docs-category-icon h-10 w-10 flex-none">
                <Icon className="size-[18px]" strokeWidth={2} aria-hidden="true" />
              </div>
              <span className="font-mono text-[11px] font-semibold tabular-nums text-muted-foreground/70">
                {number}
              </span>
            </div>
            <h3 className="mt-4 text-[15px] font-semibold tracking-[-0.015em] text-foreground">{title}</h3>
            <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground [text-wrap:pretty]">{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
};
