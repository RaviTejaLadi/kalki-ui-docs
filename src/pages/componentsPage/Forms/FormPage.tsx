import React from 'react';
import { Heading, TableList } from 'kalki-ui';
import Head from '@/components/Head';
import DocumentationRenderer from '@/components/shared/DocumentationRenderer/DocumentationRenderer';
import { columns, docs, errorRows, fieldRows, formRows } from './data/formDocs';

const FormPage: React.FC = () => (
  <div className="container">
    <Head
      title="Form"
      description="Accessible form container, FieldSet, FieldLegend, and FormField primitives with post-interaction ARIA validation."
    />
    <DocumentationRenderer
      className="my-4"
      data={docs}
      componentName="Form"
      deepImport="form"
      importCode={`import { Form, FieldSet, FieldLegend, FormField } from "kalki-ui/form";`}
    />
    <div id="props" className="my-8 mb-4 scroll-mt-24 border-b border-border/75 pb-3">
      <p className="docs-eyebrow mb-1">API Reference</p>
      <h2 className="text-lg font-semibold tracking-[-0.02em] text-foreground">Props</h2>
    </div>
    <div className="space-y-6">
      <div>
        <Heading as="h6" className="mb-2 text-muted-foreground">
          Form
        </Heading>
        <TableList columns={columns} rows={formRows} code CodeColumn={0} />
      </div>
      <div>
        <Heading as="h6" className="mb-2 text-muted-foreground">
          FormField
        </Heading>
        <TableList columns={columns} rows={fieldRows} code CodeColumn={0} />
      </div>
      <div>
        <Heading as="h6" className="mb-2 text-muted-foreground">
          FormError
        </Heading>
        <TableList columns={columns} rows={errorRows} code CodeColumn={0} />
      </div>
    </div>
  </div>
);

export default FormPage;
