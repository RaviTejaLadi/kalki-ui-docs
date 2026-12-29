import { TableList } from 'kalki-ui';
import { docs, columns, rows } from './data/galleryData';
import DocumentationRenderer from '@/components/shared/DocumentationRenderer/DocumentationRenderer';
import { IMetaData } from '@/types/metaData';
import Head from '@/components/Head';
import GalleryPlayground from '@/components/playground/GalleryPlayground';

const metaData: IMetaData = {
  title: 'Gallery',
  description: 'Flexible image and media layouts with grid, masonry, carousel, asymmetric, and compact patterns.',
};

const GalleryPage = () => {
  return (
    <div className="container">
      <Head {...metaData} />
      <GalleryPlayground />
      <DocumentationRenderer className="my-4" data={docs} componentName="Gallery" deepImport="gallery" />
      <div id="props" className="my-8 mb-4 scroll-mt-24 border-b border-border/75 pb-3">
        <p className="docs-eyebrow mb-1">API Reference</p>
        <h2 className="text-lg font-semibold tracking-[-0.02em] text-foreground">Props</h2>
      </div>
      <TableList columns={columns} rows={rows} code CodeColumn={0} />
    </div>
  );
};

export default GalleryPage;
