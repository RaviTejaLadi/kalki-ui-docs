import React, { useEffect, useRef, useState } from 'react';
import { Badge, Button, Stepper } from 'kalki-ui';
import type { StepStatus } from 'kalki-ui';
import { Check, Copy, RotateCcw, Terminal } from 'lucide-react';

type PackageManager = 'npm' | 'pnpm' | 'yarn';

const INSTALL_CMD: Record<PackageManager, string> = {
  npm: 'npm install kalki-ui lucide-react',
  pnpm: 'pnpm add kalki-ui lucide-react',
  yarn: 'yarn add kalki-ui lucide-react',
};

const DEV_CMD: Record<PackageManager, string> = {
  npm: 'npm run dev',
  pnpm: 'pnpm dev',
  yarn: 'yarn dev',
};

interface StepConfig {
  id: string;
  step: string;
  title: string;
  description: string;
  language: string;
  getCode: (pm: PackageManager) => string;
}

const STEPS: StepConfig[] = [
  {
    id: 'install',
    step: '1',
    title: 'Install packages',
    description: 'Add kalki-ui and lucide-react icons to your React + Tailwind project.',
    language: 'bash',
    getCode: (pm) => INSTALL_CMD[pm],
  },
  {
    id: 'styles',
    step: '2',
    title: 'Import base stylesheet',
    description: 'Load the compiled theme tokens once at your application entry point.',
    language: 'tsx',
    getCode: () => "import 'kalki-ui/styles.css';\nimport './index.css';",
  },
  {
    id: 'render',
    step: '3',
    title: 'Render your first component',
    description: 'Import components directly with full TypeScript autocomplete and zero runtime CSS.',
    language: 'tsx',
    getCode: () =>
      "import { Badge, Button } from 'kalki-ui';\n\nexport function Welcome() {\n  return (\n    <div className=\"flex items-center gap-3\">\n      <Badge variant=\"success\" pill>Ready</Badge>\n      <Button variant=\"primary\">Launch app</Button>\n    </div>\n  );\n}",
  },
  {
    id: 'verify',
    step: '4',
    title: 'Start the dev server',
    description: 'Boot your local preview server and toggle dark mode to confirm semantic tokens.',
    language: 'bash',
    getCode: (pm) => DEV_CMD[pm],
  },
];

const ContentSetupStepper: React.FC = () => {
  const [pm, setPm] = useState<PackageManager>('pnpm');
  const [completedCount, setCompletedCount] = useState<number>(1);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const progress = Math.round((completedCount / STEPS.length) * 100);

  const getStatus = (index: number): StepStatus => {
    if (index < completedCount) return 'complete';
    if (index === completedCount) return 'current';
    return 'upcoming';
  };

  const handleCopy = async (id: string, code: string) => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // Clipboard may be restricted in sandboxed preview frames.
    }
    setCopiedId(id);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopiedId(null), 1600);
  };

  return (
    <section className="mx-auto w-full max-w-3xl text-foreground">
      {/* Header & Controls */}
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
            <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
            Quickstart Guide
          </div>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Up and running in 4 steps
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Pick your package manager, copy each snippet, and check off steps as you go.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <div
            role="group"
            aria-label="Package manager"
            className="inline-flex rounded-lg border border-border bg-muted p-0.5"
          >
            {(['npm', 'pnpm', 'yarn'] as PackageManager[]).map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={pm === option}
                onClick={() => setPm(option)}
                className={`rounded-md px-2.5 py-1 font-mono text-xs font-medium transition-colors ${
                  pm === option
                    ? 'bg-card text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {option}
              </button>
            ))}
          </div>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setCompletedCount(0)}
            disabled={completedCount === 0}
            aria-label="Reset progress"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
        </div>
      </div>

      {/* Progress Strip */}
      <div className="mb-5 rounded-xl border border-border bg-card px-4 py-3 shadow-sm">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-foreground">Setup progress</span>
          <span className="flex items-center gap-2 tabular-nums text-muted-foreground">
            <span>
              {completedCount} of {STEPS.length} complete
            </span>
            {progress === 100 && (
              <Badge variant="success" pill size="sm">
                All done
              </Badge>
            )}
          </span>
        </div>
        <div
          className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted"
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Quickstart setup progress"
        >
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              progress === 100 ? 'bg-emerald-500' : 'bg-primary'
            }`}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Kalki UI Stepper */}
      <Stepper className="border-border bg-card">
        {STEPS.map((item, index) => {
          const status = getStatus(index);
          const code = item.getCode(pm);
          const isCopied = copiedId === item.id;
          return (
            <Stepper.Step
              key={item.id}
              step={status === 'complete' ? undefined : item.step}
              title={item.title}
              status={status}
            >
              <Stepper.Description>{item.description}</Stepper.Description>
              <div className="relative">
                <Stepper.CodeBlock code={code} language={item.language} className="pr-16" />
                <button
                  type="button"
                  onClick={() => {
                    handleCopy(item.id, code).catch(() => undefined);
                  }}
                  aria-label={`Copy step ${item.step} code`}
                  className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-md border border-border bg-card px-2 py-1 text-[11px] font-medium text-foreground shadow-sm transition-colors hover:bg-muted"
                >
                  {isCopied ? (
                    <Check className="h-3 w-3 text-success" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3 w-3" aria-hidden="true" />
                  )}
                  {isCopied ? 'Copied' : 'Copy'}
                </button>
              </div>
              <div className="flex items-center justify-end pt-1">
                <Button
                  type="button"
                  variant={status === 'complete' ? 'outline' : 'secondary'}
                  size="xs"
                  onClick={() =>
                    setCompletedCount(status === 'complete' ? index : Math.max(completedCount, index + 1))
                  }
                >
                  {status === 'complete' ? 'Completed' : 'Mark step done'}
                </Button>
              </div>
            </Stepper.Step>
          );
        })}
      </Stepper>
    </section>
  );
};

export default ContentSetupStepper;
