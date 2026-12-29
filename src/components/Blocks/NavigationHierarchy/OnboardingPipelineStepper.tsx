import { useState } from 'react';
import { Button, Progress, Stepper } from 'kalki-ui';

export default function OnboardingPipelineStepper() {
  const [step, setStep] = useState(1);
  const st = (i: number) => (i < step ? 'complete' : i === step ? 'current' : 'upcoming');
  return (
    <div className="mx-auto w-full max-w-lg space-y-4 rounded-2xl border border-border bg-card p-5">
      <Progress value={(step / 3) * 100} size="xs" color="primary" label="Setup progress" />
      <Stepper className="p-0">
        <Stepper.Step step="1" title="Install Kalki UI" status={st(0)} />
        <Stepper.Step step="2" title="Import Styles" status={st(1)} />
        <Stepper.Step step="3" title="Ship Blocks" status={st(2)} />
      </Stepper>
      <div className="flex justify-end gap-2">
        <Button size="xs" variant="outline" disabled={step === 0} onClick={() => setStep((s) => Math.max(0, s - 1))}>Back</Button>
        <Button size="xs" variant="primary" disabled={step === 3} onClick={() => setStep((s) => Math.min(3, s + 1))}>Next</Button>
      </div>
    </div>
  );
}
