import React, { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import ComponentsLayout from '@/components/Layout/ComponentsLayout/ComponentsLayout';
import Loading from '@/components/shared/Loading';

const ComponentsOverviewPage = lazy(() => import('./ComponentsOverviewPage'));
const ModalPage = lazy(() => import('./Feedback/ModalPage'));

const LAZY_ROUTES: Array<{ path: string; Component: React.LazyExoticComponent<React.ComponentType> }> = [
  // Buttons
  { path: 'buttons-preview', Component: lazy(() => import('./Buttons/ButtonsPreview')) },
  { path: 'button', Component: lazy(() => import('./Buttons/ButtonPage')) },
  { path: 'link-button', Component: lazy(() => import('./Buttons/LinkButtonPage')) },
  { path: 'link-bar', Component: lazy(() => import('./Buttons/LinkBarPage')) },
  { path: 'close-button', Component: lazy(() => import('./Buttons/CloseButtonPage')) },
  { path: 'toggle', Component: lazy(() => import('./Buttons/TogglePage')) },

  // Data Display
  { path: 'avatar', Component: lazy(() => import('./DataDisplay/AvatarPage')) },
  { path: 'badge', Component: lazy(() => import('./DataDisplay/BadgePage')) },
  { path: 'list-group', Component: lazy(() => import('./DataDisplay/ListGroupPage')) },
  { path: 'ordered-list', Component: lazy(() => import('./DataDisplay/OrderedListPage')) },
  { path: 'un-ordered-list', Component: lazy(() => import('./DataDisplay/UnOrderedList')) },
  { path: 'table', Component: lazy(() => import('./DataDisplay/TablePage')) },
  { path: 'tag', Component: lazy(() => import('./DataDisplay/TagPage')) },

  // Feedback
  { path: 'alert', Component: lazy(() => import('./Feedback/AlertPage')) },
  { path: 'empty', Component: lazy(() => import('./Feedback/EmptyPage')) },
  { path: 'modal', Component: ModalPage },
  { path: 'model', Component: ModalPage },
  { path: 'popover', Component: lazy(() => import('./Feedback/PopoverPage')) },
  { path: 'skeleton', Component: lazy(() => import('./Feedback/SkeletonPage')) },
  { path: 'spinner', Component: lazy(() => import('./Feedback/SpinnerPage')) },

  // Surface
  { path: 'accordion', Component: lazy(() => import('./Surface/AccordionPage')) },
  { path: 'banner', Component: lazy(() => import('./Surface/BannerPage')) },
  { path: 'cards', Component: lazy(() => import('./Surface/CardsPage')) },
  { path: 'content-scrollable', Component: lazy(() => import('./Surface/ContentScrollablePage')) },
  { path: 'figure', Component: lazy(() => import('./Surface/FigurePage')) },
  { path: 'gallery', Component: lazy(() => import('./Surface/GalleryPage')) },
  { path: 'grid-background', Component: lazy(() => import('./Surface/GridBackgroundPage')) },
  { path: 'json-viewer', Component: lazy(() => import('./Surface/JsonViewerPage')) },
  { path: 'section-header', Component: lazy(() => import('./Surface/SectionHeaderPage')) },
  { path: 'splitter', Component: lazy(() => import('./Surface/SplitterPage')) },

  // Navigation
  { path: 'breadcrumb', Component: lazy(() => import('./Navigation/BreadcrumbPage')) },
  { path: 'carousel', Component: lazy(() => import('./Navigation/CarouselPage')) },
  { path: 'drawer', Component: lazy(() => import('./Navigation/DrawerPage')) },
  { path: 'dropdown', Component: lazy(() => import('./Navigation/DropdownPage')) },
  { path: 'link', Component: lazy(() => import('./Navigation/LinkPage')) },
  { path: 'stepper', Component: lazy(() => import('./Navigation/StepperPage')) },
  { path: 'tabs', Component: lazy(() => import('./Navigation/TabsPage')) },
  { path: 'text-carousel', Component: lazy(() => import('./Navigation/TextCarouselPage')) },

  // Typography
  { path: 'typography', Component: lazy(() => import('./Typo/TypographyPage')) },
  { path: 'heading', Component: lazy(() => import('./Typo/HeadingPage')) },
  { path: 'highlighter', Component: lazy(() => import('./Typo/HighlighterPage')) },
  { path: 'paragraph', Component: lazy(() => import('./Typo/ParagraphPage')) },
  { path: 'text-highlighter', Component: lazy(() => import('./Typo/TextHighlighterPage')) },

  // Utilities
  { path: 'full-screen-toggle', Component: lazy(() => import('./Utilities/FullScreenTogglePage')) },

  // Layout
  { path: 'box', Component: lazy(() => import('./LayoutPage/BoxPage')) },
  { path: 'stack', Component: lazy(() => import('./LayoutPage/StackPage')) },

  // Error page
  { path: 'nonIdealState', Component: lazy(() => import('./Error Page/NonIdealPage')) },
];

const Components = () => {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route element={<ComponentsLayout />}>
          <Route index element={<ComponentsOverviewPage />} />
          {LAZY_ROUTES.map(({ path, Component }) => (
            <Route key={path} path={path} element={<Component />} />
          ))}
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Route>
      </Routes>
    </Suspense>
  );
};

export default Components;
