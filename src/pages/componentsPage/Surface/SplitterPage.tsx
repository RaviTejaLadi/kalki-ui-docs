import { TableList, Heading, Div } from 'kalki-ui';
import { docs, columns, splitterProps, splitterPaneProps } from './data/splitterData';
import DocumentationRenderer from '@/components/shared/DocumentationRenderer/DocumentationRenderer';
import SplitterPlayground from '@/components/playground/SplitterPlayground';
const SplitterPage = () => {
  return (
    <div className="container">
      <SplitterPlayground />
      <DocumentationRenderer className="my-4" data={docs} componentName="Splitter" />
      <div id="props" className="my-8 mb-4 scroll-mt-24 border-b border-border/75 pb-3">
        <p className="docs-eyebrow mb-1">API Reference</p>
        <h2 className="text-lg font-semibold tracking-[-0.02em] text-foreground">Props</h2>
      </div>
      <Div className="space-y-5">
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Splitter
          </Heading>
          <TableList columns={columns} rows={splitterProps} code CodeColumn={0} />
        </Div>
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Splitter Pane
          </Heading>
          <TableList columns={columns} rows={splitterPaneProps} code CodeColumn={0} />
        </Div>
      </Div>
    </div>
  );
};

export default SplitterPage;
