import { useState } from 'react';
import { Badge } from 'kalki-ui';
import { Github, Globe, Layers, Linkedin, Mail, Twitter } from 'lucide-react';

const SITEMAP_COLUMNS = [
  {
    title: 'Product',
    links: ['Overview', 'Design Tokens', 'Components', 'Blocks Library', 'Changelog'],
  },
  {
    title: 'Developers',
    links: ['Documentation', 'CLI Reference', 'API Status', 'Starter Templates', 'Migration Guide'],
  },
  {
    title: 'Company',
    links: ['About', 'Customers', 'Journal', 'Careers', 'Brand Assets'],
  },
  {
    title: 'Legal',
    links: ['Privacy Policy', 'Terms of Service', 'Cookie Settings', 'Security', 'DPA'],
  },
];

const LOCALES = ['English (US)', 'Deutsch', 'Français', '日本語'] as const;

const SitemapFooter = () => {
  const [localeIndex, setLocaleIndex] = useState(0);
  const [selectedLink, setSelectedLink] = useState<string | null>(null);

  const cycleLocale = () => {
    setLocaleIndex((prev) => (prev + 1) % LOCALES.length);
  };

  return (
    <footer className="border-t border-border bg-card text-foreground">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="col-span-2 sm:col-span-4 lg:col-span-4">
            <div className="inline-flex items-center gap-2 text-sm font-bold tracking-[-0.02em] text-foreground">
              <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
                <Layers className="size-4" aria-hidden="true" />
              </span>
              <span>Kalki Systems</span>
            </div>

            <p className="mt-4 max-w-xs text-xs leading-relaxed text-muted-foreground sm:text-sm">
              Accessible interface primitives, adaptive tokens, and production layouts built for modern engineering
              teams worldwide.
            </p>

            <div className="mt-5 flex items-center gap-2">
              {[
                { label: 'GitHub', icon: Github },
                { label: 'Twitter', icon: Twitter },
                { label: 'LinkedIn', icon: Linkedin },
                { label: 'Email', icon: Mail },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <button
                    key={social.label}
                    type="button"
                    aria-label={social.label}
                    onClick={() => setSelectedLink(`Opened ${social.label} profile link`)}
                    className="inline-flex size-8 items-center justify-center rounded-lg border border-border/80 bg-background text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    <Icon className="size-4" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Four Grouped Sitemap Columns */}
          {SITEMAP_COLUMNS.map((column) => (
            <div key={column.title} className="col-span-1 lg:col-span-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">{column.title}</h3>
              <ul className="mt-3.5 space-y-2.5">
                {column.links.map((label) => (
                  <li key={label}>
                    <button
                      type="button"
                      onClick={() => setSelectedLink(`${column.title} → ${label}`)}
                      className="text-left text-xs text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Utility Row */}
        <div className="mt-12 flex flex-col gap-4 border-t border-border/80 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            <span>© 2026 Kalki Systems Inc. All rights reserved.</span>
            {selectedLink && (
              <Badge variant="outline" size="sm" pill>
                {selectedLink}
              </Badge>
            )}
          </div>

          <button
            type="button"
            onClick={cycleLocale}
            className="inline-flex w-fit items-center gap-2 rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
          >
            <Globe className="size-3.5 text-muted-foreground" aria-hidden="true" />
            <span>{LOCALES[localeIndex]}</span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default SitemapFooter;
