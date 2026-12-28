import { useState } from 'react';
import { Badge, Button, Heading, Paragraph } from 'kalki-ui';
import { ArrowRight, Check, Copy, Play, Terminal } from 'lucide-react';

type PackageManager = 'npm' | 'pnpm' | 'yarn' | 'bun';
type CommandMode = 'init' | 'add';

const COMMANDS: Record<CommandMode, Record<PackageManager, string>> = {
  init: {
    npm: 'npx create-kalki@latest my-app --template ts',
    pnpm: 'pnpm create kalki my-app --template ts',
    yarn: 'yarn create kalki my-app --template ts',
    bun: 'bun create kalki my-app --template ts',
  },
  add: {
    npm: 'npm install kalki-ui lucide-react',
    pnpm: 'pnpm add kalki-ui lucide-react',
    yarn: 'yarn add kalki-ui lucide-react',
    bun: 'bun add kalki-ui lucide-react',
  },
};

const TERMINAL_OUTPUT: Record<CommandMode, string[]> = {
  init: [
    '✔ Scaffolding TypeScript + Tailwind workspace in ./my-app',
    '✔ Configured adaptive light/dark design tokens',
    '✔ Installed 62 accessible UI primitives (14.2 kB gzipped)',
    '→ Done in 1.8s. Run `cd my-app && npm run dev` to launch.',
  ],
  add: [
    '✔ Resolved kalki-ui@3.2.3 and lucide-react@0.454.0',
    '✔ Added subpath tree-shaking exports',
    '✔ Verified peer React 18 compatibility',
    '→ Ready to import components from `kalki-ui`.',
  ],
};

const HeroSectionSix = () => {
  const [pm, setPm] = useState<PackageManager>('pnpm');
  const [mode, setMode] = useState<CommandMode>('init');
  const [copied, setCopied] = useState(false);
  const [showOutput, setShowOutput] = useState(true);

  const command = COMMANDS[mode][pm];

  const handleCopy = () => {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(command).catch(() => undefined);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section className="relative overflow-hidden bg-background text-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35 dark:opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--border)) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,transparent_20%,hsl(var(--background))_78%)]"
      />

      <div className="relative mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 flex flex-wrap items-center justify-center gap-2">
            <Badge variant="outline" pill size="sm" className="font-mono">
              v3.2.3
            </Badge>
            <Badge variant="success" pill size="sm">
              Zero config
            </Badge>
            <Badge variant="info" pill size="sm">
              Strict TypeScript
            </Badge>
          </div>

          <Heading
            as="h1"
            className="text-[2.2rem] font-bold leading-[1.06] tracking-[-0.04em] text-foreground sm:text-[3rem] lg:text-[3.5rem]"
          >
            Production interfaces from a single terminal command
          </Heading>

          <Paragraph className="mx-auto mt-4 max-w-2xl text-md leading-relaxed text-muted-foreground sm:text-lg">
            Skip boilerplate wiring. Scaffold accessible React primitives, keyboard navigation, and theme tokens with
            your preferred package manager in under two seconds.
          </Paragraph>
        </div>

        {/* Interactive Terminal Box */}
        <div className="mx-auto mt-10 max-w-3xl overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 text-zinc-100 shadow-2xl">
          {/* Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 bg-zinc-900/90 px-4 py-2.5">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-rose-500/90" />
                <span className="size-2.5 rounded-full bg-amber-400/90" />
                <span className="size-2.5 rounded-full bg-emerald-400/90" />
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-2xs text-zinc-400">
                <Terminal className="size-3.5" aria-hidden="true" />
                kalki-cli
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1" role="tablist" aria-label="Package manager">
              {(['npm', 'pnpm', 'yarn', 'bun'] as PackageManager[]).map((manager) => (
                <button
                  key={manager}
                  type="button"
                  role="tab"
                  aria-selected={pm === manager}
                  onClick={() => setPm(manager)}
                  className={`rounded-md px-2.5 py-1 font-mono text-2xs font-medium transition-colors ${
                    pm === manager
                      ? 'bg-zinc-800 text-zinc-50 ring-1 ring-zinc-700'
                      : 'text-zinc-400 hover:bg-zinc-800/60 hover:text-zinc-200'
                  }`}
                >
                  {manager}
                </button>
              ))}
            </div>
          </div>

          {/* Command Mode Switch + Copy Row */}
          <div className="p-4 sm:p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex rounded-lg border border-zinc-800 bg-zinc-900 p-0.5">
                <button
                  type="button"
                  onClick={() => setMode('init')}
                  className={`rounded-md px-2.5 py-1 text-2xs font-medium transition-colors ${
                    mode === 'init' ? 'bg-zinc-800 text-zinc-50' : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  New project
                </button>
                <button
                  type="button"
                  onClick={() => setMode('add')}
                  className={`rounded-md px-2.5 py-1 text-2xs font-medium transition-colors ${
                    mode === 'add' ? 'bg-zinc-800 text-zinc-50' : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  Existing app
                </button>
              </div>

              <button
                type="button"
                onClick={() => setShowOutput((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-md border border-zinc-800 bg-zinc-900 px-2.5 py-1 text-2xs font-medium text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-white"
              >
                <Play className="size-3" aria-hidden="true" />
                {showOutput ? 'Hide output' : 'Simulate run'}
              </button>
            </div>

            <div className="flex items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-900/75 px-3.5 py-3">
              <div className="min-w-0 flex-1 overflow-x-auto">
                <code className="block whitespace-nowrap font-mono text-xs text-emerald-300 sm:text-sm">
                  <span className="mr-2 select-none text-zinc-500">$</span>
                  {command}
                </code>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                aria-label="Copy install command"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-800 px-2.5 py-1.5 text-2xs font-medium text-zinc-100 transition-colors hover:bg-zinc-700"
              >
                {copied ? (
                  <>
                    <Check className="size-3.5 text-emerald-400" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="size-3.5 text-zinc-400" aria-hidden="true" />
                    Copy
                  </>
                )}
              </button>
            </div>

            {showOutput && (
              <div className="mt-4 space-y-1.5 rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-3.5 font-mono text-2xs leading-relaxed text-zinc-400 sm:text-xs">
                {TERMINAL_OUTPUT[mode].map((line, index) => (
                  <p
                    key={line}
                    className={
                      index === TERMINAL_OUTPUT[mode].length - 1
                        ? 'text-sky-300'
                        : 'text-zinc-300'
                    }
                  >
                    {line}
                  </p>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button type="button" variant="primary" size="lg" rounded className="max-sm:w-full px-6">
            Read CLI guide
            <ArrowRight className="ml-2 size-4" aria-hidden="true" />
          </Button>
          <Button type="button" variant="outline" size="lg" rounded className="max-sm:w-full px-6">
            Explore templates
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSectionSix;
