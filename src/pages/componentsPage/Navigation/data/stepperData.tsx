import { Stepper } from 'kalki-ui';
import { docsData } from '@/types/docsData';

export const columns = ['Name', 'Type', 'Default', 'Description'];
export const rows = [
  ['className', 'string', '-', 'Additional CSS classes applied to the Stepper root.'],
  ['children', 'ReactNode', '-', 'Stepper.Step children describing each step.'],
  ['step', 'string', '-', 'Optional step indicator label shown in the circle.'],
  ['title', 'string', '-', 'Title displayed for each Stepper.Step.'],
  ['status', "'upcoming' | 'current' | 'complete'", 'upcoming', 'Visual state for each step marker and connector.'],
];

export const docs: docsData[] = [
  {
    title: 'Basic Stepper',
    desc: 'A vertical step list with status-aware markers for guides and onboarding.',
    code: `
import { Stepper } from "kalki-ui";
export default function BasicStepper() {
  return (
    <Stepper>
      <Stepper.Step step="1" title="Install" status="complete">
        Install the package with your preferred package manager.
      </Stepper.Step>
      <Stepper.Step step="2" title="Configure" status="current">
        Add theme and provider setup to your app entry.
      </Stepper.Step>
      <Stepper.Step step="3" title="Use" status="upcoming">
        Import components and start building your UI.
      </Stepper.Step>
    </Stepper>
  );
}
`,
    snippet: (
      <Stepper className="w-full max-w-md p-0">
        <Stepper.Step step="1" title="Install" status="complete">
          Install the package with your preferred package manager.
        </Stepper.Step>
        <Stepper.Step step="2" title="Configure" status="current">
          Add theme and provider setup to your app entry.
        </Stepper.Step>
        <Stepper.Step step="3" title="Use" status="upcoming">
          Import components and start building your UI.
        </Stepper.Step>
      </Stepper>
    ),
  },
  {
    title: 'Stepper with Code Block',
    desc: 'Attach code snippets to a step using Stepper.CodeBlock.',
    code: `
import { Stepper } from "kalki-ui";

export default function StepperWithCode() {
  return (
    <Stepper>
      <Stepper.Step step="1" title="Install package">
        <Stepper.Description>Run the install command in your project.</Stepper.Description>
        <Stepper.CodeBlock code="npm install kalki-ui" language="bash" />
      </Stepper.Step>
    </Stepper>
  );
}
`,
    snippet: (
      <Stepper className="w-full max-w-md p-0">
        <Stepper.Step step="1" title="Install package" status="current">
          <Stepper.Description>Run the install command in your project.</Stepper.Description>
          <Stepper.CodeBlock code="npm install kalki-ui" language="bash" />
        </Stepper.Step>
      </Stepper>
    ),
  },
  {
    level: 'advanced',
    title: 'Production Deployment Checklist Pipeline',
    desc: 'Combine completed, current, and upcoming steps with code snippets for CI/CD runbooks.',
    code: `<Stepper>\n  <Stepper.Step step="1" title="Build package" status="complete">\n    <Stepper.CodeBlock code="npm run build" language="bash" />\n  </Stepper.Step>\n  <Stepper.Step step="2" title="Verify preview" status="current">\n    <Stepper.Description>Run visual QA across desktop and mobile viewports.</Stepper.Description>\n  </Stepper.Step>\n  <Stepper.Step step="3" title="Promote release" status="upcoming">\n    <Stepper.Description>Tag release and push to GitHub.</Stepper.Description>\n  </Stepper.Step>\n</Stepper>`,
    snippet: (
      <Stepper className="w-full max-w-md p-0">
        <Stepper.Step step="1" title="Build package" status="complete">
          <Stepper.CodeBlock code="npm run build" language="bash" />
        </Stepper.Step>
        <Stepper.Step step="2" title="Verify preview" status="current">
          <Stepper.Description>Run visual QA across desktop and mobile viewports.</Stepper.Description>
        </Stepper.Step>
        <Stepper.Step step="3" title="Promote release" status="upcoming">
          <Stepper.Description>Tag release and push to GitHub.</Stepper.Description>
        </Stepper.Step>
      </Stepper>
    ),
  },
];
