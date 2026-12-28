import { useEffect, useId, useRef, useState } from 'react';
import { Badge, Tag, TagText } from 'kalki-ui';
import { Check, CheckCircle2, Copy, Terminal } from 'lucide-react';

type LangKey = 'ts' | 'python' | 'curl';

const SNIPPETS: Record<LangKey, { label: string; filename: string; raw: string }> = {
  ts: {
    label: 'TypeScript',
    filename: 'deploy.ts',
    raw: `import { KalkiClient } from '@kalki/sdk';

const client = new KalkiClient({
  apiKey: process.env.KALKI_API_KEY,
});

const deployment = await client.deployments.create({
  project: 'storefront-web',
  region: 'global-edge',
  checks: { accessibility: true, budgetKb: 60 },
});

console.log(deployment.url);`,
  },
  python: {
    label: 'Python',
    filename: 'deploy.py',
    raw: `import os
from kalki import KalkiClient

client = KalkiClient(api_key=os.environ["KALKI_API_KEY"])

deployment = client.deployments.create(
    project="storefront-web",
    region="global-edge",
    checks={"accessibility": True, "budget_kb": 60},
)

print(deployment.url)`,
  },
  curl: {
    label: 'cURL',
    filename: 'terminal',
    raw: `curl -X POST https://api.kalki.dev/v2/deployments \\
  -H "Authorization: Bearer $KALKI_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "project": "storefront-web",
    "region": "global-edge",
    "checks": { "accessibility": true, "budgetKb": 60 }
  }'`,
  },
};

const FeatureDeveloperApi = () => {
  const [lang, setLang] = useState<LangKey>('ts');
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);
  const baseId = useId();

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SNIPPETS[lang].raw);
    } catch {
      // Clipboard may be restricted in sandboxed preview frames.
    }
    setCopied(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      aria-labelledby={`${baseId}-heading`}
      className="w-full bg-background py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Copy column */}
          <div className="min-w-0 lg:col-span-5">
            <Badge variant="primary" pill size="sm" className="mb-3">
              <Terminal className="mr-1 h-3 w-3" aria-hidden="true" />
              Developer SDK
            </Badge>
            <h2
              id={`${baseId}-heading`}
              className="text-balance text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl lg:text-4xl"
            >
              Trigger verified deploys in six lines of code
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-md">
              Typed clients, automatic exponential backoff, and idempotent mutation keys mean scripts stay resilient even under peak traffic.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-foreground">
              {[
                'Strict OpenAPI 3.1 schemas with end-to-end autocomplete',
                'Signed webhook verification helpers included out of the box',
                'Built-in dry-run mode for CI pipelines and preview checks',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-success"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              {['REST', 'Webhooks', 'Edge-ready', 'OpenAPI 3.1'].map((label) => (
                <Tag key={label} variant="light" size="sm">
                  <TagText>{label}</TagText>
                </Tag>
              ))}
            </div>
          </div>

          {/* Dark code window */}
          <div className="min-w-0 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 text-zinc-100 shadow-lg lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 bg-zinc-900/80 px-4 py-2.5">
              <div className="flex items-center gap-3">
                <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>

                <div
                  role="tablist"
                  aria-label="SDK language"
                  className="inline-flex items-center gap-1"
                >
                  {(Object.keys(SNIPPETS) as LangKey[]).map((key) => {
                    const active = lang === key;
                    return (
                      <button
                        key={key}
                        id={`${baseId}-tab-${key}`}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        aria-controls={`${baseId}-panel-${key}`}
                        onClick={() => {
                          setLang(key);
                          setCopied(false);
                        }}
                        className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                          active
                            ? 'bg-zinc-800 text-zinc-50'
                            : 'text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200'
                        }`}
                      >
                        {SNIPPETS[key].label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  handleCopy().catch(() => undefined);
                }}
                aria-label={`Copy ${SNIPPETS[lang].label} snippet`}
                className="inline-flex items-center gap-1.5 rounded-md border border-zinc-700 bg-zinc-800/80 px-2.5 py-1 text-xs font-medium text-zinc-200 transition-colors hover:bg-zinc-700"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy
                  </>
                )}
              </button>
            </div>

            <div
              id={`${baseId}-panel-${lang}`}
              role="tabpanel"
              aria-labelledby={`${baseId}-tab-${lang}`}
              className="overflow-x-auto p-5"
            >
              <div className="mb-3 font-mono text-[11px] text-zinc-500">
                {SNIPPETS[lang].filename}
              </div>
              <pre className="font-mono text-xs leading-6 text-zinc-100">
                <code>{SNIPPETS[lang].raw}</code>
              </pre>
            </div>

            {/* Simulated response footer */}
            <div className="border-t border-zinc-800 bg-zinc-900/60 px-5 py-3.5">
              <div className="mb-2 flex items-center justify-between text-[11px]">
                <span className="inline-flex items-center gap-2 font-mono text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  200 OK · application/json
                </span>
                <span className="font-mono tabular-nums text-zinc-400">38ms</span>
              </div>
              <pre className="overflow-x-auto font-mono text-[11px] leading-5 text-zinc-400">
                <code>{`{ "id": "dpl_9f42a", "status": "ready", "url": "https://storefront-web.kalki.app" }`}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureDeveloperApi;
