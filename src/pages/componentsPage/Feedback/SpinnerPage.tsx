import { TableList } from 'kalki-ui';
import { docs, columns, rows } from './data/spinnerData';
import DocumentationRenderer from '@/components/shared/DocumentationRenderer/DocumentationRenderer';
import { IMetaData } from '@/types/metaData';
import Head from '@/components/Head';
import SpinnerPlayground from '@/components/playground/SpinnerPlayground';

const metaData: IMetaData = {
  title: 'Spinner',
  description: `A spinner in web development is an animated graphical element that indicates loading or processing activity.
          It provides visual feedback to users, showing that the system is working and they should wait. Spinners help
          improve the user experience by preventing confusion during delays.`,
};
const SpinnerPage = () => {
  return (
    <div className="container">
      <Head {...metaData} />
      <SpinnerPlayground />
      <DocumentationRenderer className="my-4" data={docs} componentName="Spinner" />
      <div id="props" className="my-8 mb-4 scroll-mt-24 border-b border-border/75 pb-3">
        <p className="docs-eyebrow mb-1">API Reference</p>
        <h2 className="text-lg font-semibold tracking-[-0.02em] text-foreground">Props</h2>
      </div>
      <TableList columns={columns} rows={rows} code CodeColumn={0} />
    </div>
  );
};

export default SpinnerPage;
