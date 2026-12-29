import { Div, Heading, TableList } from 'kalki-ui';
import DocumentationRenderer from '@/components/shared/DocumentationRenderer/DocumentationRenderer';
import { columns, docs, unOrderedListRows, UnOrderedListItemRows } from './data/UnOrderedListData';
import { IMetaData } from '@/types/metaData';
import Head from '@/components/Head';
import UnOrderedListPlayground from '@/components/playground/UnOrderedListPlayground';

const metaData: IMetaData = {
  title: 'Unordered List',
  description: `Used to display a list of items`,
};

const UnOrderedList = () => {
  return (
    <div className="container">
      <Head {...metaData} />
      <UnOrderedListPlayground />
      <DocumentationRenderer
        data={docs}
        componentName="UnOrderedList"
        importCode={`import { UnOrderedList } from "kalki-ui";`}
      />
      <div id="props" className="my-8 mb-4 scroll-mt-24 border-b border-border/75 pb-3">
        <p className="docs-eyebrow mb-1">API Reference</p>
        <h2 className="text-lg font-semibold tracking-[-0.02em] text-foreground">Props</h2>
      </div>
      <Div className="space-y-5">
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Unordered List
          </Heading>
          <TableList columns={columns} rows={unOrderedListRows} code CodeColumn={0} />
        </Div>
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Unordered List Item
          </Heading>
          <TableList columns={columns} rows={UnOrderedListItemRows} code CodeColumn={0} />
        </Div>
      </Div>
    </div>
  );
};

export default UnOrderedList;
