import { TableList, Heading, Div } from 'kalki-ui';
import {
  docs,
  columns,
  modalProps,
  modalHeaderProps,
  modalBodyProps,
  modalFooterProps,
  modalTitleProps,
} from './data/modalData';
import DocumentationRenderer from '@/components/shared/DocumentationRenderer/DocumentationRenderer';
import Head from '@/components/Head';
import { IMetaData } from '@/types/metaData';
import ModalPlayground from '@/components/playground/ModalPlayground';

const metaData: IMetaData = {
  title: 'Modal',
  description:
    'Modal is a smooth animated dialog for focused decisions, including centered, edge-positioned, and fullscreen layouts.',
};

const ModalPage = () => {
  return (
    <div className="container">
      <Head {...metaData} />
      <ModalPlayground />
      <DocumentationRenderer
        className="my-4"
        data={docs}
        componentName="Modal"
        importCode={`import { Modal, Button } from "kalki-ui";`}
      />
      <div id="props" className="my-8 mb-4 scroll-mt-24 border-b border-border/75 pb-3">
        <p className="docs-eyebrow mb-1">API Reference</p>
        <h2 className="text-lg font-semibold tracking-[-0.02em] text-foreground">Props</h2>
      </div>
      <Div className="space-y-5">
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Modal
          </Heading>
          <TableList columns={columns} rows={modalProps} code CodeColumn={0} />
        </Div>
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Modal Header
          </Heading>
          <TableList columns={columns} rows={modalHeaderProps} code CodeColumn={0} />
        </Div>
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Modal Body
          </Heading>
          <TableList columns={columns} rows={modalBodyProps} code CodeColumn={0} />
        </Div>
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Modal Footer
          </Heading>
          <TableList columns={columns} rows={modalFooterProps} code CodeColumn={0} />
        </Div>
        <Div>
          <Heading as="h6" className="mb-2 text-muted-foreground">
            Modal Title
          </Heading>
          <TableList columns={columns} rows={modalTitleProps} code CodeColumn={0} />
        </Div>
      </Div>
    </div>
  );
};

export default ModalPage;
