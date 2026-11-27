import { Tab, Tabs, Button } from 'kalki-ui';
import { Stepper } from 'kalki-ui';
import Head from '@/components/Head';
import { usage } from './tabsData';
import { compExampleCode, componentCode, setupSnippet } from './Snippet';
import { Code, Terminal } from 'lucide-react';
import React from 'react';

const GetStarted: React.FC = () => {
  return (
    <div className="docs-width max-w-3xl py-10 sm:py-16">
      <Head title="Quick start" />
      <header className="mb-9 border-b border-border pb-7">
        <h1 className="docs-page-title">Quick start</h1>
        <p className="mt-3 text-muted-foreground">Install Kalki UI and render your first component.</p>
      </header>

      <Stepper>
        <Stepper.Step step="1" title="Install the package" status="complete">
          <Stepper.Description>
            Peer dependencies: React / React DOM (^16.8–^19) and Tailwind CSS (^3.4 or ^4).
          </Stepper.Description>
          <Tabs size="sm">
            {usage.map((item) => (
              <Tab label={item.label} key={item.label} value={item.label} leftIcon={item.icon}>
                <Stepper.CodeBlock code={item.content} language="jsx" />
              </Tab>
            ))}
          </Tabs>
        </Stepper.Step>

        <Stepper.Step step="2" title="Import styles" status="current">
          <Stepper.Description>Import the stylesheet once in your app entry file:</Stepper.Description>
          <div className="h-auto overflow-auto mb-5 p-1 border rounded-lg dark:border-gray-200/10">
            <Stepper.CodeBlock code={setupSnippet} />
          </div>
        </Stepper.Step>

        <Stepper.Step step="3" title="Import components" status="upcoming">
          <Stepper.Description>Import from the package or a component entry point.</Stepper.Description>
          <div className="h-auto overflow-auto mb-5 p-1 border rounded-lg dark:border-gray-200/10">
            <Stepper.CodeBlock code={componentCode} />
          </div>
        </Stepper.Step>

        <Stepper.Step step="4" title="Use a component" status="upcoming">
          <Tabs>
            <Tab label="Preview" value="preview" leftIcon={<Terminal className="size-4" />}>
              <div className="p-3">
                <Button size="sm" onClick={() => alert('Button clicked!')}>Click me</Button>
              </div>
            </Tab>
            <Tab label="Code" value="code" leftIcon={<Code className="size-4" />}>
              <Stepper.CodeBlock code={compExampleCode} />
            </Tab>
          </Tabs>
        </Stepper.Step>
      </Stepper>
    </div>
  );
};

export default GetStarted;

