import React from 'react';
import { TableList } from 'kalki-ui';
import Head from '@/components/Head';
import DocumentationRenderer from '@/components/shared/DocumentationRenderer/DocumentationRenderer';
import { docsData } from '@/types/docsData';
import extractedProps from './extractedProps.json';

export const PROPS_COLUMNS = ['Name', 'Type', 'Default', 'Description'];

export interface DedicatedSpec {
  name: string;
  title: string;
  entry: string;
  description: string;
  playground: React.ReactNode;
  docs: docsData[];
}

const propsMap = extractedProps as Record<string, string[][]>;

export const DedicatedDocPage: React.FC<{ spec: DedicatedSpec }> = ({ spec }) => {
  const rows = propsMap[spec.name] ?? [];

  return (
    <div className="container">
      <Head title={spec.title} description={spec.description} />
      {spec.playground}
      <DocumentationRenderer
        className="my-4"
        data={spec.docs}
        componentName={spec.name}
        deepImport={spec.entry}
      />
      <div id="props" className="my-8 mb-4 scroll-mt-24 border-b border-border/75 pb-3">
        <p className="docs-eyebrow mb-1">API Reference</p>
        <h2 className="text-lg font-semibold tracking-[-0.02em] text-foreground">Props</h2>
      </div>
      <TableList columns={PROPS_COLUMNS} rows={rows} code CodeColumn={0} />
    </div>
  );
};

export default DedicatedDocPage;
