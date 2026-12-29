import { TableList } from 'kalki-ui';
import { docs, columns, rows } from './data/breadcrumbData';
import DocumentationRenderer from '@/components/shared/DocumentationRenderer/DocumentationRenderer';
import BreadcrumbPlayground from '@/components/playground/BreadcrumbPlayground';

const BreadcrumbPage = () => {
  return (
    <div className="container">
      <BreadcrumbPlayground />
      <DocumentationRenderer className="my-4" data={docs} componentName="Breadcrumb" />
      <div id="props" className="my-8 mb-4 scroll-mt-24 border-b border-border/75 pb-3">
        <p className="docs-eyebrow mb-1">API Reference</p>
        <h2 className="text-lg font-semibold tracking-[-0.02em] text-foreground">Props</h2>
      </div>
      <TableList columns={columns} rows={rows} code CodeColumn={0} />
    </div>
  );
};

export default BreadcrumbPage;
