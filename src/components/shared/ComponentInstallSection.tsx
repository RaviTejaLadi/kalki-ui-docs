import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SyntaxHighlighter } from '@/components/shared/SyntaxHighLighter/SyntaxHighLighter';

interface ComponentInstallSectionProps {
  componentName: string;
  importCode?: string;
  deepImport?: string;
}

export default function ComponentInstallSection({
  componentName,
  importCode,
  deepImport,
}: ComponentInstallSectionProps) {
  const source = deepImport ? `kalki-ui/${deepImport}` : 'kalki-ui';
  const usageCode = importCode ?? `import { ${componentName} } from "${source}";`;

  return (
    <section id="import" className="my-7 scroll-mt-24" aria-labelledby="component-import-heading">
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div className="flex items-center gap-2.5">
          <h2 id="component-import-heading" className="text-base font-semibold tracking-[-0.015em] text-foreground">
            Import
          </h2>
          <span className="rounded-full border border-border/80 bg-muted/70 px-2 py-0.5 font-mono text-[10.5px] font-medium text-muted-foreground">
            {source}
          </span>
        </div>
        <Link
          to="/get-started"
          className="inline-flex items-center gap-1 rounded-full border border-border/80 bg-card px-2.5 py-1 text-xs font-medium text-muted-foreground shadow-sm transition-colors hover:border-[var(--docs-accent)]/40 hover:text-[var(--docs-accent)]"
        >
          Install guide
          <ArrowUpRight className="size-3" aria-hidden="true" />
        </Link>
      </div>
      <SyntaxHighlighter code={usageCode} language="tsx" title="Import" />
    </section>
  );
}
