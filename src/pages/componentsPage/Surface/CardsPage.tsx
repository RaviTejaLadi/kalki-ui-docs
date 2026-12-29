import { TableList, Heading, Div } from 'kalki-ui';
import {
  docs,
  columns,
  cardProps,
  cardHeaderProps,
  cardTitleProps,
  cardDescriptionProps,
  cardContentProps,
  cardFooterProps,
} from './data/cardData';
import DocumentationRenderer from '@/components/shared/DocumentationRenderer/DocumentationRenderer';
import CardsPlayground from '@/components/playground/CardsPlayground';
const CardsPage = () => {
  return (
    <div className="container">
      <CardsPlayground />
      <DocumentationRenderer className="my-4" data={docs} componentName="Card" />
      <div id="props" className="my-8 mb-4 scroll-mt-24 border-b border-border/75 pb-3">
        <p className="docs-eyebrow mb-1">API Reference</p>
        <h2 className="text-lg font-semibold tracking-[-0.02em] text-foreground">Props</h2>
      </div>
      <Div className="space-y-5">
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Card
          </Heading>
          <TableList columns={columns} rows={cardProps} code CodeColumn={0} />
        </Div>
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            CardHeader
          </Heading>
          <TableList columns={columns} rows={cardHeaderProps} code CodeColumn={0} />
        </Div>
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            CardTitle
          </Heading>
          <TableList columns={columns} rows={cardTitleProps} code CodeColumn={0} />
        </Div>
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            CardDescription
          </Heading>
          <TableList columns={columns} rows={cardDescriptionProps} code CodeColumn={0} />
        </Div>
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            CardContent
          </Heading>
          <TableList columns={columns} rows={cardContentProps} code CodeColumn={0} />
        </Div>
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            CardFooter
          </Heading>
          <TableList columns={columns} rows={cardFooterProps} code CodeColumn={0} />
        </Div>
      </Div>
    </div>
  );
};

export default CardsPage;
