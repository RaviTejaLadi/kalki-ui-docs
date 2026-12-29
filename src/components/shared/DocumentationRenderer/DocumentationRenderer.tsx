import React from 'react';
import { SyntaxHighlighter } from '@/components/shared/SyntaxHighLighter/SyntaxHighLighter';
import { docsData, type ExampleLevel } from '@/types/docsData';
import { cn } from '@/utils';
import SnippetDisplay from '../SnippetDisplay';
import ComponentInstallSection from '../ComponentInstallSection';

const LEVEL_STYLES: Record<ExampleLevel, { label: string; className: string }> = {
  basic: {
    label: 'Basic',
    className: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  },
  medium: {
    label: 'Medium',
    className: 'border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300',
  },
  advanced: {
    label: 'Advanced',
    className: 'border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300',
  },
};

function inferLevel(item: docsData, index: number): ExampleLevel {
  if (item.level) return item.level;
  if (index === 0) return 'basic';
  if (index === 1) return 'medium';
  return 'advanced';
}

interface DocumentationRendererProps {
  data: Array<docsData>;
  className?: string;
  componentName?: string;
  importCode?: string;
  deepImport?: string;
}

const DocumentationRenderer: React.FC<DocumentationRendererProps> = ({
  data,
  className,
  componentName,
  importCode,
  deepImport,
}) => {
  return (
    <div className={cn('w-full min-w-0', className)}>
      {componentName ? (
        <ComponentInstallSection componentName={componentName} importCode={importCode} deepImport={deepImport} />
      ) : null}

      {data?.length > 0 && (
        <section id="examples" className="my-8 scroll-mt-24 space-y-7" aria-label="Examples">
          <div className="border-b border-border/75 pb-3">
            <p className="docs-eyebrow mb-1">Recipes</p>
            <h2 className="text-lg font-semibold tracking-[-0.02em] text-foreground">Examples</h2>
          </div>

          {data.map((item: docsData, index: number) => {
            const slug = item.title
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, '-')
              .replace(/(^-|-$)/g, '');
            const levelInfo = LEVEL_STYLES[inferLevel(item, index)];
            return (
              <div className="w-full min-w-0 scroll-mt-24" key={`${item.title}-${index}`} id={`example-${slug}`}>
                <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] font-semibold tabular-nums text-muted-foreground/70">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-[15px] font-semibold tracking-[-0.015em] text-foreground">{item.title}</h3>
                    <span
                      className={cn(
                        'inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em]',
                        levelInfo.className
                      )}
                    >
                      {levelInfo.label}
                    </span>
                  </div>
                </div>
                {item.desc ? (
                  <p className="mb-3 max-w-2xl text-xs leading-relaxed text-muted-foreground">{item.desc}</p>
                ) : null}
                <SnippetDisplay
                  snippet={item.snippet}
                  highlighter={<SyntaxHighlighter code={item.code.trim()} language="tsx" title={item.title} />}
                />
              </div>
            );
          })}
        </section>
      )}
    </div>
  );
};

export default DocumentationRenderer;
