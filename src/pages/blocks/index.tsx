import { Navigate, Route, Routes } from 'react-router-dom';
import React from 'react';
import HeroSectionPage from './HeroSectionPage/HeroSectionPage';
import BlocksLayout from '@/components/Layout/BlocksLayout/BlocksLayout';
import BlocksOverViewPage from './BlocksOverViewPage';
import CardsPage from './CardsPage/CardsPage';
import ErrorPages from './ErrorPages/ErrorPages';

interface RouteConfig {
  path: string;
  Component: React.ComponentType;
}

const ROUTES: RouteConfig[] = [
  { path: 'hero-section', Component: HeroSectionPage },
  { path: 'cards', Component: CardsPage },
  { path: 'error-pages', Component: ErrorPages },
];

const Blocks = () => {
  return (
    <Routes>
      <Route element={<BlocksLayout />}>
        <Route index element={<BlocksOverViewPage />} />
        {ROUTES.map(({ path, Component }: RouteConfig) => (
          <Route key={path} path={path} element={<Component />} />
        ))}
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Route>
    </Routes>
  );
};

export default Blocks;
