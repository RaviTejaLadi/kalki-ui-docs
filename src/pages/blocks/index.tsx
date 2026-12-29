import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import BlocksLayout from '@/components/Layout/BlocksLayout/BlocksLayout';
import { RouteProgressBar } from '@/components/shared/Loading';
import BlocksOverViewPage from './BlocksOverViewPage';
import { BlocksCategoryPage } from './BlocksCategoryPage';

const HeroSectionRoute = lazy(async () => {
  const { heroSectionBlocks } = await import('./data/heroSectionData');
  return { default: () => <BlocksCategoryPage categoryId="hero-section" blocks={heroSectionBlocks} /> };
});

const NavigationRoute = lazy(async () => {
  const { navigationBlocks } = await import('./data/navigationData');
  return { default: () => <BlocksCategoryPage categoryId="navigation" blocks={navigationBlocks} /> };
});

const FeaturesRoute = lazy(async () => {
  const { featuresBlocks } = await import('./data/featuresData');
  return { default: () => <BlocksCategoryPage categoryId="features" blocks={featuresBlocks} /> };
});

const CardsRoute = lazy(async () => {
  const { cardsBlocks } = await import('./data/cardsData');
  return { default: () => <BlocksCategoryPage categoryId="cards" blocks={cardsBlocks} /> };
});

const PricingRoute = lazy(async () => {
  const { pricingBlocks } = await import('./data/pricingData');
  return { default: () => <BlocksCategoryPage categoryId="pricing" blocks={pricingBlocks} /> };
});

const SocialProofRoute = lazy(async () => {
  const { socialProofBlocks } = await import('./data/socialProofData');
  return { default: () => <BlocksCategoryPage categoryId="social-proof" blocks={socialProofBlocks} /> };
});

const AuthFormsRoute = lazy(async () => {
  const { authFormsBlocks } = await import('./data/authFormsData');
  return { default: () => <BlocksCategoryPage categoryId="auth-forms" blocks={authFormsBlocks} /> };
});

const DashboardsRoute = lazy(async () => {
  const { dashboardsBlocks } = await import('./data/dashboardsData');
  return { default: () => <BlocksCategoryPage categoryId="dashboards" blocks={dashboardsBlocks} /> };
});

const ContentRoute = lazy(async () => {
  const { contentBlocks } = await import('./data/contentData');
  return { default: () => <BlocksCategoryPage categoryId="content" blocks={contentBlocks} /> };
});

const ErrorPagesRoute = lazy(async () => {
  const { errorPagesBlocks } = await import('./data/errorPagesData');
  return { default: () => <BlocksCategoryPage categoryId="error-pages" blocks={errorPagesBlocks} /> };
});

const MediaStudioRoute = lazy(async () => {
  const { mediaStudioBlocks } = await import('./data/mediaStudioData');
  return { default: () => <BlocksCategoryPage categoryId="media-studio" blocks={mediaStudioBlocks} /> };
});

const FileCaptureRoute = lazy(async () => {
  const { fileCaptureBlocks } = await import('./data/fileCaptureData');
  return { default: () => <BlocksCategoryPage categoryId="file-capture" blocks={fileCaptureBlocks} /> };
});

const ColorDesignRoute = lazy(async () => {
  const { colorDesignBlocks } = await import('./data/colorDesignData');
  return { default: () => <BlocksCategoryPage categoryId="color-design" blocks={colorDesignBlocks} /> };
});

const AdvancedInputsRoute = lazy(async () => {
  const { advancedInputsBlocks } = await import('./data/advancedInputsData');
  return { default: () => <BlocksCategoryPage categoryId="advanced-inputs" blocks={advancedInputsBlocks} /> };
});

const ComboboxPickersRoute = lazy(async () => {
  const { comboboxPickersBlocks } = await import('./data/comboboxPickersData');
  return { default: () => <BlocksCategoryPage categoryId="combobox-pickers" blocks={comboboxPickersBlocks} /> };
});

const OverlaysWorkspaceRoute = lazy(async () => {
  const { overlaysWorkspaceBlocks } = await import('./data/overlaysWorkspaceData');
  return { default: () => <BlocksCategoryPage categoryId="overlays-workspace" blocks={overlaysWorkspaceBlocks} /> };
});

const DataTelemetryRoute = lazy(async () => {
  const { dataTelemetryBlocks } = await import('./data/dataTelemetryData');
  return { default: () => <BlocksCategoryPage categoryId="data-telemetry" blocks={dataTelemetryBlocks} /> };
});

const NavigationHierarchyRoute = lazy(async () => {
  const { navigationHierarchyBlocks } = await import('./data/navigationHierarchyData');
  return { default: () => <BlocksCategoryPage categoryId="navigation-hierarchy" blocks={navigationHierarchyBlocks} /> };
});

const LayoutPatternsRoute = lazy(async () => {
  const { layoutPatternsBlocks } = await import('./data/layoutPatternsData');
  return { default: () => <BlocksCategoryPage categoryId="layout-patterns" blocks={layoutPatternsBlocks} /> };
});

const FeedbackContentRoute = lazy(async () => {
  const { feedbackContentBlocks } = await import('./data/feedbackContentData');
  return { default: () => <BlocksCategoryPage categoryId="feedback-content" blocks={feedbackContentBlocks} /> };
});

const ROUTES = [
  { path: 'hero-section', Component: HeroSectionRoute },
  { path: 'navigation', Component: NavigationRoute },
  { path: 'features', Component: FeaturesRoute },
  { path: 'cards', Component: CardsRoute },
  { path: 'pricing', Component: PricingRoute },
  { path: 'social-proof', Component: SocialProofRoute },
  { path: 'auth-forms', Component: AuthFormsRoute },
  { path: 'dashboards', Component: DashboardsRoute },
  { path: 'content', Component: ContentRoute },
  { path: 'error-pages', Component: ErrorPagesRoute },
  { path: 'media-studio', Component: MediaStudioRoute },
  { path: 'file-capture', Component: FileCaptureRoute },
  { path: 'color-design', Component: ColorDesignRoute },
  { path: 'advanced-inputs', Component: AdvancedInputsRoute },
  { path: 'combobox-pickers', Component: ComboboxPickersRoute },
  { path: 'overlays-workspace', Component: OverlaysWorkspaceRoute },
  { path: 'data-telemetry', Component: DataTelemetryRoute },
  { path: 'navigation-hierarchy', Component: NavigationHierarchyRoute },
  { path: 'layout-patterns', Component: LayoutPatternsRoute },
  { path: 'feedback-content', Component: FeedbackContentRoute },
];

const Blocks = () => {
  return (
    <Suspense fallback={<RouteProgressBar />}>
      <Routes>
        <Route element={<BlocksLayout />}>
          <Route index element={<BlocksOverViewPage />} />
          {ROUTES.map(({ path, Component }) => (
            <Route key={path} path={path} element={<Component />} />
          ))}
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Route>
      </Routes>
    </Suspense>
  );
};

export default Blocks;
