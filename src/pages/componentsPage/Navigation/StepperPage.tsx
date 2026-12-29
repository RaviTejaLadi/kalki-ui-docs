import { TableList } from 'kalki-ui';
import { docs, columns, rows } from './data/stepperData';
import DocumentationRenderer from '@/components/shared/DocumentationRenderer/DocumentationRenderer';
import { IMetaData } from '@/types/metaData';
import Head from '@/components/Head';
import StepperPlayground from '@/components/playground/StepperPlayground';

const metaData: IMetaData = {
  title: 'Stepper',
  description:
    'A vertical step indicator for guides, onboarding flows, and sequential documentation with optional code blocks.',
};

const StepperPage = () => {
  return (
    <div className="container">
      <Head {...metaData} />
      <StepperPlayground />
      <DocumentationRenderer className="my-4" data={docs} componentName="Stepper" />
      <div id="props" className="my-8 mb-4 scroll-mt-24 border-b border-border/75 pb-3">
        <p className="docs-eyebrow mb-1">API Reference</p>
        <h2 className="text-lg font-semibold tracking-[-0.02em] text-foreground">Props</h2>
      </div>
      <TableList columns={columns} rows={rows} code CodeColumn={0} />
    </div>
  );
};

export default StepperPage;
