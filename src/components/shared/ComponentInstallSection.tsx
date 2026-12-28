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
    <section className="my-5" aria-labelledby="component-import-heading">
      <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 id="component-import-heading" className="text-sm font-semibold">
          Import
        </h2>
        <Link to="/get-started" className="docs-link text-xs">
          Install Kalki UI
        </Link>
      </div>
      <SyntaxHighlighter code={usageCode} language="tsx" />
    </section>
  );
}
