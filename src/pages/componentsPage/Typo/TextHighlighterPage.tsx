import { TableList, Div, Heading } from 'kalki-ui';
import DocumentationRenderer from '@/components/shared/DocumentationRenderer/DocumentationRenderer';
import { docs, columns, rows, textHighlighterTextRows } from './data/textHighlighterData';
import TextHighlighterPlayground from '@/components/playground/TextHighlighterPlayground';
const TextHighlighterPage = () => {
  return (
    <div className="container">
      <TextHighlighterPlayground />
      <DocumentationRenderer data={docs} componentName="TextHighlighter" />
      <div id="props" className="my-8 mb-4 scroll-mt-24 border-b border-border/75 pb-3">
        <p className="docs-eyebrow mb-1">API Reference</p>
        <h2 className="text-lg font-semibold tracking-[-0.02em] text-foreground">Props</h2>
      </div>
      <Div className="space-y-5">
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            TextHighlighter
          </Heading>
          <TableList columns={columns} rows={rows} code CodeColumn={0} />
        </Div>
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            TextHighlighterText
          </Heading>
          <TableList columns={columns} rows={textHighlighterTextRows} code CodeColumn={0} />
        </Div>
      </Div>
    </div>
  );
};

export default TextHighlighterPage;
