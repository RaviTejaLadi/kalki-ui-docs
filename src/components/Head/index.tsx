import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { canonicalPath, siteDescription, siteName, siteOrigin, socialImage } from '@/seo';
import { routeMetadata } from '@/routeMetadata';
import { IMetaData } from '@/types/metaData';

export default function Head({ title, description }: Partial<IMetaData>) {
  const { pathname } = useLocation();
  const path = canonicalPath(pathname);
  const page = routeMetadata.get(path);
  const pageTitle = `${title || page?.title || 'Documentation'} | ${siteName}`;
  const summary = description?.replace(/\s+/g, ' ').trim() || page?.description || siteDescription;
  const url = siteOrigin + path;

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={summary} />
      {path === '/404' ? <meta name="robots" content="noindex" /> : <link rel="canonical" href={url} />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={summary} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={socialImage} />
      <meta property="og:image:alt" content="Kalki UI logo" />
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={summary} />
      <meta name="twitter:image" content={socialImage} />
      <meta name="twitter:image:alt" content="Kalki UI logo" />
    </Helmet>
  );
}
