import { SectionHeader, TableList, SectionHeaderTitle } from 'kalki-ui';
import { DocsDivider } from '@/components/shared/DocsDivider';
import { docs, columns, rows } from './data/paraData';
import DocumentationRenderer from '@/components/shared/DocumentationRenderer/DocumentationRenderer';
import ParagraphPlayground from '@/components/playground/ParagraphPlayground';

const ParagraphPage = () => {
  return (
    <div className="container">
      <SectionHeader variant="transparent" size="sm">
        <SectionHeaderTitle className="tracking-wide">Paragraph</SectionHeaderTitle>
      </SectionHeader>
      <DocsDivider />
      <ParagraphPlayground />
      <DocsDivider />
      <DocumentationRenderer className="my-4" data={docs} componentName="Paragraph" />
      <SectionHeader variant="transparent" size="sm">
        <SectionHeaderTitle className="tracking-wide">Props</SectionHeaderTitle>
      </SectionHeader>
      <TableList columns={columns} rows={rows} code CodeColumn={0} />
    </div>
  );
};

export default ParagraphPage;
