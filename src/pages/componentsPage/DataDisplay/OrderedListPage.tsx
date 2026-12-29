import { Div, Heading, TableList } from 'kalki-ui';
import DocumentationRenderer from '@/components/shared/DocumentationRenderer/DocumentationRenderer';
import { columns, docs, orderedListRows, listItemRows } from './data/OrderedListData';
import { IMetaData } from '@/types/metaData';
import Head from '@/components/Head';
import OrderedListPlayground from '@/components/playground/OrderedListPlayground';

const metaData: IMetaData = {
  title: 'Ordered List',
  description: `Used to display a list of items`,
};

const OrderedListPage = () => {
  return (
    <div className="container">
      <Head {...metaData} />
      <OrderedListPlayground />
      <DocumentationRenderer data={docs} componentName="OrderedList" />
      <div id="props" className="my-8 mb-4 scroll-mt-24 border-b border-border/75 pb-3">
        <p className="docs-eyebrow mb-1">API Reference</p>
        <h2 className="text-lg font-semibold tracking-[-0.02em] text-foreground">Props</h2>
      </div>
      <Div className="space-y-5">
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            ordered List
          </Heading>
          <TableList columns={columns} rows={orderedListRows} code CodeColumn={0} />
        </Div>
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            ordered List Item
          </Heading>
          <TableList columns={columns} rows={listItemRows} code CodeColumn={0} />
        </Div>
      </Div>
    </div>
  );
};

export default OrderedListPage;
