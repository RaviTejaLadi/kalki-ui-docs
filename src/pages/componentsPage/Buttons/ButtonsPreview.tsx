import { ArrowRight, ExternalLink, Link2, SquareMousePointer, ToggleLeft, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button, ButtonIcon, ButtonText, CloseButton, LinkBar, LinkBarLink, LinkButton, Toggle, ToggleGroup, ToggleGroupItem } from 'kalki-ui';
import Head from '@/components/Head';

const buttonItems = [
  {
    name: 'Button',
    to: '/components/button',
    description: 'macOS-inspired push buttons with semantic variants, sizes, loading, and raised styles.',
    Icon: SquareMousePointer,
    preview: (
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button size="sm" variant="primary">
          Primary
        </Button>
        <Button size="sm" variant="outline">
          Outline
        </Button>
        <Button size="sm" variant="success">
          <ButtonIcon>
            <ArrowRight className="size-3.5" />
          </ButtonIcon>
          <ButtonText>Continue</ButtonText>
        </Button>
      </div>
    ),
  },
  {
    name: 'CloseButton',
    to: '/components/close-button',
    description: 'Circular dismiss control tailored for modals, drawers, banners, and popovers.',
    Icon: X,
    preview: (
      <div className="flex items-center gap-3">
        <CloseButton size="sm" />
        <CloseButton size="md" />
        <CloseButton size="lg" />
      </div>
    ),
  },
  {
    name: 'Link Button',
    to: '/components/link-button',
    description: 'Semantic anchor styled with button affordances for routing and external actions.',
    Icon: Link2,
    preview: (
      <div className="flex flex-wrap items-center gap-2">
        <LinkButton to="/get-started" size="sm" variant="primary">
          Get started
        </LinkButton>
        <LinkButton to="/components" size="sm" variant="outline">
          Explore <ExternalLink className="ml-1 size-3" />
        </LinkButton>
      </div>
    ),
  },
  {
    name: 'LinkBar',
    to: '/components/link-bar',
    description: 'Horizontal toolbar strip of grouped navigation links and quick actions.',
    Icon: ExternalLink,
    preview: (
      <LinkBar size="md" rounded="md" activeUrl="/components">
        <LinkBarLink to="/components">Overview</LinkBarLink>
        <LinkBarLink to="/components-showcase">Showcase</LinkBarLink>
        <LinkBarLink to="/blocks">Blocks</LinkBarLink>
      </LinkBar>
    ),
  },
  {
    name: 'Toggle',
    to: '/components/toggle',
    description: 'Pressable toggle buttons and multi-select toggle groups for toolbars and filters.',
    Icon: ToggleLeft,
    preview: (
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Toggle variant="outline" defaultPressed>
          Pin
        </Toggle>
        <ToggleGroup type="multiple" defaultValue={['bold']} variant="outline">
          <ToggleGroupItem value="bold" aria-label="Bold">
            B
          </ToggleGroupItem>
          <ToggleGroupItem value="italic" aria-label="Italic">
            I
          </ToggleGroupItem>
          <ToggleGroupItem value="underline" aria-label="Underline">
            U
          </ToggleGroupItem>
        </ToggleGroup>
      </div>
    ),
  },
];

const ButtonsPreview = () => {
  return (
    <div className="container">
      <Head title="Buttons" description="Explore all Kalki UI button and action primitives." />
      <header className="relative mb-7 overflow-hidden rounded-2xl border border-border/85 bg-card/85 p-6 shadow-[var(--docs-shadow-card)] sm:p-7">
        <div
          aria-hidden="true"
          className="docs-dot-grid-fade pointer-events-none absolute -right-10 -top-10 h-44 w-72 opacity-55"
        />
        <div className="relative">
          <p className="docs-eyebrow mb-2">Category Overview</p>
          <h1 className="docs-page-title">Buttons</h1>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted-foreground [text-wrap:pretty]">
            Interactive button controls, link hybrids, dismiss actions, and pressable toggles engineered for clear visual
            feedback and keyboard accessibility.
          </p>
        </div>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        {buttonItems.map(({ name, to, description, Icon, preview }) => (
          <article key={name} className="docs-elevated-card group flex flex-col overflow-hidden">
            <div className="flex items-start justify-between gap-3 border-b border-border/75 p-4">
              <div className="flex items-start gap-3">
                <span className="docs-category-icon h-9 w-9 flex-none">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-sm font-semibold text-foreground">{name}</h2>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{description}</p>
                </div>
              </div>
              <Link
                to={to}
                className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-border/80 bg-muted/45 px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:border-[var(--docs-accent)]/40 hover:bg-[var(--docs-wash)] hover:text-[var(--docs-accent)]"
              >
                Docs
                <ArrowRight className="size-3" aria-hidden="true" />
              </Link>
            </div>
            <div className="docs-demo-stage-dots flex min-h-[8rem] flex-1 items-center justify-center p-5">
              {preview}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default ButtonsPreview;
