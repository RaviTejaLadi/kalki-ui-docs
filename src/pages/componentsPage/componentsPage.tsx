import React, { lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import ComponentsLayout from '@/components/Layout/ComponentsLayout/ComponentsLayout';
import DedicatedSlugPage from './Extended/DedicatedSlugPage';
import CategoryHubPage from './Extended/CategoryHubPage';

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

  // Forms
  { path: 'forms-preview', Component: lazy(() => import('./Forms/FormsPreview')) },
  { path: 'form', Component: lazy(() => import('./Forms/FormPage')) },
  { path: 'input', Component: lazy(() => import('./Forms/InputPage')) },
  { path: 'textarea', Component: lazy(() => import('./Forms/TextareaPage')) },
  { path: 'checkbox', Component: lazy(() => import('./Forms/CheckboxPage')) },
  { path: 'radio-group', Component: lazy(() => import('./Forms/RadioGroupPage')) },
  { path: 'switch', Component: lazy(() => import('./Forms/SwitchPage')) },
  { path: 'select', Component: lazy(() => import('./Forms/SelectPage')) },
  { path: 'slider', Component: lazy(() => import('./Forms/SliderPage')) },
  { path: 'label', Component: lazy(() => import('./Forms/LabelPage')) },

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

const DEDICATED_SLUGS = [
  "action-icon",
  "copy-button",
  "download-trigger",
  "file-button",
  "image-zoom",
  "image-cropper",
  "image-editor",
  "video",
  "video-player",
  "audio-player",
  "media-player",
  "video-thumbnail",
  "file-preview",
  "pdf-viewer",
  "lightbox",
  "upload-preview",
  "waveform",
  "camera-capture",
  "screen-capture",
  "password-input",
  "number-input",
  "phone-input",
  "pin-input",
  "mask-input",
  "json-input",
  "file-input",
  "chip",
  "segmented-control",
  "rating",
  "range-slider",
  "hue-slider",
  "alpha-slider",
  "angle-slider",
  "color-wheel",
  "color-picker",
  "color-input",
  "autocomplete",
  "multi-select",
  "combobox",
  "cascader",
  "tree-select",
  "mentions",
  "tags-input",
  "popover",
  "tooltip",
  "hover-card",
  "menu",
  "menubar",
  "floating-indicator",
  "action-bar",
  "dialog",
  "floating-window",
  "loading-overlay",
  "overlay",
  "qr-code",
  "stat",
  "rolling-number",
  "timeline",
  "persona",
  "number-formatter",
  "kbd",
  "color-swatch",
  "indicator",
  "theme-icon",
  "spoiler",
  "overflow-list",
  "background-image",
  "compare-slider",
  "loader",
  "notification",
  "progress",
  "ring-progress",
  "semi-circle-progress",
  "burger",
  "nav-link",
  "pagination",
  "table-of-contents",
  "tree",
  "app-shell",
  "aspect-ratio",
  "center",
  "grid",
  "group",
  "simple-grid",
  "blockquote",
  "mark",
  "collapse",
  "divider",
  "marquee",
  "toolbar",
] as const;

const HUB_ROUTES = [
  { path: 'media-preview', categoryId: 'media', description: 'Image editors, sliders, video/audio players, PDF/file previews, waveforms, and live capture primitives.' },
  { path: 'inputs-preview', categoryId: 'inputsExtended', description: 'Labeled inputs, OTP/mask/JSON editors, segmented controls, ratings, range sliders, and color pickers.' },
  { path: 'combobox-preview', categoryId: 'combobox', description: 'Searchable selectors, cascading hierarchies, tree selects, mentions, and tags.' },
  { path: 'overlays-preview', categoryId: 'overlays', description: 'Popovers, tooltips, hover cards, menus, menubars, floating windows, action bars, and scrims.' },
  { path: 'layout-preview', categoryId: 'layout', description: 'Application shells, grids, aspect ratios, centering primitives, and containers.' },
  { path: 'miscellaneous-preview', categoryId: 'miscellaneous', description: 'Disclosure collapses, dividers, marquees, and toolbars.' },
] as const;

const Components = () => {
  return (
    <Routes>
      <Route element={<ComponentsLayout />}>
        <Route index element={<ComponentsOverviewPage />} />
        {LAZY_ROUTES.map(({ path, Component }) => (
          <Route key={path} path={path} element={<Component />} />
        ))}
        {HUB_ROUTES.map((hub) => (
          <Route
            key={hub.path}
            path={hub.path}
            element={<CategoryHubPage categoryId={hub.categoryId} description={hub.description} />}
          />
        ))}
        {DEDICATED_SLUGS.map((slug) => (
          <Route key={slug} path={slug} element={<DedicatedSlugPage slug={slug} />} />
        ))}
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Route>
    </Routes>
  );
};

export default Components;
