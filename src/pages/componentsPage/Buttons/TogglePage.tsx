import { TableList } from 'kalki-ui';
import { docs, columns, rows } from './data/toggleDocs';
import DocumentationRenderer from '@/components/shared/DocumentationRenderer/DocumentationRenderer';
import { IMetaData } from '@/types/metaData';
import Head from '@/components/Head';
import TogglePlayground from '@/components/playground/TogglePlayground';

const metaData: IMetaData = {
  title: 'Toggle',
  description:
    'Toggle and ToggleGroup controls for pressing options on or off, including single and multiple selection modes.',
};

const TogglePage = () => {
  return (
    <div className="container">
      <Head {...metaData} />
      <TogglePlayground />
      <DocumentationRenderer className="my-4" data={docs} componentName="Toggle" />
      <div id="props" className="my-8 mb-4 scroll-mt-24 border-b border-border/75 pb-3">
        <p className="docs-eyebrow mb-1">API Reference</p>
        <h2 className="text-lg font-semibold tracking-[-0.02em] text-foreground">Props</h2>
      </div>
      <TableList columns={columns} rows={rows} code CodeColumn={0} />
    </div>
  );
};

export default TogglePage;
