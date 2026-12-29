import { Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import ScrollToTop from '@/components/shared/ScrollToTop';
import { RouteProgressBar } from '../shared/Loading';
import { Navbar } from '../shared/TopBar/NavBar';
import Head from '@/components/Head';
import { FooterSection } from '@/pages/homePage/FooterSection';

export const AppLayout = () => {
  const { pathname } = useLocation();
  const hasSidebarLayout = pathname.startsWith('/components/') || pathname === '/components' || pathname.startsWith('/blocks');
  const isHome = pathname === '/';

  return (
    <div className="docs-shell relative flex min-h-screen flex-col overflow-x-hidden bg-background">
      <Head />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-2 focus:z-[60] focus:rounded-md focus:bg-card focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <div className="fixed left-0 right-0 top-0 z-50 h-14">
        <Navbar />
      </div>
      <main id="main-content" tabIndex={-1} className="flex min-w-0 flex-grow flex-col overflow-x-hidden pt-14">
        <Suspense fallback={<RouteProgressBar />}>
          <Outlet />
        </Suspense>
        {!hasSidebarLayout && !isHome && <FooterSection className="mt-12" />}
        <ScrollToTop variant="outline" />
      </main>
    </div>
  );
};
