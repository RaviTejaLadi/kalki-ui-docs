import { TableList, Div } from 'kalki-ui';
import { docs, columns, rows, componentHierarchyCode } from './data/avatarDocs';
import DocumentationRenderer from '@/components/shared/DocumentationRenderer/DocumentationRenderer';
import { SyntaxHighlighter } from '@/components/shared/SyntaxHighLighter/SyntaxHighLighter';
import { IMetaData } from '@/types/metaData';
import Head from '@/components/Head';
import AvatarPlayground from '@/components/playground/AvatarPlayground';

const metaData: IMetaData = {
  title: 'Avatar',
  description: `Avatar represents people using icons, labels and images.`,
};

const AvatarPage = () => {
  return (
    <div className="container">
      <Head {...metaData} />
      <AvatarPlayground />
      <DocumentationRenderer className="my-4" data={docs} componentName="Avatar" />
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
        <SyntaxHighlighter code={componentHierarchyCode} language="jsx" />
      </Div>
    </div>
  );
};

export default AvatarPage;
