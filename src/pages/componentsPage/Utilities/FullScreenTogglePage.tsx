import { TableList } from 'kalki-ui';
import DocumentationRenderer from '@/components/shared/DocumentationRenderer/DocumentationRenderer';
import { docs, columns, rows } from './data/fullscreenToggleData';
import FullScreenTogglePlayground from '@/components/playground/FullScreenTogglePlayground';
// import ComponentMetaCard from '@/components/shared/ComponentMetaCard';
// import { ComponentMeta } from '@/components/types/ComponentMeta';

const FullScreenTogglePage = () => {
  // const meta: ComponentMeta = {
  //   import: `import { FullScreenToggle } from "kalki-ui";`,
  //   source: 'components/space',
  //   createAnIssue: 'https://github.com/your-repo/issues/new',
  //   componentName: 'Space',
  //   status: 'stable',
  //   usageLevel: 'common',
  // };

  return (
    <div className="container">
      {/* <ComponentMetaCard meta={meta} />
      <DocsDivider /> */}
      <FullScreenTogglePlayground />

      <DocumentationRenderer data={docs} componentName="FullScreenToggle" />
      <div id="props" className="my-8 mb-4 scroll-mt-24 border-b border-border/75 pb-3">
        <p className="docs-eyebrow mb-1">API Reference</p>
        <h2 className="text-lg font-semibold tracking-[-0.02em] text-foreground">Props</h2>
      </div>
      <TableList columns={columns} rows={rows} code CodeColumn={0} />
    </div>
  );
};

export default FullScreenTogglePage;
