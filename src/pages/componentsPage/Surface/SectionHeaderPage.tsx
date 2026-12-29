import { TableList, Heading, Div } from 'kalki-ui';
import {
  docs,
  columns,
  sectionHeaderProps,
  sectionHeaderTitleProps,
  sectionHeaderSubTitleProps,
} from './data/sectionHeaderData';
import DocumentationRenderer from '@/components/shared/DocumentationRenderer/DocumentationRenderer';
import SectionHeaderPlayground from '@/components/playground/SectionHeaderPlayground';
const SectionHeaderPage = () => {
  return (
    <div className="container">
      <SectionHeaderPlayground />
      <DocumentationRenderer className="my-4" data={docs} componentName="SectionHeader" />
      <div id="props" className="my-8 mb-4 scroll-mt-24 border-b border-border/75 pb-3">
        <p className="docs-eyebrow mb-1">API Reference</p>
        <h2 className="text-lg font-semibold tracking-[-0.02em] text-foreground">Props</h2>
      </div>
      <Div className="space-y-5">
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Section Header
          </Heading>
          <TableList columns={columns} rows={sectionHeaderProps} code CodeColumn={0} />
        </Div>
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Section Header Title
          </Heading>
          <TableList columns={columns} rows={sectionHeaderTitleProps} code CodeColumn={0} />
        </Div>
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Section Header SubTitle
          </Heading>
          <TableList columns={columns} rows={sectionHeaderSubTitleProps} code CodeColumn={0} />
        </Div>
      </Div>
    </div>
  );
};

export default SectionHeaderPage;
