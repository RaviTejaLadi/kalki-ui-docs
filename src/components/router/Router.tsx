import { BrowserRouter, RouteObject, useLocation, useRoutes, Navigate } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { RouteProgressBar } from '@/components/shared/Loading';
import ErrorBoundary from '../Error/ErrorBoundary';
import { AppLayout } from './AppLayout';
const ComponentsShowCase = lazy(() => import('@/pages/ComponentsShowCase/ComponentsShowCase'));

const Home = lazy(() => import('@/pages/homePage/HomePage'));
const GetStarted = lazy(() => import('@/pages/getStartedPage/GetStartedPage'));
const Components = lazy(() => import('@/pages/componentsPage/componentsPage'));
const NotFoundScreen = lazy(() => import('@/pages/NotFound'));
const Blocks = lazy(() => import('@/pages/blocks'));
const Ecosystem = lazy(() => import('@/pages/ecosystem/EcosystemPage'));
const EcosystemDetail = lazy(() => import('@/pages/ecosystem/EcosystemDetailPage'));

// const DevOnly = ({ children }: { children: ReactNode }) => {
//   if (import.meta.env.MODE !== 'development') {
//     return null;
//   }
//   return <Fragment>{children}</Fragment>;
// };

const AppRoutes = () => {
  const routes: RouteObject[] = [
    {
      path: '/',
      element: <AppLayout />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: 'get-started',
          element: <GetStarted />,
        },
        {
          path: 'components/*',
          element: <Components />,
        },
        {
          path: '/components-showcase',
          element: <ComponentsShowCase />,
        },
        {
          path: '/blocks/*',
          element: <Blocks />,
        },
        {
          path: 'ecosystem',
          element: <Ecosystem />,
        },
        {
          path: 'ecosystem/:slug',
          element: <EcosystemDetail />,
        },
        {
          path: '404',
          element: <NotFoundScreen />,
        },
        {
          path: '*',
          element: <Navigate to="/404" replace />,
        },
      ],
    },
  ];

  return useRoutes(routes);
};

const RoutedBoundary = () => {
  const { pathname } = useLocation();
  return (
    <ErrorBoundary resetKey={pathname}>
      <AppRoutes />
    </ErrorBoundary>
  );
};

const Router = () => {
  return (
    <BrowserRouter>
      <Suspense fallback={<RouteProgressBar />}>
        <RoutedBoundary />
      </Suspense>
    </BrowserRouter>
  );
};

export default Router;
