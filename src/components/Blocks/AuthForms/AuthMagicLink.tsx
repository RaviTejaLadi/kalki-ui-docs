import { useEffect, useId, useState, type FormEvent } from 'react';
import { ArrowLeft, Check, Copy, Mail, MailCheck, RefreshCw, Sparkles } from 'lucide-react';
import { Alert, AlertBody, Badge, Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from 'kalki-ui';

const AuthMagicLink = () => {
  const emailId = useId();

  const [email, setEmail] = useState('');
  const [sentEmail, setSentEmail] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setTimeout(() => setCooldown((prev) => prev - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [cooldown]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleaned = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setError('Enter a valid email address to receive your sign-in link.');
      return;
    }

    setError('');
    setSentEmail(cleaned);
    setCooldown(30);
    setStatusMessage('');
  };

  const handleResend = () => {
    if (cooldown > 0 || !sentEmail) return;
    setCooldown(30);
    setStatusMessage(`Fresh sign-in link dispatched to ${sentEmail}.`);
  };

  const handleCopyEmail = async () => {
    if (!sentEmail) return;
    try {
      await navigator.clipboard.writeText(sentEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setStatusMessage('Copy unavailable in this browser context.');
    }
  };

  if (sentEmail) {
    return (
      <Card className="w-full max-w-md shadow-sm">
        <CardHeader className="items-center text-center pb-3">
          <div
            className="mb-2 flex h-12 w-12 items-center justify-center rounded-2xl text-success"
            style={{ backgroundColor: 'color-mix(in srgb, var(--success) 12%, transparent)' }}
          >
            <MailCheck className="h-6 w-6" aria-hidden="true" />
          </div>
          <Badge variant="success" pill size="sm">
            Inbox sent
          </Badge>
          <CardTitle className="mt-2 text-xl tracking-tight">Check your email</CardTitle>
          <CardDescription>
            We sent a single-use sign-in link that expires in 15 minutes.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="flex items-center justify-between gap-2 rounded-xl border border-border bg-muted/40 px-3.5 py-2.5">
            <div className="flex min-w-0 items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              <span className="truncate text-sm font-medium text-foreground">{sentEmail}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                handleCopyEmail().catch(() => undefined);
              }}
              aria-label="Copy email address"
              className="inline-flex h-7 items-center gap-1 rounded-md border border-border bg-card px-2 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>

          {statusMessage && (
            <Alert variant="info" role="status">
              <AlertBody className="mt-0">{statusMessage}</AlertBody>
            </Alert>
          )}

          <ol className="space-y-2 rounded-xl border border-border bg-background p-3.5 text-xs text-muted-foreground">
            <li className="flex items-center gap-2">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-muted font-semibold text-foreground">
                1
              </span>
              Open the message titled “Sign in to Northstar”.
            </li>
            <li className="flex items-center gap-2">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-muted font-semibold text-foreground">
                2
              </span>
              Select the verification button on this device.
            </li>
          </ol>

          <Button
            type="button"
            variant="outline"
            disabled={cooldown > 0}
            onClick={handleResend}
            className="w-full justify-center gap-1.5"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            {cooldown > 0 ? `Resend available in ${cooldown}s` : 'Resend magic link'}
          </Button>
        </CardContent>

        <CardFooter className="justify-center border-t border-border bg-muted/30 py-3">
          <button
            type="button"
            onClick={() => {
              setSentEmail(null);
              setStatusMessage('');
            }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Use a different email address
          </button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md shadow-sm">
      <CardHeader className="items-center text-center pb-4">
        <div
          className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl text-primary"
          style={{ backgroundColor: 'color-mix(in srgb, var(--primary) 12%, transparent)' }}
        >
          <Sparkles className="h-5 w-5" aria-hidden="true" />
        </div>
        <CardTitle className="text-xl tracking-tight">Passwordless sign-in</CardTitle>
        <CardDescription>
          No password required. We will email you a one-click link to sign in securely.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {error && (
            <Alert variant="danger" role="alert">
              <AlertBody className="mt-0">{error}</AlertBody>
            </Alert>
          )}

          <div className="space-y-1.5">
            <label htmlFor={emailId} className="block text-xs font-medium text-foreground">
              Email address
            </label>
            <div className="relative">
              <Mail
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                id={emailId}
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                placeholder="you@company.com"
                className="h-10 w-full rounded-lg border border-input bg-background pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"
              />
            </div>
          </div>

          <Button type="submit" variant="primary" className="w-full justify-center">
            Send magic link
          </Button>
        </form>
      </CardContent>

      <CardFooter className="justify-center border-t border-border bg-muted/30 py-3">
        <span className="text-[11px] text-muted-foreground">
          Links are encrypted, single-use, and valid for 15 minutes.
        </span>
      </CardFooter>
    </Card>
  );
};

export default AuthMagicLink;
