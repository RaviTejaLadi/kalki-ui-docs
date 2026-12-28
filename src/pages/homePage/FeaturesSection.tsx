import { Card, CardContent, CardTitle, CardHeader } from 'kalki-ui';
import { Accessibility, Boxes, Code2, Layers, MoonStar, ShieldCheck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface FeaturesProps {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

const featureList: FeaturesProps[] = [
  {
    id: 'scoped',
    title: 'Zero-conflict scoped CSS',
    description:
      'Styles are prebuilt and scoped to `.kalki-ui`. Use Tailwind v3, v4, vanilla CSS, or no framework without overrides.',
    icon: ShieldCheck,
  },
  {
    id: 'native',
    title: 'Native platform overlays',
    description:
      'Modals and drawers use native `<dialog>` top-layer rendering, Esc dismissal, scroll containment, and automatic focus return.',
    icon: Layers,
  },
  {
    id: 'a11y',
    title: 'Accessible by default',
    description:
      'Keyboard navigation, unique ARIA IDs, high-contrast semantic tokens, and reduced-motion support built right in.',
    icon: Accessibility,
  },
  {
    id: 'themes',
    title: 'Calibrated light & dark',
    description:
      'Apple HIG-inspired neutral elevation and system-accent tokens look crisp and legible across both appearances.',
    icon: MoonStar,
  },
  {
    id: 'treeshake',
    title: '50 tree-shakeable entries',
    description:
      'Import individual modules like `kalki-ui/button` or `kalki-ui/dropdown` so unused components stay out of your bundle.',
    icon: Boxes,
  },
  {
    id: 'typescript',
    title: 'TypeScript-first DX',
    description:
      'Strict prop types, forwarded refs, and generated `.d.ts` declarations support React 16.8 through React 19.',
    icon: Code2,
  },
];

export const FeaturesSection = () => {
  return (
    <section id="features" className="docs-width border-t border-border/80 py-12 sm:py-16">
      <div className="mb-9 max-w-2xl">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--docs-accent)]">Engineering</p>
        <h2 className="text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-3xl">
          Built for production apps
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Cohesive macOS-inspired craft paired with reliable web platform fundamentals.
        </p>
      </div>
      <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {featureList.map(({ id, title, description, icon: Icon }) => (
          <Card key={id} className="h-full transition-shadow duration-150 hover:shadow-md">
            <CardHeader className="gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--docs-wash)] text-[var(--docs-accent)]">
                <Icon className="size-4" strokeWidth={2} aria-hidden="true" />
              </div>
              <CardTitle className="text-left text-[15px]">{title}</CardTitle>
            </CardHeader>
            <CardContent className="text-left text-[13px] leading-relaxed text-muted-foreground">
              {description}
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};
