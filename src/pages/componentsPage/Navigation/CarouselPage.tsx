import { TableList, Heading, Div } from 'kalki-ui';
import {
  docs,
  columns,
  carouselRows,
  carouselSlides,
  carouselContent,
  carouselControls,
  carouselDots,
} from './data/carouselData';
import DocumentationRenderer from '@/components/shared/DocumentationRenderer/DocumentationRenderer';
import CarouselPlayground from '@/components/playground/CarouselPlayground';
const CarouselPage = () => {
  return (
    <div className="container">
      <CarouselPlayground />
      <DocumentationRenderer data={docs} componentName="Carousel" />
      <div id="props" className="my-8 mb-4 scroll-mt-24 border-b border-border/75 pb-3">
        <p className="docs-eyebrow mb-1">API Reference</p>
        <h2 className="text-lg font-semibold tracking-[-0.02em] text-foreground">Props</h2>
      </div>
      <Div className="space-y-5">
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Carousel
          </Heading>
          <TableList columns={columns} rows={carouselRows} code CodeColumn={0} />
        </Div>
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Carousel Slides
          </Heading>
          <TableList columns={columns} rows={carouselSlides} code CodeColumn={0} />
        </Div>
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Carousel Content
          </Heading>
          <TableList columns={columns} rows={carouselContent} code CodeColumn={0} />
        </Div>
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Carousel Controls
          </Heading>
          <TableList columns={columns} rows={carouselControls} code CodeColumn={0} />
        </Div>
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Carousel Dots
          </Heading>
          <TableList columns={columns} rows={carouselDots} code CodeColumn={0} />
        </Div>
      </Div>
    </div>
  );
};

export default CarouselPage;
