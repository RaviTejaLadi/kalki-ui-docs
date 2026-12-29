import { TableList } from 'kalki-ui';
import DocumentationRenderer from '@/components/shared/DocumentationRenderer/DocumentationRenderer';
import { docs, columns, rows } from './data/boxData';
import { IMetaData } from '@/types/metaData';
import Head from '@/components/Head';
import BoxPlayground from '@/components/playground/BoxPlayground';

const metaData: IMetaData = {
  title: 'Box',
  description: `Box component is a versatile container that provides several customization
          options, including size ,padding ,margin ,elevation (box-shadow) ,border radius,border styles, and
          colors. It can be used to create consistent and styled containers across your
          application.`,
};

const BoxPage = () => {
  return (
    <div className="container">
      <Head {...metaData} />
      <BoxPlayground />
      <DocumentationRenderer data={docs} componentName="Box" />
      <div id="props" className="my-8 mb-4 scroll-mt-24 border-b border-border/75 pb-3">
        <p className="docs-eyebrow mb-1">API Reference</p>
        <h2 className="text-lg font-semibold tracking-[-0.02em] text-foreground">Props</h2>
      </div>
      <TableList columns={columns} rows={rows} code CodeColumn={0} />
    </div>
  );
};

export default BoxPage;
