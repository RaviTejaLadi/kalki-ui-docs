import { Suspense } from 'react';
// import TopBar from '../shared/TopBar/TopBar';
import { Outlet } from 'react-router-dom';
import ScrollToTop from '@/components/shared/ScrollToTop';
import Loading from '../shared/Loading';
import { Navbar } from '../shared/TopBar/NavBar';
import Head from '@/components/Head';

export const AppLayout = () => {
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
      <main id="main-content" tabIndex={-1} className="min-w-0 flex-grow overflow-x-hidden pt-14">
        <Suspense fallback={<Loading />}>
          <Outlet />
          <ScrollToTop variant="outline" />
        </Suspense>
      </main>
    </div>
  );
};
