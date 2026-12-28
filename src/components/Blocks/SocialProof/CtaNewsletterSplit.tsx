import { FormEvent, useId, useState } from 'react';
import { ArrowRight, Calendar, CheckCircle2, Mail, ShieldCheck, Sparkles } from 'lucide-react';
import { Badge, Button, Card } from 'kalki-ui';

export default function CtaNewsletterSplit() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const inputId = useId();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid work or personal email address.');
      return;
    }
    setError('');
    setSubscribed(true);
  };

  return (
    <div className="mx-auto w-full max-w-5xl">
      <Card className="overflow-hidden border-border shadow-sm">
        <div className="grid items-center gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
          {/* Left copy */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="primary" size="sm" pill>
                <Calendar className="mr-1 h-3 w-3" aria-hidden="true" />
                Every Thursday
              </Badge>
              <Badge variant="outline" size="sm" pill>
                5-min read
              </Badge>
              <Badge variant="outline" size="sm" pill>
                Zero spam
              </Badge>
            </div>

            <h2 className="mt-4 text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl">
              The weekly UI engineering digest
            </h2>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Join 18,000+ frontend engineers and designers receiving practical accessibility deep dives, token
              patterns, and curated component releases straight to their inbox.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                Real production case studies
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-success" aria-hidden="true" />
                One-click unsubscribe anytime
              </span>
            </div>
          </div>

          {/* Right form */}
          <div className="rounded-2xl border border-border/80 bg-muted/35 p-5 sm:p-6 lg:col-span-5">
            {subscribed ? (
              <div className="py-3 text-center" role="status">
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-3 text-sm font-semibold text-foreground">You&apos;re on the list!</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Issue #142 is heading to <strong className="text-foreground">{email}</strong> this Thursday morning.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubscribed(false);
                    setEmail('');
                  }}
                  className="mt-4 text-xs font-medium text-primary underline underline-offset-4"
                >
                  Use a different email
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-3">
                <div>
                  <label htmlFor={inputId} className="block text-xs font-semibold text-foreground">
                    Email address
                  </label>
                  <div className="relative mt-1.5">
                    <Mail
                      className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <input
                      id={inputId}
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="you@company.com"
                      autoComplete="email"
                      aria-invalid={error ? 'true' : 'false'}
                      className="h-10 w-full rounded-lg border border-input bg-card pl-9 pr-3 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/20"
                    />
                  </div>
                  {error && <p className="mt-1.5 text-[11px] text-danger">{error}</p>}
                </div>

                <Button type="submit" variant="primary" size="md" block>
                  Subscribe free
                  <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                </Button>

                <p className="text-center text-[11px] text-muted-foreground">
                  We respect your inbox. Only curated updates, never ads.
                </p>
              </form>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}
