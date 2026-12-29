import React from 'react';
import { TableList } from 'kalki-ui';
import Head from '@/components/Head';
import CheckboxPlayground from '@/components/playground/CheckboxPlayground';
import DocumentationRenderer from '@/components/shared/DocumentationRenderer/DocumentationRenderer';
import { columns, docs, rows } from './data/checkboxDocs';

const CheckboxPage: React.FC = () => (
  <div className="container">
    <Head title="Checkbox" description="Native accessible checkbox with macOS styling and indeterminate support." />
    <CheckboxPlayground />
    <DocumentationRenderer className="my-4" data={docs} componentName="Checkbox" deepImport="checkbox" />
    <div id="props" className="my-8 mb-4 scroll-mt-24 border-b border-border/75 pb-3">
      <p className="docs-eyebrow mb-1">API Reference</p>
      <h2 className="text-lg font-semibold tracking-[-0.02em] text-foreground">Props</h2>
    </div>
    <TableList columns={columns} rows={rows} code CodeColumn={0} />
  </div>
);

export default CheckboxPage;
