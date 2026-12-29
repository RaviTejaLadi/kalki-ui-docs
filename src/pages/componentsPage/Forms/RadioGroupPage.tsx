import React from 'react';
import { Heading, TableList } from 'kalki-ui';
import Head from '@/components/Head';
import RadioGroupPlayground from '@/components/playground/RadioGroupPlayground';
import DocumentationRenderer from '@/components/shared/DocumentationRenderer/DocumentationRenderer';
import { columns, docs, groupRows, itemRows } from './data/radioGroupDocs';

const RadioGroupPage: React.FC = () => (
  <div className="container">
    <Head title="Radio Group" description="Fieldset-backed radio group with standard and card selection layouts." />
    <RadioGroupPlayground />
    <DocumentationRenderer
      className="my-4"
      data={docs}
      componentName="RadioGroup"
      deepImport="radio-group"
      importCode={`import { RadioGroup, RadioGroupItem } from "kalki-ui/radio-group";`}
    />
    <div id="props" className="my-8 mb-4 scroll-mt-24 border-b border-border/75 pb-3">
      <p className="docs-eyebrow mb-1">API Reference</p>
      <h2 className="text-lg font-semibold tracking-[-0.02em] text-foreground">Props</h2>
    </div>
    <div className="space-y-6">
      <div>
        <Heading as="h6" className="mb-2 text-muted-foreground">
          RadioGroup
        </Heading>
        <TableList columns={columns} rows={groupRows} code CodeColumn={0} />
      </div>
      <div>
        <Heading as="h6" className="mb-2 text-muted-foreground">
          RadioGroupItem
        </Heading>
        <TableList columns={columns} rows={itemRows} code CodeColumn={0} />
      </div>
    </div>
  </div>
);

export default RadioGroupPage;
