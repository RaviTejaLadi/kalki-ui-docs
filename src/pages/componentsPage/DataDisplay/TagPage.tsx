import { TableList, Div, Heading } from 'kalki-ui';
import {
  docs,
  columns,
  tagProps,
  tagIconProps,
  tagTextProps,
  tagCloseButtonProps,
  additionalNotes,
} from './data/tagDocs';
import DocumentationRenderer from '@/components/shared/DocumentationRenderer/DocumentationRenderer';
import { IMetaData } from '@/types/metaData';
import Head from '@/components/Head';
import TagPlayground from '@/components/playground/TagPlayground';

const metaData: IMetaData = {
  title: 'Tag',
  description: additionalNotes[0],
};
const TagPage = () => {
  return (
    <div className="container">
      <Head {...metaData} />
      <TagPlayground />
      <DocumentationRenderer className="my-4" data={docs} componentName="Tag" />
      <div id="props" className="my-8 mb-4 scroll-mt-24 border-b border-border/75 pb-3">
        <p className="docs-eyebrow mb-1">API Reference</p>
        <h2 className="text-lg font-semibold tracking-[-0.02em] text-foreground">Props</h2>
      </div>
      <Div className="space-y-5">
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Tag
          </Heading>
          <TableList columns={columns} rows={tagProps} code CodeColumn={0} />
        </Div>
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Tag Icon
          </Heading>
          <TableList columns={columns} rows={tagIconProps} code CodeColumn={0} />
        </Div>
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Tag Text
          </Heading>
          <TableList columns={columns} rows={tagTextProps} code CodeColumn={0} />
        </Div>
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Tag Close Button
          </Heading>
          <TableList columns={columns} rows={tagCloseButtonProps} code CodeColumn={0} />
        </Div>
      </Div>
    </div>
  );
};

export default TagPage;
