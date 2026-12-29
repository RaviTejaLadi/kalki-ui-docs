import { TableList, Div } from 'kalki-ui';
import React from 'react';
import { docs, columns, rows, componentHierarchyCode } from './data/linkButtonDocs';
import DocumentationRenderer from '@/components/shared/DocumentationRenderer/DocumentationRenderer';
import { SyntaxHighlighter } from '@/components/shared/SyntaxHighLighter/SyntaxHighLighter';
import { IMetaData } from '@/types/metaData';
import Head from '@/components/Head';
import LinkButtonPlayground from '@/components/playground/LinkButtonPlayground';

const metaData: IMetaData = {
  title: 'Link Button',
  description: `Button is used to perform various actions when interacted with by users. It’s one of the most common
          interactive elements in web applications and websites. The button can trigger actions such as form
          submissions, invoking JavaScript functions, or navigation, among other behaviors.`,
};
const LinkButtonPage: React.FC = () => {
  return (
    <div className="container">
      <Head {...metaData} />
      <LinkButtonPlayground />
      <DocumentationRenderer className="my-4" data={docs} componentName="LinkButton" />
      <div id="props" className="my-8 mb-4 scroll-mt-24 border-b border-border/75 pb-3">
        <p className="docs-eyebrow mb-1">API Reference</p>
        <h2 className="text-lg font-semibold tracking-[-0.02em] text-foreground">Props</h2>
      </div>
      <TableList columns={columns} rows={rows} code CodeColumn={0} />
      <div id="hierarchy" className="mb-3 mt-8 scroll-mt-24 border-b border-border/75 pb-3">
        <p className="docs-eyebrow mb-1">Architecture</p>
        <h2 className="text-lg font-semibold tracking-[-0.02em] text-foreground">Component Hierarchy</h2>
      </div>
      <Div borderStyle="solid">
        <SyntaxHighlighter code={componentHierarchyCode} language="html" />
      </Div>
    </div>
  );
};

export default LinkButtonPage;
