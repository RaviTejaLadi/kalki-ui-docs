import { SectionHeader, TableList, SectionHeaderTitle } from 'kalki-ui';
import { DocsDivider } from '@/components/shared/DocsDivider';
import { docs, columns, rows } from './data/breadcrumbData';
import DocumentationRenderer from '@/components/shared/DocumentationRenderer/DocumentationRenderer';
import BreadcrumbPlayground from '@/components/playground/BreadcrumbPlayground';

const BreadcrumbPage = () => {
  return (
    <div className="container">
      <SectionHeader variant="transparent" size="sm">
        <SectionHeaderTitle className="tracking-wide">Breadcrumb</SectionHeaderTitle>
      </SectionHeader>
      <DocsDivider />
      <BreadcrumbPlayground />
      <DocsDivider />
      <DocumentationRenderer className="my-4" data={docs} componentName="Breadcrumb" />
      <SectionHeader variant="transparent" size="sm">
        <SectionHeaderTitle className="tracking-wide">Props</SectionHeaderTitle>
      </SectionHeader>
      <TableList columns={columns} rows={rows} code CodeColumn={0} />
    </div>
  );
};

export default BreadcrumbPage;
