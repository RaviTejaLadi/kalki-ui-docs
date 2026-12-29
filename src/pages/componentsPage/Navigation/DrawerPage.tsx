import { TableList, Heading, Div } from 'kalki-ui';
import { docs, columns, drawerRows, drawerHeaderRows, drawerTitleRows, drawerBodyRows } from './data/drawerData';
import DocumentationRenderer from '@/components/shared/DocumentationRenderer/DocumentationRenderer';
import DrawerPlayground from '@/components/playground/DrawerPlayground';
const DrawerPage = () => {
  return (
    <div className="container">
      <DrawerPlayground />
      <DocumentationRenderer data={docs} componentName="Drawer" />
      <div id="props" className="my-8 mb-4 scroll-mt-24 border-b border-border/75 pb-3">
        <p className="docs-eyebrow mb-1">API Reference</p>
        <h2 className="text-lg font-semibold tracking-[-0.02em] text-foreground">Props</h2>
      </div>
      <Div className="space-y-5">
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Drawer
          </Heading>
          <TableList columns={columns} rows={drawerRows} code CodeColumn={0} />
        </Div>
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Drawer Header
          </Heading>
          <TableList columns={columns} rows={drawerHeaderRows} code CodeColumn={0} />
        </Div>
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Drawer Title
          </Heading>
          <TableList columns={columns} rows={drawerTitleRows} code CodeColumn={0} />
        </Div>
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Drawer Body
          </Heading>
          <TableList columns={columns} rows={drawerBodyRows} code CodeColumn={0} />
        </Div>
      </Div>
    </div>
  );
};

export default DrawerPage;
