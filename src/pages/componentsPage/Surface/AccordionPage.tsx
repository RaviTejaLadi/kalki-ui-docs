import { TableList, Div, Heading } from 'kalki-ui';
import {
  docs,
  columns,
  accordionProps,
  accordionHeaderProps,
  accordionBodyProps,
  accordionItemProps,
} from './data/accordionData';
import DocumentationRenderer from '@/components/shared/DocumentationRenderer/DocumentationRenderer';
import AccordionPlayground from '@/components/playground/AccordionPlayground';
const AccordionPage = () => {
  return (
    <div className="container">
      <AccordionPlayground />
      <DocumentationRenderer className="my-4" data={docs} componentName="Accordion" />
      <div id="props" className="my-8 mb-4 scroll-mt-24 border-b border-border/75 pb-3">
        <p className="docs-eyebrow mb-1">API Reference</p>
        <h2 className="text-lg font-semibold tracking-[-0.02em] text-foreground">Props</h2>
      </div>
      <Div className="space-y-5">
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Accordion
          </Heading>
          <TableList columns={columns} rows={accordionProps} code CodeColumn={0} />
        </Div>
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Accordion Header
          </Heading>
          <TableList columns={columns} rows={accordionHeaderProps} code CodeColumn={0} />
        </Div>
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Accordion Body
          </Heading>
          <TableList columns={columns} rows={accordionBodyProps} code CodeColumn={0} />
        </Div>
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Accordion Item
          </Heading>
          <TableList columns={columns} rows={accordionItemProps} code CodeColumn={0} />
        </Div>
      </Div>
    </div>
  );
};

export default AccordionPage;
