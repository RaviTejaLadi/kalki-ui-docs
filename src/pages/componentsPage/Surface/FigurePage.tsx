import { TableList, Heading, Div } from 'kalki-ui';
import { docs, columns, figureProps, figureImageProps, figureCaptionProps } from './data/figureData';
import DocumentationRenderer from '@/components/shared/DocumentationRenderer/DocumentationRenderer';
import FigurePlayground from '@/components/playground/FigurePlayground';
const FigurePage = () => {
  return (
    <div className="container">
      <FigurePlayground />
      <DocumentationRenderer className="my-4" data={docs} componentName="Figure" />
      <div id="props" className="my-8 mb-4 scroll-mt-24 border-b border-border/75 pb-3">
        <p className="docs-eyebrow mb-1">API Reference</p>
        <h2 className="text-lg font-semibold tracking-[-0.02em] text-foreground">Props</h2>
      </div>
      <Div className="space-y-5">
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Figure
          </Heading>
          <TableList columns={columns} rows={figureProps} code CodeColumn={0} />
        </Div>
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Figure Image
          </Heading>
          <TableList columns={columns} rows={figureImageProps} code CodeColumn={0} />
        </Div>
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Figure Caption
          </Heading>
          <TableList columns={columns} rows={figureCaptionProps} code CodeColumn={0} />
        </Div>
      </Div>
    </div>
  );
};

export default FigurePage;
