import { TableList } from 'kalki-ui';
import { docs, columns, rows } from './data/highlighterData';
import DocumentationRenderer from '@/components/shared/DocumentationRenderer/DocumentationRenderer';
import { IMetaData } from '@/types/metaData';
import Head from '@/components/Head';
import HighlighterPlayground from '@/components/playground/HighlighterPlayground';

const metaData: IMetaData = {
  title: 'Highlighter',
  description:
    'Highlight specific words or phrases in a string with customizable variants, colors, and emphasis styles.',
};

const HighlighterPage = () => {
  return (
    <div className="container">
      <Head {...metaData} />
      <HighlighterPlayground />
      <DocumentationRenderer className="my-4" data={docs} componentName="Highlighter" />
      <div id="props" className="my-8 mb-4 scroll-mt-24 border-b border-border/75 pb-3">
        <p className="docs-eyebrow mb-1">API Reference</p>
        <h2 className="text-lg font-semibold tracking-[-0.02em] text-foreground">Props</h2>
      </div>
      <TableList columns={columns} rows={rows} code CodeColumn={0} />
    </div>
  );
};

export default HighlighterPage;
