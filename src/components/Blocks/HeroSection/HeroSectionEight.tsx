import { useState, type FormEvent } from 'react';
import { Avatar, AvatarFallback, Badge, Button, Heading, Paragraph } from 'kalki-ui';
import { AlertCircle, ArrowRight, CheckCircle2, Mail, ShieldCheck, Sparkles } from 'lucide-react';

const ROLES = ['Engineer', 'Designer', 'Founder', 'Product Lead'] as const;
const AVATAR_INITIALS = ['NK', 'AL', 'MR', 'ST', 'PD'];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const HeroSectionEight = () => {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<(typeof ROLES)[number]>('Engineer');
  const [error, setError] = useState<string | null>(null);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleaned = email.trim();
    if (!cleaned) {
      setError('Please enter your work email address.');
      return;
    }
    if (!EMAIL_PATTERN.test(cleaned)) {
      setError('Please enter a valid email address (for example, alex@company.com).');
      return;
    }
    setError(null);
    setSubmittedEmail(cleaned);
  };

  const handleReset = () => {
    setEmail('');
    setError(null);
    setSubmittedEmail(null);
  };

  return (
    <section className="relative overflow-hidden bg-background text-foreground px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-border/85 bg-card px-5 py-12 text-center shadow-lg sm:px-10 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(0,113,227,0.12),transparent_70%)] dark:bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(10,132,255,0.2),transparent_70%)]"
        />

        <div className="relative">
          <Badge variant="warning" pill size="sm" className="mb-5 inline-flex items-center gap-1.5">
            <Sparkles className="size-3" aria-hidden="true" />
            Private beta cohort · 412 seats remaining
          </Badge>

          <Heading
            as="h1"
            className="mx-auto max-w-3xl text-[2.2rem] font-bold leading-[1.06] tracking-[-0.04em] text-foreground sm:text-[3rem] lg:text-[3.4rem]"
          >
            Join the next era of collaborative product ops
          </Heading>

          <Paragraph className="mx-auto mt-4 max-w-xl text-md leading-relaxed text-muted-foreground sm:text-lg">
            Reserve early access to automated changelogs, design drift checks, and unified release approvals before our
            public launch.
          </Paragraph>

          {/* Role Picker */}
          {!submittedEmail && (
            <div className="mt-7 flex flex-wrap items-center justify-center gap-2" role="group" aria-label="Your primary role">
              {ROLES.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={role === item}
                  onClick={() => setRole(item)}
                  className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                    role === item
                      ? 'border-blue-500/50 bg-blue-500/10 text-blue-700 dark:border-sky-400/50 dark:bg-sky-500/15 dark:text-sky-300'
                      : 'border-border bg-background/70 text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          )}

          {/* Form or Confirmation State */}
          {submittedEmail ? (
            <div
              role="status"
              className="mx-auto mt-8 max-w-lg rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-6 text-center"
            >
              <div className="mx-auto flex size-11 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="size-6" aria-hidden="true" />
              </div>
              <h2 className="mt-3 text-lg font-semibold tracking-[-0.02em] text-foreground">
                You are on the waitlist (#4,821)
              </h2>
              <p className="mt-1.5 text-sm text-muted-foreground">
                We reserved a <span className="font-medium text-foreground">{role}</span> preview invite for{' '}
                <span className="font-medium text-foreground break-all">{submittedEmail}</span>.
              </p>
              <div className="mt-5 flex justify-center">
                <Button type="button" variant="outline" size="sm" rounded onClick={handleReset}>
                  Register another email
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mx-auto mt-6 max-w-lg">
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <div className="relative min-w-0 flex-1">
                  <Mail
                    className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <label htmlFor="waitlist-email-input" className="sr-only">
                    Work email address
                  </label>
                  <input
                    id="waitlist-email-input"
                    type="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="you@company.com"
                    aria-invalid={error ? 'true' : 'false'}
                    aria-describedby={error ? 'waitlist-email-error' : undefined}
                    className={`h-11 w-full rounded-full border bg-background pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 ${
                      error
                        ? 'border-danger focus:ring-rose-500/30'
                        : 'border-input focus:border-primary focus:ring-blue-500/25'
                    }`}
                  />
                </div>

                <Button type="submit" variant="primary" size="lg" rounded className="h-11 shrink-0 px-6">
                  Request access
                  <ArrowRight className="ml-1.5 size-4" aria-hidden="true" />
                </Button>
              </div>

              {error && (
                <p
                  id="waitlist-email-error"
                  role="alert"
                  className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-danger"
                >
                  <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
                  {error}
                </p>
              )}
            </form>
          )}

          {/* Avatar Stack Social Proof */}
          <div className="mt-9 flex flex-col items-center justify-center gap-3 border-t border-border/75 pt-7 sm:flex-row">
            <div className="flex -space-x-2.5">
              {AVATAR_INITIALS.map((initials) => (
                <Avatar key={initials} size="sm" shape="circle" className="ring-2 ring-card">
                  <AvatarFallback className="text-3xs font-semibold">{initials}</AvatarFallback>
                </Avatar>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              Joined by <span className="font-semibold text-foreground">4,820+</span> engineers, designers, and founders
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-2xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="size-3.5 text-success" aria-hidden="true" />
              Zero spam promise
            </span>
            <span>No card required</span>
            <span>Weekly rolling invites</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSectionEight;
