import React, { useState, type ReactNode } from 'react';
import { ChevronDown, Code2 } from 'lucide-react';

interface SnippetDisplayProps {
  snippet: ReactNode;
  highlighter: ReactNode;
}

const SnippetDisplay: React.FC<SnippetDisplayProps> = ({ snippet, highlighter }) => {
  const [codeOpen, setCodeOpen] = useState(false);

  return (
    <div className="relative flex h-auto w-full max-w-full flex-col rounded-2xl border border-border/85 bg-card shadow-[var(--docs-shadow-card)] transition-shadow duration-150 hover:z-10 hover:shadow-[var(--docs-shadow-card-hover)] focus-within:z-20">
      <div
        data-playground-stage=""
        className="docs-demo-stage-dots flex min-h-[124px] w-full min-w-0 items-center justify-center overflow-visible rounded-t-2xl px-5 py-7 sm:px-8 sm:py-8"
      >
        <div className="flex w-full min-w-0 max-w-full flex-wrap items-center justify-center">{snippet}</div>
      </div>
      <details
        className="group/code rounded-b-2xl border-t border-border/80 bg-card/95"
        onToggle={(event) => setCodeOpen(event.currentTarget.open)}
      >
        <summary className="flex min-h-10 cursor-pointer list-none items-center gap-2 rounded-b-2xl px-4 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground group-open/code:rounded-b-none [&::-webkit-details-marker]:hidden">
          <Code2 size={14} className="text-[var(--docs-accent)]" aria-hidden="true" />
          <span>{codeOpen ? 'Hide code' : 'View code'}</span>
          <ChevronDown
            size={14}
            aria-hidden="true"
            className="ml-auto transition-transform duration-150 group-open/code:rotate-180"
          />
        </summary>
        {codeOpen ? <div className="min-w-0 overflow-x-auto rounded-b-2xl border-t border-border/75 bg-muted/20 p-3 sm:p-4">{highlighter}</div> : null}
      </details>
    </div>
  );
};

export default SnippetDisplay;
