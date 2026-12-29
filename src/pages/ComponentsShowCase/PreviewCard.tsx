import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface PreviewCardProps {
  name: string;
  description?: string;
  href?: string;
  preview: React.ReactNode;
}

export function PreviewCard({ name, description, href, preview }: PreviewCardProps) {
  return (
    <article className="docs-elevated-card group relative flex w-full min-w-0 flex-col hover:z-10 focus-within:z-20">
      <div className="flex items-start justify-between gap-2 rounded-t-2xl border-b border-border/75 bg-card/95 px-4 py-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-1 sm:flex" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-[#ff5f57]/75" />
              <span className="h-2 w-2 rounded-full bg-[#febc2e]/75" />
              <span className="h-2 w-2 rounded-full bg-[#28c840]/75" />
            </div>
            {href ? (
              <Link
                to={href}
                className="truncate text-[13.5px] font-semibold tracking-[-0.01em] text-foreground transition-colors hover:text-[var(--docs-accent)]"
              >
                {name}
              </Link>
            ) : (
              <h3 className="truncate text-[13.5px] font-semibold tracking-[-0.01em] text-foreground">{name}</h3>
            )}
          </div>
          {description ? (
            <p className="mt-1 line-clamp-2 text-[11.5px] leading-snug text-muted-foreground">{description}</p>
          ) : null}
        </div>
        {href ? (
          <Link
            to={href}
            aria-label={`Open ${name} documentation`}
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-border/70 bg-muted/45 text-muted-foreground transition-colors hover:border-[var(--docs-accent)]/40 hover:bg-[var(--docs-wash)] hover:text-[var(--docs-accent)]"
          >
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        ) : null}
      </div>

      <div
        data-playground-stage=""
        className="docs-demo-stage-dots flex min-w-0 items-center justify-center overflow-visible rounded-b-2xl px-4 py-6 sm:px-5 sm:py-7"
      >
        <div className="flex w-full min-w-0 max-w-full flex-wrap items-center justify-center">{preview}</div>
      </div>
    </article>
  );
}
