import React from 'react';

interface PreviewCardProps {
  name: string;
  preview: React.ReactNode;
}

export function PreviewCard({ name, preview }: PreviewCardProps) {
  return (
    <article className="flex min-w-0 flex-col gap-2.5 rounded-lg border border-border bg-card p-3">
      <h3 className="mb-1 text-sm font-semibold text-foreground">{name}</h3>
      <div className="flex min-h-24 min-w-0 flex-1 flex-wrap items-center [justify-content:safe_center] overflow-x-auto rounded-md border border-border bg-muted/30 p-2">
        {preview}
      </div>
    </article>
  );
}
