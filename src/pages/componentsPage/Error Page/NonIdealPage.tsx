import { ErrorPage, TableList } from 'kalki-ui';
import ErrorPagePlayground from '@/components/playground/ErrorPagePlayground';
import DocumentationRenderer from '@/components/shared/DocumentationRenderer/DocumentationRenderer';
import type { docsData } from '@/types/docsData';

const errorDocs: docsData[] = [
  {
    level: 'basic',
    title: 'Standard 404 Not Found Screen',
    desc: 'Drop-in recovery view with default back and home actions.',
    code: `import { ErrorPage } from 'kalki-ui';\n\n<ErrorPage variant="404" />`,
    snippet: <div className="w-full max-w-lg overflow-hidden rounded-xl border border-border"><ErrorPage variant="404" /></div>,
  },
  {
    level: 'medium',
    title: 'Role-Gated 403 Forbidden Handler',
    desc: 'Wire custom router callbacks so unauthorized users can return safely.',
    code: `<ErrorPage\n  variant="403"\n  onGoBack={() => navigate(-1)}\n  onBackToHome={() => navigate('/')}\n/>`,
    snippet: <div className="w-full max-w-lg overflow-hidden rounded-xl border border-border"><ErrorPage variant="403" onGoBack={() => {}} onBackToHome={() => {}} /></div>,
  },
  {
    level: 'advanced',
    title: 'Scheduled 503 Maintenance Page with Status Link',
    desc: 'Pair `onLearnMore` with your external status page URL during downtime windows.',
    code: `<ErrorPage\n  variant="503"\n  onBackToHome={() => navigate('/')}\n  onLearnMore={() => window.open('https://status.example.com', '_blank')}\n/>`,
    snippet: <div className="w-full max-w-lg overflow-hidden rounded-xl border border-border"><ErrorPage variant="503" onBackToHome={() => {}} onLearnMore={() => {}} /></div>,
  },
];

const NonIdealPage = () => {
  const columns = ['Name', 'Type', 'Default', 'Description'];
  const rows = [
    ['variant', '"401" | "403" | "404" | "500" | "503"', '"404"', 'Defines the error type and visual styling variant'],
    ['onGoBack', '() => void', 'window.history.back()', 'Callback function triggered when "Go Back" button is clicked'],
    [
      'onBackToHome',
      '() => void',
      '() => window.location.href = "/"',
      'Callback function triggered when "Back to Home" button is clicked',
    ],
    [
      'onLearnMore',
      '() => void',
      '() => console.log("Learn more clicked")',
      'Callback function triggered when "Learn more" button is clicked (503 variant only)',
    ],
  ];

  return (
    <div className="container">
      <ErrorPagePlayground />
      <DocumentationRenderer data={errorDocs} componentName="ErrorPage" deepImport="error-page" />
      <div id="props" className="my-8 mb-4 scroll-mt-24 border-b border-border/75 pb-3">
        <p className="docs-eyebrow mb-1">API Reference</p>
        <h2 className="text-lg font-semibold tracking-[-0.02em] text-foreground">Props</h2>
      </div>
      <TableList columns={columns} rows={rows} code CodeColumn={0} />
    </div>
  );
};

export default NonIdealPage;
