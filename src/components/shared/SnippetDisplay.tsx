import React, { useState, type ReactNode } from 'react';
import { ChevronDown, Code2 } from 'lucide-react';

interface SnippetDisplayProps {
  snippet: ReactNode;
  highlighter: ReactNode;
}

const SnippetDisplay: React.FC<SnippetDisplayProps> = ({ snippet, highlighter }) => {
  const [codeOpen, setCodeOpen] = useState(false);

  return (
    <div className="flex h-auto w-full max-w-full flex-col overflow-hidden rounded-xl border border-border/85 bg-card shadow-sm">
      <div className="docs-demo-stage flex min-h-[100px] w-full min-w-0 items-center overflow-x-auto p-4 sm:p-6">
        <div className="w-full min-w-0 max-w-full">{snippet}</div>
      </div>
      <details
        className="group/code border-t border-border/75"
        onToggle={(event) => setCodeOpen(event.currentTarget.open)}
      >
        <summary className="flex min-h-9 cursor-pointer list-none items-center gap-2 px-4 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground [&::-webkit-details-marker]:hidden">
          <Code2 size={14} aria-hidden="true" />
          <span>{codeOpen ? 'Hide code' : 'View code'}</span>
          <ChevronDown
            size={14}
            aria-hidden="true"
            className="ml-auto transition-transform duration-150 group-open/code:rotate-180"
          />
        </summary>
        {codeOpen ? <div className="min-w-0 border-t border-border/75 p-3">{highlighter}</div> : null}
      </details>
    </div>
  );
};

export default SnippetDisplay;
