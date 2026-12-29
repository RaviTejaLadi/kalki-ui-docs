import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { DedicatedDocPage } from './DedicatedDocPage';
import { allDedicatedSpecs } from './specs';

export const DedicatedSlugPage: React.FC<{ slug?: string }> = ({ slug: slugProp }) => {
  const params = useParams();
  const key = slugProp ?? params.slug ?? '';
  const spec = allDedicatedSpecs[key];
  if (!spec) return <Navigate to="/404" replace />;
  return <DedicatedDocPage spec={spec} />;
};

export default DedicatedSlugPage;
