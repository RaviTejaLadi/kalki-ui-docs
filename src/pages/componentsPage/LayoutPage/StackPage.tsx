import { TableList, Div, Heading } from 'kalki-ui';
import DocumentationRenderer from '@/components/shared/DocumentationRenderer/DocumentationRenderer';
import { docs, columns, stackProps, stackItemProps } from './data/stackData';
import StackPlayground from '@/components/playground/StackPlayground';
const StackPage = () => {
  return (
    <div className="container">
      <StackPlayground />
      <DocumentationRenderer data={docs} componentName="Stack" />
      <div id="props" className="my-8 mb-4 scroll-mt-24 border-b border-border/75 pb-3">
        <p className="docs-eyebrow mb-1">API Reference</p>
        <h2 className="text-lg font-semibold tracking-[-0.02em] text-foreground">Props</h2>
      </div>
      <Div className="space-y-5">
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Stack
          </Heading>
          <TableList columns={columns} rows={stackProps} code CodeColumn={0} />
        </Div>
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Stack Item
          </Heading>
          <TableList columns={columns} rows={stackItemProps} code CodeColumn={0} />
        </Div>
      </Div>
    </div>
  );
};

export default StackPage;
