import { TableList } from 'kalki-ui';
import React from 'react';
import { docs, columns, componentHierarchyCode, rows } from './data/buttonDocs';
import DocumentationRenderer from '@/components/shared/DocumentationRenderer/DocumentationRenderer';
import { SyntaxHighlighter } from '@/components/shared/SyntaxHighLighter/SyntaxHighLighter';
import ButtonPlayground from '@/components/playground/ButtonPlayground';
import Head from '@/components/Head';
import { IMetaData } from '@/types/metaData';

const metaData: IMetaData = {
  title: 'Button',
  description: 'Trigger an action with a button.',
};

const ButtonPage: React.FC = () => {
  return (
    <div className="container">
      <Head {...metaData} />
      <ButtonPlayground />
      <DocumentationRenderer className="my-4" data={docs} componentName="Button" />
      <div id="props" className="my-8 mb-4 scroll-mt-24 border-b border-border/75 pb-3">
        <p className="docs-eyebrow mb-1">API Reference</p>
        <h2 className="text-lg font-semibold tracking-[-0.02em] text-foreground">Props</h2>
      </div>
      <TableList columns={columns} rows={rows} code CodeColumn={0} />
      <div id="hierarchy" className="mb-3 mt-8 scroll-mt-24 border-b border-border/75 pb-3">
        <p className="docs-eyebrow mb-1">Architecture</p>
        <h2 className="text-lg font-semibold tracking-[-0.02em] text-foreground">Component Hierarchy</h2>
      </div>
      <SyntaxHighlighter code={componentHierarchyCode} language="html" title="Hierarchy" />
    </div>
  );
};

export default ButtonPage;
