import { TableList, Div, Heading } from 'kalki-ui';
import { docs, columns, rows, bannerSubTitleRows, bannerTitleRows } from './data/bannerData';
import DocumentationRenderer from '@/components/shared/DocumentationRenderer/DocumentationRenderer';
import BannerPlayground from '@/components/playground/BannerPlayground';
const BannerPage = () => {
  return (
    <div className="container">
      <BannerPlayground />
      <DocumentationRenderer className="my-4" data={docs} componentName="Banner" />
      <div id="props" className="my-8 mb-4 scroll-mt-24 border-b border-border/75 pb-3">
        <p className="docs-eyebrow mb-1">API Reference</p>
        <h2 className="text-lg font-semibold tracking-[-0.02em] text-foreground">Props</h2>
      </div>
      <Div className="space-y-5">
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Banner
          </Heading>
          <TableList columns={columns} rows={rows} code CodeColumn={0} />
        </Div>
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            BannerTitle
          </Heading>
          <TableList columns={columns} rows={bannerTitleRows} code CodeColumn={0} />
        </Div>
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            BannerSubTitle
          </Heading>
          <TableList columns={columns} rows={bannerSubTitleRows} code CodeColumn={0} />
        </Div>
      </Div>
    </div>
  );
};

export default BannerPage;
