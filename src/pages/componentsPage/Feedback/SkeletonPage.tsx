import { TableList } from 'kalki-ui';
import { docs, columns, rows } from './data/skeletonData';
import DocumentationRenderer from '@/components/shared/DocumentationRenderer/DocumentationRenderer';
import { IMetaData } from '@/types/metaData';
import Head from '@/components/Head';
import SkeletonPlayground from '@/components/playground/SkeletonPlayground';

const metaData: IMetaData = {
  title: 'Skeleton',
  description:
    'Loading placeholders that pulse while content is being fetched, helping users understand layout before data arrives.',
};

const SkeletonPage = () => {
  return (
    <div className="container">
      <Head {...metaData} />
      <SkeletonPlayground />
      <DocumentationRenderer className="my-4" data={docs} componentName="Skeleton" />
      <div id="props" className="my-8 mb-4 scroll-mt-24 border-b border-border/75 pb-3">
        <p className="docs-eyebrow mb-1">API Reference</p>
        <h2 className="text-lg font-semibold tracking-[-0.02em] text-foreground">Props</h2>
      </div>
      <TableList columns={columns} rows={rows} code CodeColumn={0} />
    </div>
  );
};

export default SkeletonPage;
