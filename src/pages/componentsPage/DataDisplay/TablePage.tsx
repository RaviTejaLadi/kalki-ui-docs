import { TableList, Heading, Div } from 'kalki-ui';
import {
  docs,
  columns,
  tableRows,
  tableHeadRows,
  tableBodyRows,
  tableFooterRows,
  tableRowRows,
  tableCellRows,
} from './data/tableDocs';
import DocumentationRenderer from '@/components/shared/DocumentationRenderer/DocumentationRenderer';
import { IMetaData } from '@/types/metaData';
import Head from '@/components/Head';
import TablePlayground from '@/components/playground/TablePlayground';

const metaData: IMetaData = {
  title: 'Table',
  description: `Table is used to display data in a structured, grid-like format consisting of rows and columns.`,
};

const TablePage = () => {
  return (
    <div className="container">
      <Head {...metaData} />
      <TablePlayground />
      <DocumentationRenderer className="my-4" data={docs} componentName="Table" />
      <div id="props" className="my-8 mb-4 scroll-mt-24 border-b border-border/75 pb-3">
        <p className="docs-eyebrow mb-1">API Reference</p>
        <h2 className="text-lg font-semibold tracking-[-0.02em] text-foreground">Props</h2>
      </div>
      <Div className="space-y-5">
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Table
          </Heading>
          <TableList columns={columns} rows={tableRows} code CodeColumn={0} />
        </Div>
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Table Header
          </Heading>
          <TableList columns={columns} rows={tableHeadRows} code CodeColumn={0} />
        </Div>
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Table Body
          </Heading>
          <TableList columns={columns} rows={tableBodyRows} code CodeColumn={0} />
        </Div>
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Table Footer
          </Heading>
          <TableList columns={columns} rows={tableFooterRows} code CodeColumn={0} />
        </Div>
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Table Row
          </Heading>
          <TableList columns={columns} rows={tableRowRows} code CodeColumn={0} />
        </Div>
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Table Cell
          </Heading>
          <TableList columns={columns} rows={tableCellRows} code CodeColumn={0} />
        </Div>
      </Div>
    </div>
  );
};

export default TablePage;
