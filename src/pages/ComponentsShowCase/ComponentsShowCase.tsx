import React, { useEffect, useMemo, useState } from 'react';
import { Search, Sparkles } from 'lucide-react';
import { PreviewCard } from './PreviewCard';
import { ButtonPreviews } from './previews/ButtonPreviews';
import { CardPreviews } from './previews/CardPreviews';
import { AlertPreviews } from './previews/AlertPreviews';
import AccordionPreview from './previews/AccordionPreview';
import { AvatarPreviews } from './previews/AvatarPreview';
import { BadgePreviews } from './previews/BadgePreview';
import { BannerPreviews } from './previews/BannerPreview';
import { BoxPreviews } from './previews/BoxPreview';
import { BreadcrumbPreviews } from './previews/BreadcrumbPreview';
import { CloseButtonPreviews } from './previews/CloseButtonPreview';
import { ContentScrollablePreviews } from './previews/ContentScrollablePreview';
import { DivPreviews } from './previews/DivPreview';
import { EmptyPreviews } from './previews/EmptyPreview';
import { FigurePreviews } from './previews/FigurePreview';
import { FullScreenTogglePreviews } from './previews/FullScreenTogglePreview';
import { GalleryPreviews } from './previews/GalleryPreview';
import { HighlighterPreviews } from './previews/HighlighterPreview';
import { ImagePreviews } from './previews/ImagePreview';
import { JsonViewerPreviews } from './previews/JsonViewerPreview';
import { LinkPreviews } from './previews/LinkPreview';
import { LinkBarPreviews } from './previews/LinkBarPreview';
import { LinkButtonPreviews } from './previews/LinkButtonPreview';
import { ListsPreviews } from './previews/ListsPreview';
import { ScrollToTopPreviews } from './previews/ScrollToTopPreview';
import { SectionHeaderPreviews } from './previews/SectionHeaderPreview';
import { DropdownPreviews } from './previews/SelectPreview';
import { SkeletonPreviews } from './previews/SkeletonPreview';
import { SpinnerPreviews } from './previews/SpinnerPreview';
import { SplitterPreviews } from './previews/SplitterPreview';
import { StackPreviews } from './previews/StackPreview';
import { StepperPreviews } from './previews/StepperPreview';
import { TablePreviews } from './previews/TablePreview';
import { TabsPreviews } from './previews/TabsPreview';
import { TagPreviews } from './previews/TagPreview';
import { TogglePreviews } from './previews/TogglePreview';
import { TypographyPreviews } from './previews/TypographyPreview';
import { FormPreviews } from './previews/FormPreviews';
import { extendedShowcaseItems } from './previews/ExtendedPreviews';

type ShowcaseCategory =
  | 'All'
  | 'Forms'
  | 'Inputs'
  | 'Combobox'
  | 'Actions'
  | 'Media'
  | 'Overlays'
  | 'Data Display'
  | 'Feedback'
  | 'Navigation'
  | 'Surfaces'
  | 'Layout'
  | 'Typography'
  | 'Miscellaneous';

interface ShowcaseItem {
  name: string;
  description: string;
  category: Exclude<ShowcaseCategory, 'All'>;
  href?: string;
  preview: React.ReactNode;
}

const CATEGORIES: ShowcaseCategory[] = [
  'All',
  'Forms',
  'Inputs',
  'Combobox',
  'Actions',
  'Media',
  'Overlays',
  'Data Display',
  'Feedback',
  'Navigation',
  'Surfaces',
  'Layout',
  'Typography',
  'Miscellaneous',
];

const components: ShowcaseItem[] = [
  { name: 'Accordion', description: 'Vertically stacked disclosure sections.', category: 'Surfaces', href: '/components/accordion', preview: AccordionPreview.basic },
  { name: 'Alert', description: 'Contextual status and feedback banners.', category: 'Feedback', href: '/components/alert', preview: AlertPreviews.basic },
  { name: 'Avatar', description: 'User avatars with monogram fallback.', category: 'Data Display', href: '/components/avatar', preview: AvatarPreviews.basic },
  { name: 'Badge', description: 'Compact tinted status and count capsules.', category: 'Data Display', href: '/components/badge', preview: BadgePreviews.basic },
  { name: 'Banner', description: 'Prominent contextual banners and callouts.', category: 'Surfaces', href: '/components/banner', preview: BannerPreviews.basic },
  { name: 'Box', description: 'Flexible layout container primitive.', category: 'Layout', href: '/components/box', preview: BoxPreviews.basic },
  { name: 'Breadcrumb', description: 'Hierarchical path navigation trail.', category: 'Navigation', href: '/components/breadcrumb', preview: BreadcrumbPreviews.basic },
  { name: 'Button', description: 'macOS-inspired push buttons with states.', category: 'Actions', href: '/components/button', preview: ButtonPreviews.basic },
  { name: 'Card', description: 'Elevated grouped surface containers.', category: 'Surfaces', href: '/components/cards', preview: CardPreviews.basic },
  { name: 'CloseButton', description: 'Circular dismiss control for panels.', category: 'Actions', href: '/components/close-button', preview: CloseButtonPreviews.basic },
  {
    name: 'ContentScrollable',
    description: 'Scrollable container with thin scrollbars.',
    category: 'Surfaces',
    href: '/components/content-scrollable',
    preview: ContentScrollablePreviews.basic,
  },
  { name: 'Div', description: 'Lightweight bordered surface wrapper.', category: 'Layout', href: '/components/box', preview: DivPreviews.basic },
  { name: 'Dropdown', description: 'Pop-up select menu with keyboard navigation.', category: 'Navigation', href: '/components/dropdown', preview: DropdownPreviews.basic },
  { name: 'Empty', description: 'Centered empty-state placeholder.', category: 'Feedback', href: '/components/empty', preview: EmptyPreviews.basic },
  { name: 'Figure', description: 'Semantic media container with caption.', category: 'Surfaces', href: '/components/figure', preview: FigurePreviews.basic },
  { name: 'FullScreenToggle', description: 'Toggle browser fullscreen mode.', category: 'Actions', href: '/components/full-screen-toggle', preview: FullScreenTogglePreviews.basic },
  { name: 'Gallery', description: 'Responsive multi-pattern media gallery.', category: 'Surfaces', href: '/components/gallery', preview: GalleryPreviews.basic },
  { name: 'Highlighter', description: 'Case-insensitive keyword highlighting.', category: 'Typography', href: '/components/highlighter', preview: HighlighterPreviews.basic },
  { name: 'Image', description: 'Image with lazy loading and fallback.', category: 'Surfaces', href: '/components/figure', preview: ImagePreviews.basic },
  { name: 'JsonViewer', description: 'Safe syntax-highlighted JSON viewer.', category: 'Data Display', href: '/components/json-viewer', preview: JsonViewerPreviews.basic },
  { name: 'Link', description: 'Styled internal and external anchor.', category: 'Navigation', href: '/components/link', preview: LinkPreviews.basic },
  { name: 'LinkBar', description: 'Horizontal toolbar link strip.', category: 'Actions', href: '/components/link-bar', preview: LinkBarPreviews.basic },
  { name: 'LinkButton', description: 'Navigation link styled as a button.', category: 'Actions', href: '/components/link-button', preview: LinkButtonPreviews.basic },
  { name: 'Lists', description: 'Grouped, ordered, and unordered lists.', category: 'Data Display', href: '/components/list-group', preview: ListsPreviews.basic },
  {
    name: 'ScrollToTop',
    description: 'Translucent floating return-to-top control.',
    category: 'Navigation',
    preview: ScrollToTopPreviews.basic,
  },
  { name: 'SectionHeader', description: 'Section title and subtitle header.', category: 'Typography', href: '/components/section-header', preview: SectionHeaderPreviews.basic },
  { name: 'Skeleton', description: 'Soft shimmer loading placeholder.', category: 'Feedback', href: '/components/skeleton', preview: SkeletonPreviews.basic },
  { name: 'Spinner', description: '12-spoke macOS radial activity indicator.', category: 'Feedback', href: '/components/spinner', preview: SpinnerPreviews.basic },
  { name: 'Splitter', description: 'Pointer and keyboard resizable split panes.', category: 'Layout', href: '/components/splitter', preview: SplitterPreviews.basic },
  { name: 'Stack', description: 'Flexible row and column stack layout.', category: 'Layout', href: '/components/stack', preview: StackPreviews.basic },
  { name: 'Stepper', description: 'Vertical guide-style step timeline.', category: 'Navigation', href: '/components/stepper', preview: StepperPreviews.basic },
  { name: 'Table', description: 'Hairline data table with tabular numerals.', category: 'Data Display', href: '/components/table', preview: TablePreviews.basic },
  { name: 'Tabs', description: 'macOS segmented control tabs.', category: 'Navigation', href: '/components/tabs', preview: TabsPreviews.basic },
  { name: 'Tag', description: 'Finder-inspired dot tag chips.', category: 'Data Display', href: '/components/tag', preview: TagPreviews.basic },
  { name: 'Toggle', description: 'Pressable toggle buttons and groups.', category: 'Actions', href: '/components/toggle', preview: TogglePreviews.basic },
  { name: 'Typography', description: 'Heading, paragraph, and text primitives.', category: 'Typography', href: '/components/heading', preview: TypographyPreviews.basic },
  { name: 'Input', description: 'Single-line text input with adornments & reveal toggle.', category: 'Forms', href: '/components/input', preview: FormPreviews.input },
  { name: 'Textarea', description: 'Multiline input with auto-resize & character count.', category: 'Forms', href: '/components/textarea', preview: FormPreviews.textarea },
  { name: 'Checkbox', description: 'Checked & indeterminate native checkboxes.', category: 'Forms', href: '/components/checkbox', preview: FormPreviews.checkbox },
  { name: 'RadioGroup', description: 'Fieldset-backed exclusive choice options.', category: 'Forms', href: '/components/radio-group', preview: FormPreviews.radioGroup },
  { name: 'Switch', description: 'macOS pill toggle switch.', category: 'Forms', href: '/components/switch', preview: FormPreviews.switch },
  { name: 'Select', description: 'Native select styled like a pop-up button.', category: 'Forms', href: '/components/select', preview: FormPreviews.select },
  { name: 'Slider', description: 'Range slider with live progress & formatted value.', category: 'Forms', href: '/components/slider', preview: FormPreviews.slider },
  { name: 'Label', description: 'Accessible form label with required/optional cues.', category: 'Forms', href: '/components/label', preview: FormPreviews.label },
  { name: 'Form', description: 'Form container & FormField validation primitives.', category: 'Forms', href: '/components/form', preview: FormPreviews.form },
  ...extendedShowcaseItems,
];

function useMasonryColumnCount(): number {
  const getCount = () => {
    if (typeof window === 'undefined') return 3;
    if (window.matchMedia('(min-width: 1280px)').matches) return 3;
    if (window.matchMedia('(min-width: 768px)').matches) return 2;
    return 1;
  };

  const [count, setCount] = useState<number>(getCount);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const xlQuery = window.matchMedia('(min-width: 1280px)');
    const mdQuery = window.matchMedia('(min-width: 768px)');
    const update = () => setCount(getCount());
    update();
    xlQuery.addEventListener('change', update);
    mdQuery.addEventListener('change', update);
    return () => {
      xlQuery.removeEventListener('change', update);
      mdQuery.removeEventListener('change', update);
    };
  }, []);

  return count;
}

const ComponentsShowCase: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<ShowcaseCategory>('All');
  const columnCount = useMasonryColumnCount();

  const filteredComponents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return components.filter((c) => {
      if (activeCategory !== 'All' && c.category !== activeCategory) return false;
      if (!q) return true;
      return c.name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q) || c.category.toLowerCase().includes(q);
    });
  }, [searchQuery, activeCategory]);

  const masonryColumns = useMemo(() => {
    const activeCols = Math.max(1, Math.min(columnCount, filteredComponents.length));
    const buckets: ShowcaseItem[][] = Array.from({ length: activeCols }, () => []);
    filteredComponents.forEach((item, index) => {
      buckets[index % activeCols].push(item);
    });
    return buckets;
  }, [columnCount, filteredComponents]);

  return (
    <div className="relative py-10 sm:py-14">
      <div
        aria-hidden="true"
        className="docs-dot-grid-fade pointer-events-none absolute inset-x-0 top-0 h-80 opacity-65"
      />
      <div className="mx-auto w-full max-w-[84rem] px-4 sm:px-6 lg:px-8 relative">
        <header className="text-center">
          <span className="docs-pill-badge mb-4">
            <Sparkles size={12} className="text-[var(--docs-accent)]" aria-hidden="true" />
            {components.length} interactive previews
          </span>
          <h1 className="docs-page-title">Component showcase</h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground [text-wrap:pretty] sm:text-base">
            Explore live previews of Kalki UI components together. Toggle the theme in the header to test both light
            and dark appearances.
          </p>
        </header>

        <div className="mx-auto mt-7 max-w-lg">
          <div className="relative">
            <Search
              size={15}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="search"
              placeholder="Search components by name or description…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search components"
              className="docs-input h-10 pl-10 text-sm"
            />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5" role="group" aria-label="Filter showcase by category">
          {CATEGORIES.map((category) => {
            const count =
              category === 'All'
                ? components.length
                : components.filter((item) => item.category === category).length;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className="docs-filter-pill"
              >
                {category} ({count})
              </button>
            );
          })}
        </div>

        <div className="mt-8" aria-label="Component previews">
          {filteredComponents.length > 0 ? (
            <div className="flex w-full min-w-0 items-start gap-4">
              {masonryColumns.map((columnItems, colIndex) => (
                <div key={colIndex} className="flex min-w-0 flex-1 flex-col gap-4">
                  {columnItems.map((component) => (
                    <PreviewCard
                      key={component.name}
                      name={component.name}
                      description={component.description}
                      href={component.href}
                      preview={component.preview}
                    />
                  ))}
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-border bg-card/60 px-6 py-16 text-center">
              <p className="text-sm font-medium text-foreground">
                No components match &ldquo;{searchQuery}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('All');
                }}
                className="docs-action docs-action-secondary mt-4"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ComponentsShowCase;
