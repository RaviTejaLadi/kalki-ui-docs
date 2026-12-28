import { Tab, Tabs, Button, Stepper, Alert, AlertHeader, AlertBody } from 'kalki-ui';
import Head from '@/components/Head';
import { usage } from './tabsData';
import { compExampleCode, componentCode, setupSnippet } from './Snippet';
import { Code, Terminal } from 'lucide-react';
import React from 'react';

const GetStarted: React.FC = () => {
  return (
    <div className="docs-width max-w-3xl py-10 sm:py-14">
      <Head title="Quick start" />
      <header className="mb-8 border-b border-border/80 pb-6">
        <p className="mb-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--docs-accent)]">
          Documentation
        </p>
        <h1 className="docs-page-title">Quick start</h1>
        <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Install Kalki UI and ship macOS-inspired components in minutes. No Tailwind CSS required in your app.
        </p>
      </header>

      <Stepper>
        <Stepper.Step step="1" title="Install the package" status="complete">
          <Stepper.Description>
            Peer dependencies: <code>react</code> and <code>react-dom</code> (^16.8 – ^19). Styles are prebuilt and
            scoped to <code>.kalki-ui</code>.
          </Stepper.Description>
          <Tabs size="sm" aria-label="Package manager">
            {usage.map((item) => (
              <Tab label={item.label} key={item.label} value={item.label} leftIcon={item.icon}>
                <Stepper.CodeBlock code={item.content.trim()} language="bash" />
              </Tab>
            ))}
          </Tabs>
        </Stepper.Step>

        <Stepper.Step step="2" title="Import styles once" status="current">
          <Stepper.Description>
            Import the prebuilt stylesheet once in your app entry file (e.g. <code>main.tsx</code> or{' '}
            <code>layout.tsx</code>).
          </Stepper.Description>
          <Stepper.CodeBlock code={setupSnippet.trim()} language="ts" />
        </Stepper.Step>

        <Stepper.Step step="3" title="Import components" status="upcoming">
          <Stepper.Description>Prefer tree-shakeable deep imports or import from the root package.</Stepper.Description>
          <Stepper.CodeBlock code={componentCode.trim()} language="tsx" />
        </Stepper.Step>

        <Stepper.Step step="4" title="Render your first component" status="upcoming">
          <Tabs size="sm" aria-label="Example view">
            <Tab label="Preview" value="preview" leftIcon={<Terminal className="size-3.5" />}>
              <div className="flex flex-wrap items-center gap-3 p-1">
                <Button size="sm" onClick={() => alert('Button clicked!')}>
                  Click me
                </Button>
                <Button size="sm" variant="outline">
                  Secondary
                </Button>
              </div>
            </Tab>
            <Tab label="Code" value="code" leftIcon={<Code className="size-3.5" />}>
              <Stepper.CodeBlock code={compExampleCode.trim()} language="tsx" />
            </Tab>
          </Tabs>
        </Stepper.Step>
      </Stepper>

      <div className="mt-6">
        <Alert variant="info">
          <AlertHeader>Dark mode support</AlertHeader>
          <AlertBody>
            Add the <code>.dark</code> class to <code>&lt;html&gt;</code> (or any ancestor container) to switch every
            Kalki UI surface and token to its calibrated macOS dark appearance.
          </AlertBody>
        </Alert>
      </div>
    </div>
  );
};

export default GetStarted;
