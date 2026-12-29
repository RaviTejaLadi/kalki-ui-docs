import { TableList, Heading, Div } from 'kalki-ui';
import { docs, columns, tabsRows, tabRows } from './data/tabsData';
import DocumentationRenderer from '@/components/shared/DocumentationRenderer/DocumentationRenderer';
import TabsPlayground from '@/components/playground/TabsPlayground';
const TabsPage = () => {
  return (
    <div className="container">
      <TabsPlayground />
      <DocumentationRenderer data={docs} componentName="Tabs" />
      <div id="props" className="my-8 mb-4 scroll-mt-24 border-b border-border/75 pb-3">
        <p className="docs-eyebrow mb-1">API Reference</p>
        <h2 className="text-lg font-semibold tracking-[-0.02em] text-foreground">Props</h2>
      </div>
      <Div className="space-y-5">
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Tabs
          </Heading>
          <TableList columns={columns} rows={tabsRows} code CodeColumn={0} />
        </Div>
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Tab
          </Heading>
          <TableList columns={columns} rows={tabRows} code CodeColumn={0} />
        </Div>
      </Div>
    </div>
  );
};

export default TabsPage;
