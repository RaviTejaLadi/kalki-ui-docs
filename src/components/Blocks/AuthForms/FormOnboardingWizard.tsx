import { useId, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Globe2, Layers, Sparkles, Users } from 'lucide-react';
import { Alert, AlertBody, Badge, Button, Card, CardContent, CardFooter, CardHeader } from 'kalki-ui';

const STEPS = [
  { id: 1, title: 'Workspace', subtitle: 'Name & region' },
  { id: 2, title: 'Your team', subtitle: 'Role & focus' },
  { id: 3, title: 'Defaults', subtitle: 'Review & launch' },
];

const ROLES = [
  { id: 'engineering', label: 'Engineering', desc: 'Deploys, APIs & incident workflows' },
  { id: 'design', label: 'Design', desc: 'Systems, critiques & handoff specs' },
  { id: 'product', label: 'Product', desc: 'Roadmaps, launches & metrics' },
  { id: 'operations', label: 'Operations', desc: 'Permissions, billing & compliance' },
];

const FormOnboardingWizard = () => {
  const workspaceId = useId();
  const slugId = useId();
  const regionId = useId();

  const [step, setStep] = useState(1);
  const [workspaceName, setWorkspaceName] = useState('Acme Product Lab');
  const [slug, setSlug] = useState('acme-product-lab');
  const [region, setRegion] = useState('us-west');
  const [role, setRole] = useState('engineering');
  const [teamSize, setTeamSize] = useState('11-50');
  const [starterTemplates, setStarterTemplates] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(true);
  const [auditStrict, setAuditStrict] = useState(false);
  const [error, setError] = useState('');
  const [finished, setFinished] = useState(false);

  const handleNameChange = (value: string) => {
    setWorkspaceName(value);
    const derived = value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    setSlug(derived);
  };

  const handleNext = () => {
    if (step === 1) {
      if (workspaceName.trim().length < 2 || slug.trim().length < 2) {
        setError('Provide a workspace name and URL slug with at least 2 characters.');
        return;
      }
      setError('');
      setStep(2);
    } else if (step === 2) {
      setError('');
      setStep(3);
    } else {
      setError('');
      setFinished(true);
    }
  };

  const progressPercent = finished ? 100 : (step / STEPS.length) * 100;

  if (finished) {
    return (
      <Card className="mx-auto w-full max-w-2xl shadow-sm">
        <CardContent className="flex flex-col items-center p-8 text-center">
          <div
            className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl text-success"
            style={{ backgroundColor: 'color-mix(in srgb, var(--success) 14%, transparent)' }}
          >
            <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
          </div>
          <Badge variant="success" pill size="sm">
            Setup complete
          </Badge>
          <h3 className="mt-3 text-2xl font-bold tracking-tight text-foreground">
            {workspaceName} is ready
          </h3>
          <p className="mt-1.5 max-w-md text-sm text-muted-foreground">
            Your workspace URL is configured and tailored for your {role} team in region {region}.
          </p>

          <dl className="mt-6 grid w-full max-w-lg grid-cols-1 gap-3 rounded-xl border border-border bg-muted/40 p-4 text-left sm:grid-cols-3">
            <div>
              <dt className="text-[11px] font-medium text-muted-foreground">Workspace URL</dt>
              <dd className="mt-0.5 truncate font-mono text-xs font-semibold text-foreground">{slug}.app</dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium text-muted-foreground">Primary team</dt>
              <dd className="mt-0.5 text-xs font-semibold capitalize text-foreground">{role}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium text-muted-foreground">Members</dt>
              <dd className="mt-0.5 text-xs font-semibold text-foreground">{teamSize} seats</dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-wrap justify-center gap-2.5">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setFinished(false);
                setStep(1);
              }}
            >
              Start over
            </Button>
            <Button
              type="button"
              variant="primary"
              onClick={() => {
                setFinished(false);
                setStep(3);
              }}
            >
              Review settings
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="mx-auto w-full max-w-3xl shadow-sm">
      <CardHeader className="border-b border-border pb-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold tracking-tight text-foreground">Set up your workspace</h2>
            <p className="text-xs text-muted-foreground">Three quick steps to configure defaults for your team.</p>
          </div>
          <Badge variant="outline" pill size="sm" className="font-mono tabular-nums">
            Step {step} of {STEPS.length}
          </Badge>
        </div>

        {/* Stepper progress */}
        <div className="mt-4 space-y-3">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted" aria-hidden="true">
            <div
              className="h-full rounded-full bg-primary transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <ol className="grid grid-cols-3 gap-2">
            {STEPS.map((item) => {
              const complete = item.id < step;
              const current = item.id === step;
              return (
                <li key={item.id} className="flex items-center gap-2">
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold transition-colors ${
                      complete
                        ? 'bg-success text-success-foreground'
                        : current
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {complete ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : item.id}
                  </span>
                  <div className="min-w-0">
                    <div
                      className={`truncate text-xs font-semibold ${
                        current || complete ? 'text-foreground' : 'text-muted-foreground'
                      }`}
                    >
                      {item.title}
                    </div>
                    <div className="hidden truncate text-[11px] text-muted-foreground sm:block">{item.subtitle}</div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </CardHeader>

      <CardContent className="pt-5 space-y-4">
        {error && (
          <Alert variant="danger" role="alert">
            <AlertBody className="mt-0">{error}</AlertBody>
          </Alert>
        )}

        {step === 1 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Globe2 className="h-4 w-4 text-primary" aria-hidden="true" />
              Workspace identity
            </div>
            <div className="space-y-1.5">
              <label htmlFor={workspaceId} className="block text-xs font-medium text-foreground">
                Workspace name
              </label>
              <input
                id={workspaceId}
                type="text"
                value={workspaceName}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="Acme Product Lab"
                className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor={slugId} className="block text-xs font-medium text-foreground">
                Workspace URL
              </label>
              <div className="flex items-center overflow-hidden rounded-lg border border-input bg-background focus-within:border-primary focus-within:ring-2 focus-within:ring-ring/30">
                <input
                  id={slugId}
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
                  className="h-9 flex-1 bg-transparent px-3 font-mono text-sm text-foreground focus:outline-none"
                />
                <span className="border-l border-border bg-muted/50 px-3 py-2 font-mono text-xs text-muted-foreground">
                  .northstar.app
                </span>
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor={regionId} className="block text-xs font-medium text-foreground">
                Primary data region
              </label>
              <select
                id={regionId}
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"
              >
                <option value="us-west">United States (Oregon · us-west)</option>
                <option value="eu-central">European Union (Frankfurt · eu-central)</option>
                <option value="ap-south">Asia Pacific (Mumbai · ap-south)</option>
              </select>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <Users className="h-4 w-4 text-primary" aria-hidden="true" />
                Which function leads this workspace?
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2" role="radiogroup" aria-label="Team function">
                {ROLES.map((item) => {
                  const active = role === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setRole(item.id)}
                      className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-colors ${
                        active ? 'border-primary bg-muted/40' : 'border-border bg-card hover:bg-muted/30'
                      }`}
                    >
                      <span className="flex w-full items-center justify-between text-sm font-semibold text-foreground">
                        {item.label}
                        {active && <Check className="h-4 w-4 text-primary" aria-hidden="true" />}
                      </span>
                      <span className="mt-1 text-xs text-muted-foreground">{item.desc}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <span className="block text-xs font-medium text-foreground">Expected team size</span>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Expected team size">
                {['1-10', '11-50', '51-200', '200+'].map((size) => (
                  <button
                    key={size}
                    type="button"
                    aria-pressed={teamSize === size}
                    onClick={() => setTeamSize(size)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      teamSize === size
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border bg-background text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {size} people
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Layers className="h-4 w-4 text-primary" aria-hidden="true" />
              Workspace defaults
            </div>

            <div className="divide-y divide-border rounded-xl border border-border bg-background">
              {[
                {
                  label: 'Install starter templates',
                  desc: 'Add sample boards, checklists, and release views.',
                  checked: starterTemplates,
                  toggle: () => setStarterTemplates((prev) => !prev),
                },
                {
                  label: 'Weekly summary digest',
                  desc: 'Email workspace admins a Friday progress snapshot.',
                  checked: weeklyDigest,
                  toggle: () => setWeeklyDigest((prev) => !prev),
                },
                {
                  label: 'Strict audit retention',
                  desc: 'Require approval notes before role or billing updates.',
                  checked: auditStrict,
                  toggle: () => setAuditStrict((prev) => !prev),
                },
              ].map((pref) => (
                <div key={pref.label} className="flex items-center justify-between gap-4 px-4 py-3.5">
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-foreground">{pref.label}</div>
                    <div className="text-xs text-muted-foreground">{pref.desc}</div>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={pref.checked}
                    aria-label={pref.label}
                    onClick={pref.toggle}
                    className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
                      pref.checked ? 'bg-primary' : 'bg-muted'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 rounded-full bg-card shadow-sm transition-transform ${
                        pref.checked ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-border bg-muted/40 px-3.5 py-2.5 text-xs text-muted-foreground">
              <Sparkles className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              Ready to launch <span className="font-semibold text-foreground">{workspaceName}</span> ({slug}.northstar.app) in{' '}
              <span className="font-medium text-foreground">{region}</span>.
            </div>
          </div>
        )}
      </CardContent>

      <CardFooter className="justify-between border-t border-border bg-muted/25 py-3.5">
        <Button
          type="button"
          variant="outline"
          disabled={step === 1}
          onClick={() => {
            setError('');
            setStep((prev) => Math.max(1, prev - 1));
          }}
          className="gap-1.5"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back
        </Button>
        <Button type="button" variant="primary" onClick={handleNext} className="gap-1.5">
          {step === STEPS.length ? 'Create workspace' : 'Continue'}
          {step < STEPS.length && <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default FormOnboardingWizard;
