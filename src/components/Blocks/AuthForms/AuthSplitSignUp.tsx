import { useId, useMemo, useState, type FormEvent } from 'react';
import { Check, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import { Alert, AlertBody, AlertHeader, Avatar, AvatarFallback, Badge, Button } from 'kalki-ui';

const HIGHLIGHTS = [
  { icon: Zap, label: 'Zero-config CI previews for every pull request' },
  { icon: ShieldCheck, label: 'SOC 2 Type II controls, SAML SSO, and audit logs' },
  { icon: Sparkles, label: 'Role-based workspaces designed for scaling teams' },
];

const getPasswordScore = (value: string) => {
  let score = 0;
  if (value.length >= 8) score += 1;
  if (/[A-Z]/.test(value) && /[a-z]/.test(value)) score += 1;
  if (/\d/.test(value)) score += 1;
  if (/[^A-Za-z0-9]/.test(value)) score += 1;
  return score;
};

const STRENGTH_META = [
  { label: 'Enter a password', color: 'var(--secondary)' },
  { label: 'Weak', color: 'var(--danger)' },
  { label: 'Fair', color: 'var(--warning)' },
  { label: 'Good', color: 'var(--info)' },
  { label: 'Strong', color: 'var(--success)' },
];

const AuthSplitSignUp = () => {
  const firstNameId = useId();
  const lastNameId = useId();
  const emailId = useId();
  const passwordId = useId();
  const termsId = useId();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState('');
  const [created, setCreated] = useState<{ name: string; email: string } | null>(null);

  const score = useMemo(() => getPasswordScore(password), [password]);
  const strength = STRENGTH_META[score];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!firstName.trim() || !lastName.trim()) {
      setError('Please enter your first and last name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid work email address.');
      return;
    }
    if (score < 2) {
      setError('Choose a stronger password with at least 8 characters and mixed character types.');
      return;
    }
    if (!accepted) {
      setError('Accept the terms of service to create your workspace.');
      return;
    }

    setError('');
    setCreated({ name: `${firstName.trim()} ${lastName.trim()}`, email: email.trim() });
  };

  return (
    <div className="mx-auto grid w-full max-w-5xl grid-cols-1 overflow-hidden rounded-2xl border border-border bg-card shadow-sm lg:grid-cols-12">
      {/* Curated dark brand panel */}
      <aside
        className="relative flex flex-col justify-between gap-8 p-7 sm:p-9 lg:col-span-5"
        style={{
          background:
            'radial-gradient(circle at 18% 12%, color-mix(in srgb, var(--primary) 34%, transparent), transparent 58%), #12141a',
          color: '#f5f5f7',
        }}
      >
        <div className="space-y-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">
              K
            </span>
            <span className="text-sm font-semibold tracking-tight">Northstar Cloud</span>
          </div>

          <div className="space-y-3">
            <Badge variant="outline" pill size="sm" className="border-white/20 bg-white/10 text-white">
              14-day Pro trial · No card needed
            </Badge>
            <h2 className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
              Ship product faster with a calmer workflow.
            </h2>
            <p className="text-sm leading-relaxed text-white/75">
              Join 12,000+ product and engineering teams managing releases, permissions, and customer rollouts in one
              unified workspace.
            </p>
          </div>

          <ul className="space-y-3 pt-1">
            {HIGHLIGHTS.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-start gap-2.5 text-sm text-white/90">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>

        <figure className="rounded-xl border border-white/10 bg-white/5 p-4">
          <blockquote className="text-xs leading-relaxed text-white/90">
            “Onboarding our 60-person engineering org took under twenty minutes. The permission defaults and instant
            audit history saved us weeks.”
          </blockquote>
          <figcaption className="mt-3 flex items-center gap-2.5">
            <Avatar size="sm">
              <AvatarFallback className="bg-primary text-primary-foreground text-[11px] font-semibold">
                MR
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <div className="truncate text-xs font-semibold text-white">Maya Ramanathan</div>
              <div className="truncate text-[11px] text-white/70">VP Engineering, Latticework</div>
            </div>
          </figcaption>
        </figure>
      </aside>

      {/* Registration form column */}
      <section className="flex flex-col justify-center p-6 sm:p-9 lg:col-span-7">
        <div className="mx-auto w-full max-w-md space-y-5">
          <div>
            <h3 className="text-xl font-bold tracking-tight text-foreground">Create your workspace</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Start free today and invite teammates whenever you are ready.
            </p>
          </div>

          {error && (
            <Alert variant="danger" role="alert">
              <AlertBody className="mt-0">{error}</AlertBody>
            </Alert>
          )}

          {created ? (
            <Alert variant="success" role="status">
              <AlertHeader>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4" aria-hidden="true" />
                  Account created
                </span>
              </AlertHeader>
              <AlertBody>
                Welcome, {created.name}. We sent a verification link to {created.email}.
              </AlertBody>
              <div className="mt-3">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setCreated(null);
                    setFirstName('');
                    setLastName('');
                    setEmail('');
                    setPassword('');
                    setAccepted(false);
                  }}
                >
                  Create another account
                </Button>
              </div>
            </Alert>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor={firstNameId} className="block text-xs font-medium text-foreground">
                    First name
                  </label>
                  <input
                    id={firstNameId}
                    type="text"
                    autoComplete="given-name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Priya"
                    className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor={lastNameId} className="block text-xs font-medium text-foreground">
                    Last name
                  </label>
                  <input
                    id={lastNameId}
                    type="text"
                    autoComplete="family-name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Nair"
                    className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor={emailId} className="block text-xs font-medium text-foreground">
                  Work email
                </label>
                <input
                  id={emailId}
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="priya@company.com"
                  className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor={passwordId} className="block text-xs font-medium text-foreground">
                  Password
                </label>
                <input
                  id={passwordId}
                  type="password"
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 8 characters"
                  className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"
                />
                <div className="flex items-center gap-1.5 pt-1" aria-hidden="true">
                  {[1, 2, 3, 4].map((segment) => (
                    <span
                      key={segment}
                      className="h-1.5 flex-1 rounded-full bg-muted transition-colors"
                      style={segment <= score ? { backgroundColor: strength.color } : undefined}
                    />
                  ))}
                </div>
                <p className="text-[11px] text-muted-foreground" aria-live="polite">
                  Password strength: <span className="font-medium text-foreground">{strength.label}</span>
                </p>
              </div>

              <div className="flex items-start gap-2.5 pt-0.5">
                <input
                  id={termsId}
                  type="checkbox"
                  checked={accepted}
                  onChange={(e) => setAccepted(e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 rounded border-input accent-primary"
                />
                <label htmlFor={termsId} className="text-xs leading-relaxed text-muted-foreground">
                  I agree to the workspace Terms of Service and Privacy Notice.
                </label>
              </div>

              <Button type="submit" variant="primary" className="w-full justify-center">
                Create free account
              </Button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};

export default AuthSplitSignUp;
