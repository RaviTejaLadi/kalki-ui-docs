import type { Plugin } from 'vite';
import { routeMetadata } from '../src/routeMetadata';
import { siteName, siteOrigin, socialImage } from '../src/seo';

function escapeMarkup(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function pageHtml(html: string, path: string, title: string, description: string) {
  const url = siteOrigin + path;
  const fullTitle = `${title  } | ${  siteName}`;
  const meta = (attribute: string, name: string, value: string) =>
    `<meta data-rh="true" ${attribute}="${name}" content="${escapeMarkup(value)}" />`;

  const tags = [
    `<title>${escapeMarkup(fullTitle)}</title>`,
    meta('name', 'description', description),
    path === '/404'
      ? meta('name', 'robots', 'noindex')
      : `<link data-rh="true" rel="canonical" href="${escapeMarkup(url)}" />`,
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', siteName),
    meta('property', 'og:title', fullTitle),
    meta('property', 'og:description', description),
    meta('property', 'og:url', url),
    meta('property', 'og:image', socialImage),
    meta('property', 'og:image:alt', 'Kalki UI logo'),
    meta('name', 'twitter:card', 'summary'),
    meta('name', 'twitter:title', fullTitle),
    meta('name', 'twitter:description', description),
    meta('name', 'twitter:image', socialImage),
    meta('name', 'twitter:image:alt', 'Kalki UI logo'),
  ];

  return html.replace('<title>Kalki UI</title>', () => tags.join('\n  '));
}

export function seoPages(): Plugin {
  return {
    name: 'kalki-seo-pages',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const entry = bundle['index.html'];
      if (entry?.type !== 'asset' || typeof entry.source !== 'string') {
        throw new Error('Could not find the built HTML entry for SEO metadata.');
      }

      const template = entry.source;
      for (const [path, { title, description }] of routeMetadata) {
        const source = pageHtml(template, path, title, description);
        if (path === '/') {
          entry.source = source;
        } else {
          this.emitFile({ type: 'asset', fileName: `${path.slice(1)  }.html`, source });
        }
      }

      const urls = [...routeMetadata.keys()].filter((path) => path !== '/404').sort();
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source:
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${ 
          urls.map((path) => `  <url><loc>${escapeMarkup(siteOrigin + path)}</loc></url>`).join('\n') 
          }\n</urlset>\n`,
      });
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\nSitemap: ${siteOrigin}/sitemap.xml\n`,
      });
    },
  };
}
