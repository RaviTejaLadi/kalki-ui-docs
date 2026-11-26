import { SectionHeader, TableList, Div, Heading, SectionHeaderTitle } from 'kalki-ui';
import { DocsDivider } from '@/components/shared/DocsDivider';
import { docs, columns, rows, bannerSubTitleRows, bannerTitleRows } from './data/bannerData';
import DocumentationRenderer from '@/components/shared/DocumentationRenderer/DocumentationRenderer';
import BannerPlayground from '@/components/playground/BannerPlayground';
const BannerPage = () => {
  return (
    <div className="container">
      <SectionHeader variant="transparent" size="sm">
        <SectionHeaderTitle className="tracking-wide">Banner</SectionHeaderTitle>
      </SectionHeader>
      <DocsDivider />
      <BannerPlayground />
      <DocsDivider />
      <DocumentationRenderer className="my-4" data={docs} componentName="Banner" />
      <SectionHeader variant="transparent" size="sm">
        <SectionHeaderTitle className="tracking-wide">Props</SectionHeaderTitle>
      </SectionHeader>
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
