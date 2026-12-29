import { TableList } from 'kalki-ui';
import { docs, columns, rows } from './data/alertData';
import DocumentationRenderer from '@/components/shared/DocumentationRenderer/DocumentationRenderer';
import { IMetaData } from '@/types/metaData';
import Head from '@/components/Head';
import AlertPlayground from '@/components/playground/AlertPlayground';

const metaData: IMetaData = {
  title: 'Alerts',
  description: `Alerts are used to capture the user's attention for various reasons such as informing them of important
          events, errors, warnings, or other significant information.`,
};

const AlertPage = () => {
  return (
    <div className="container">
      <Head {...metaData} />
      <AlertPlayground />
      <DocumentationRenderer className="my-4" data={docs} componentName="Alert" />
      <div id="props" className="my-8 mb-4 scroll-mt-24 border-b border-border/75 pb-3">
        <p className="docs-eyebrow mb-1">API Reference</p>
        <h2 className="text-lg font-semibold tracking-[-0.02em] text-foreground">Props</h2>
      </div>
      <TableList columns={columns} rows={rows} code CodeColumn={0} />
    </div>
  );
};

export default AlertPage;
