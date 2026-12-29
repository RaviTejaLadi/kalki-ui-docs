import { ArrowRight, Heading as HeadingIcon, Highlighter as HighlighterIcon, Pilcrow } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Heading, Highlighter, Paragraph, TextHighlighter, TextHighlighterText } from 'kalki-ui';
import Head from '@/components/Head';

const typoItems = [
  {
    name: 'Heading',
    to: '/components/heading',
    description: 'Semantic display and section headings (h1–h6) with crisp negative tracking.',
    Icon: HeadingIcon,
    preview: (
      <div className="space-y-1 text-left">
        <Heading as="h2" className="text-2xl font-bold tracking-tight">
          Display headline
        </Heading>
        <Heading as="h4" className="text-base font-semibold text-muted-foreground">
          Secondary section subtitle
        </Heading>
      </div>
    ),
  },
  {
    name: 'Paragraph',
    to: '/components/paragraph',
    description: 'Comfortable body prose primitive with balanced line height and muted variants.',
    Icon: Pilcrow,
    preview: (
      <Paragraph className="max-w-sm text-sm leading-relaxed text-muted-foreground">
        Typography establishes clear visual rhythm so developers can scan documentation effortlessly across light and
        dark modes.
      </Paragraph>
    ),
  },
  {
    name: 'Highlighter',
    to: '/components/highlighter',
    description: 'Case-insensitive keyword highlighting for search results and inline emphasis.',
    Icon: HighlighterIcon,
    preview: (
      <p className="text-sm text-foreground">
        <Highlighter variant="solid" highlightText={['Kalki UI']}>
          Search matches Kalki UI components instantly.
        </Highlighter>
      </p>
    ),
  },
  {
    name: 'Text Highlighter',
    to: '/components/text-highlighter',
    description: 'Annotate phrases with tinted mark accents, underline, and emphasis styles.',
    Icon: HighlighterIcon,
    preview: (
      <p className="text-sm text-foreground">
        <TextHighlighter>
          Ship <TextHighlighterText variant="pill">accessible interfaces</TextHighlighterText> with zero style
          conflicts.
        </TextHighlighter>
      </p>
    ),
  },
];

const TypographyPage = () => {
  return (
    <div className="container">
      <Head title="Typography" description="Typography primitives and text highlight utilities in Kalki UI." />
      <header className="relative mb-7 overflow-hidden rounded-2xl border border-border/85 bg-card/85 p-6 shadow-[var(--docs-shadow-card)] sm:p-7">
        <div
          aria-hidden="true"
          className="docs-dot-grid-fade pointer-events-none absolute -right-10 -top-10 h-44 w-72 opacity-55"
        />
        <div className="relative">
          <p className="docs-eyebrow mb-2">Category Overview</p>
          <h1 className="docs-page-title">Typography</h1>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted-foreground [text-wrap:pretty]">
            Headings, body paragraphs, and inline highlight annotations built for legible, high-contrast interfaces.
          </p>
        </div>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        {typoItems.map(({ name, to, description, Icon, preview }) => (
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

export default TypographyPage;
