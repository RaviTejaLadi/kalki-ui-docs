import { useState, type FormEvent } from 'react';
import { Badge, Button } from 'kalki-ui';
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Layers,
  Mail,
  MessageSquare,
  Send,
  Twitter,
  Youtube,
} from 'lucide-react';

const QUICK_LINKS = ['Product', 'Templates', 'Pricing', 'Changelog', 'Docs', 'Support'];

const SOCIAL_BADGES = [
  { name: 'GitHub', handle: '14.2k stars', icon: Github },
  { name: 'X / Twitter', handle: '@kalkiui', icon: Twitter },
  { name: 'Discord', handle: '6.8k members', icon: MessageSquare },
  { name: 'YouTube', handle: 'Tutorials', icon: Youtube },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const NewsletterFooter = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [subscribed, setSubscribed] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !EMAIL_PATTERN.test(cleaned)) {
      setError('Enter a valid email address to subscribe.');
      return;
    }
    setError(null);
    setSubscribed(cleaned);
  };

  return (
    <footer className="border-t border-border bg-card text-foreground">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        {/* Top Newsletter Split Band */}
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Layers className="size-4" aria-hidden="true" />
              </span>
              <span className="text-sm font-bold tracking-[-0.02em] text-foreground">Kalki Dispatch</span>
              <Badge variant="info" size="sm" pill>
                Bi-weekly
              </Badge>
            </div>
            <h2 className="mt-4 text-xl font-bold tracking-[-0.025em] text-foreground sm:text-2xl">
              Practical UI notes, straight to your inbox
            </h2>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-muted-foreground sm:text-sm">
              Release highlights, accessibility deep dives, and new component blocks—curated twice a month with zero
              fluff.
            </p>
          </div>

          <div className="lg:col-span-6">
            {subscribed ? (
              <div
                role="status"
                className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-4 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-foreground sm:text-sm">Subscription confirmed</p>
                    <p className="text-2xs text-muted-foreground">
                      Sending next digest to <span className="font-medium text-foreground break-all">{subscribed}</span>
                    </p>
                  </div>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setEmail('');
                    setSubscribed(null);
                  }}
                >
                  Change
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-2">
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <div className="relative min-w-0 flex-1">
                    <Mail
                      className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <label htmlFor="footer-newsletter-email" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="footer-newsletter-email"
                      type="email"
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value);
                        if (error) setError(null);
                      }}
                      placeholder="name@company.com"
                      aria-invalid={error ? 'true' : 'false'}
                      aria-describedby={error ? 'footer-newsletter-error' : undefined}
                      className={`h-10 w-full rounded-lg border bg-background pl-10 pr-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 ${
                        error
                          ? 'border-danger focus:ring-rose-500/30'
                          : 'border-input focus:border-primary focus:ring-blue-500/25'
                      }`}
                    />
                  </div>
                  <Button type="submit" variant="primary" size="md" className="h-10 shrink-0 px-5">
                    Subscribe
                    <Send className="ml-1.5 size-3.5" aria-hidden="true" />
                  </Button>
                </div>
                {error ? (
                  <p id="footer-newsletter-error" role="alert" className="inline-flex items-center gap-1.5 text-xs text-danger">
                    <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
                    {error}
                  </p>
                ) : (
                  <p className="text-2xs text-muted-foreground">Join 18,400+ frontend builders. Unsubscribe anytime.</p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Quick Navigation Row */}
        <nav
          aria-label="Footer quick navigation"
          className="mt-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-y border-border/80 py-5"
        >
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {QUICK_LINKS.map((item) => (
              <button
                key={item}
                type="button"
                className="text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {item}
              </button>
            ))}
          </div>
          <span className="text-2xs text-muted-foreground">Built with React &amp; Tailwind CSS</span>
        </nav>

        {/* Bottom Social Badges & Copyright */}
        <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {SOCIAL_BADGES.map((social) => {
              const Icon = social.icon;
              return (
                <button
                  key={social.name}
                  type="button"
                  className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-background px-3 py-1.5 text-2xs transition-colors hover:bg-muted"
                >
                  <Icon className="size-3.5 text-foreground" aria-hidden="true" />
                  <span className="font-semibold text-foreground">{social.name}</span>
                  <span className="text-muted-foreground">{social.handle}</span>
                </button>
              );
            })}
          </div>

          <p className="text-xs text-muted-foreground">© 2026 Kalki UI. Open-source MIT license.</p>
        </div>
      </div>
    </footer>
  );
};

export default NewsletterFooter;
