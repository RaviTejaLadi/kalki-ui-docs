import React, { useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

interface SnippetDisplayProps {
  snippet: ReactNode;
  highlighter: ReactNode;
}

const SnippetDisplay: React.FC<SnippetDisplayProps> = ({ snippet, highlighter }) => {
  const [codeOpen, setCodeOpen] = useState(false);

  return (
    <div className="flex h-auto w-full max-w-full flex-col overflow-hidden rounded-lg border bg-background dark:border-gray-200/10">
      <div className="flex h-auto w-full min-w-0">
        <div
          className="relative flex w-full min-w-0 items-center bg-[radial-gradient(circle,_rgba(148,163,184,0.35)_1px,_transparent_1px)] [background-size:16px_16px]"
        >
          <div className="flex min-h-[88px] w-full min-w-0 items-center overflow-x-auto p-2.5 sm:p-4">
            <div className="w-full min-w-0 max-w-full">{snippet}</div>
          </div>
        </div>
      </div>
      <details className="group/code border-t border-border" onToggle={(event) => setCodeOpen(event.currentTarget.open)}>
        <summary className="flex min-h-9 cursor-pointer list-none items-center gap-1.5 px-3 text-xs font-semibold text-muted-foreground hover:bg-muted/50 hover:text-foreground [&::-webkit-details-marker]:hidden">
          <ChevronDown size={14} aria-hidden="true" className="group-open/code:rotate-180" />
          View code
        </summary>
        {codeOpen && <div className="min-w-0 border-t border-border">{highlighter}</div>}
      </details>
    </div>
  );
};

export default SnippetDisplay;
