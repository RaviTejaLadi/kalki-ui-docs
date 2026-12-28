import React, { useState } from 'react';
import { Badge, Button } from 'kalki-ui';
import { Archive, ArrowRight, BookOpen, Calendar, Check, FileText } from 'lucide-react';

const Gone410: React.FC = () => {
  const [notice, setNotice] = useState<string | null>(null);

  return (
    <section className="mx-auto w-full max-w-4xl overflow-hidden rounded-2xl border border-border border-t-4 border-t-foreground bg-card text-foreground shadow-sm">
      <div className="p-6 sm:p-8 lg:p-10">
        {/* Editorial Eyebrow */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
          <div className="flex items-center gap-2">
            <Badge variant="secondary" size="sm" pill>
              <Archive className="mr-1 h-3 w-3" aria-hidden="true" />
              410 Gone
            </Badge>
            <span className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
              Permanent Removal Notice
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            Sunset Oct 15, 2026
          </span>
        </div>

        {/* Main Sunset Heading */}
        <div className="mt-6 max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            This documentation guide has been archived
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
            The legacy v2 theme API guide was permanently removed following our v3 semantic token architecture launch.
            Old bookmarks will no longer resolve, so please switch to the updated guide below.
          </p>
        </div>

        {/* Visual Redirect Path Strip */}
        <div className="mt-6 flex flex-col gap-3 rounded-xl border border-border bg-muted/40 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="text-[10.5px] font-semibold uppercase tracking-wider text-muted-foreground">Removed URL</p>
            <code className="mt-0.5 block truncate font-mono text-xs text-muted-foreground line-through">
              /docs/v2/legacy-color-overrides
            </code>
          </div>

          <ArrowRight className="hidden h-4 w-4 shrink-0 text-primary sm:block" aria-hidden="true" />

          <div className="min-w-0 sm:text-right">
            <p className="text-[10.5px] font-semibold uppercase tracking-wider text-primary">Replacement URL</p>
            <code className="mt-0.5 block truncate font-mono text-xs font-semibold text-foreground">
              /docs/v3/semantic-surface-tokens
            </code>
          </div>
        </div>

        {/* Recommended Replacement Card */}
        <div className="mt-6 rounded-2xl border border-blue-500/25 bg-blue-500/5 p-5 sm:p-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-500/25 bg-blue-500/10 text-primary">
                <BookOpen className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-primary">Recommended replacement</span>
                  <Badge variant="success" size="sm" pill>
                    Up to date
                  </Badge>
                </div>
                <h3 className="mt-1 text-[1rem] leading-6 font-semibold text-foreground">
                  Semantic Surface Tokens &amp; Migration Guide
                </h3>
                <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                  <li className="inline-flex items-center gap-1">
                    <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
                    Token mapping table
                  </li>
                  <li className="inline-flex items-center gap-1">
                    <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
                    Dark mode examples
                  </li>
                  <li className="inline-flex items-center gap-1">
                    <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
                    5-min codemod steps
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setNotice('Opened changelog summary for v3.0 sunset notes.')}
              >
                <FileText className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                Changelog
              </Button>
              <Button
                type="button"
                variant="primary"
                size="sm"
                onClick={() => setNotice('Navigating to /docs/v3/semantic-surface-tokens.')}
              >
                Read new guide
                <ArrowRight className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </div>
          </div>

          {notice && (
            <p role="status" className="mt-4 border-t border-blue-500/20 pt-3 text-xs font-medium text-primary">
              {notice}
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Gone410;
