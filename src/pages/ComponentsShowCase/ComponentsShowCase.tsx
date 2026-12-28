import React, { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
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

interface Component {
  name: string;
  description: string;
  preview: React.ReactNode;
}

const components: Component[] = [
  { name: 'Accordion', description: 'Vertically stacked disclosure sections.', preview: AccordionPreview.basic },
  { name: 'Alert', description: 'Contextual status and feedback banners.', preview: AlertPreviews.basic },
  { name: 'Avatar', description: 'User avatars with monogram fallback.', preview: AvatarPreviews.basic },
  { name: 'Badge', description: 'Compact tinted status and count capsules.', preview: BadgePreviews.basic },
  { name: 'Banner', description: 'Prominent contextual banners and callouts.', preview: BannerPreviews.basic },
  { name: 'Box', description: 'Flexible layout container primitive.', preview: BoxPreviews.basic },
  { name: 'Breadcrumb', description: 'Hierarchical path navigation trail.', preview: BreadcrumbPreviews.basic },
  { name: 'Button', description: 'macOS-inspired push buttons with states.', preview: ButtonPreviews.basic },
  { name: 'Card', description: 'Elevated grouped surface containers.', preview: CardPreviews.basic },
  { name: 'CloseButton', description: 'Circular dismiss control for panels.', preview: CloseButtonPreviews.basic },
  {
    name: 'ContentScrollable',
    description: 'Scrollable container with thin scrollbars.',
    preview: ContentScrollablePreviews.basic,
  },
  { name: 'Div', description: 'Lightweight bordered surface wrapper.', preview: DivPreviews.basic },
  { name: 'Dropdown', description: 'Pop-up select menu with keyboard navigation.', preview: DropdownPreviews.basic },
  { name: 'Empty', description: 'Centered empty-state placeholder.', preview: EmptyPreviews.basic },
  { name: 'Figure', description: 'Semantic media container with caption.', preview: FigurePreviews.basic },
  { name: 'FullScreenToggle', description: 'Toggle browser fullscreen mode.', preview: FullScreenTogglePreviews.basic },
  { name: 'Gallery', description: 'Responsive multi-pattern media gallery.', preview: GalleryPreviews.basic },
  { name: 'Highlighter', description: 'Case-insensitive keyword highlighting.', preview: HighlighterPreviews.basic },
  { name: 'Image', description: 'Image with lazy loading and fallback.', preview: ImagePreviews.basic },
  { name: 'JsonViewer', description: 'Safe syntax-highlighted JSON viewer.', preview: JsonViewerPreviews.basic },
  { name: 'Link', description: 'Styled internal and external anchor.', preview: LinkPreviews.basic },
  { name: 'LinkBar', description: 'Horizontal toolbar link strip.', preview: LinkBarPreviews.basic },
  { name: 'LinkButton', description: 'Navigation link styled as a button.', preview: LinkButtonPreviews.basic },
  { name: 'Lists', description: 'Grouped, ordered, and unordered lists.', preview: ListsPreviews.basic },
  {
    name: 'ScrollToTop',
    description: 'Translucent floating return-to-top control.',
    preview: ScrollToTopPreviews.basic,
  },
  { name: 'SectionHeader', description: 'Section title and subtitle header.', preview: SectionHeaderPreviews.basic },
  { name: 'Skeleton', description: 'Soft shimmer loading placeholder.', preview: SkeletonPreviews.basic },
  { name: 'Spinner', description: '12-spoke macOS radial activity indicator.', preview: SpinnerPreviews.basic },
  { name: 'Splitter', description: 'Pointer and keyboard resizable split panes.', preview: SplitterPreviews.basic },
  { name: 'Stack', description: 'Flexible row and column stack layout.', preview: StackPreviews.basic },
  { name: 'Stepper', description: 'Vertical guide-style step timeline.', preview: StepperPreviews.basic },
  { name: 'Table', description: 'Hairline data table with tabular numerals.', preview: TablePreviews.basic },
  { name: 'Tabs', description: 'macOS segmented control tabs.', preview: TabsPreviews.basic },
  { name: 'Tag', description: 'Finder-inspired dot tag chips.', preview: TagPreviews.basic },
  { name: 'Toggle', description: 'Pressable toggle buttons and groups.', preview: TogglePreviews.basic },
  { name: 'Typography', description: 'Heading, paragraph, and text primitives.', preview: TypographyPreviews.basic },
];

const ComponentsShowCase: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredComponents = useMemo(() => {
    if (!searchQuery.trim()) return components;
    const q = searchQuery.trim().toLowerCase();
    return components.filter((c) => c.name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q));
  }, [searchQuery]);

  return (
    <div className="py-10 sm:py-14">
      <div className="docs-width">
        <div className="text-center">
          <p className="mb-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--docs-accent)]">
            Interactive
          </p>
          <h1 className="docs-page-title">Component showcase</h1>
          <p className="mx-auto mt-2.5 max-w-xl text-sm text-muted-foreground">
            Explore live previews of Kalki UI components side by side in light and dark mode.
          </p>
        </div>

        <div className="relative mx-auto mt-6 max-w-md">
          <Search
            size={15}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            placeholder="Search components by name or description…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search components"
            className="docs-input pl-9"
          />
        </div>

        <div className="mt-7 grid grid-cols-[repeat(auto-fit,minmax(min(100%,17rem),1fr))] gap-3.5">
          {filteredComponents.length > 0 ? (
            filteredComponents.map((component) => (
              <PreviewCard key={component.name} name={component.name} preview={component.preview} />
            ))
          ) : (
            <p className="col-span-full py-12 text-center text-sm text-muted-foreground">
              No components match &ldquo;{searchQuery}&rdquo;
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ComponentsShowCase;
