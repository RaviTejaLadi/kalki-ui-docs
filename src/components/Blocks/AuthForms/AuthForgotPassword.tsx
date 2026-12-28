import { useId, useState, type FormEvent } from 'react';
import { ArrowLeft, CheckCircle2, KeyRound, Mail } from 'lucide-react';
import { Alert, AlertBody, AlertHeader, Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from 'kalki-ui';

const AuthForgotPassword = () => {
  const emailId = useId();
  const hintId = useId();

  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);
  const [returnNote, setReturnNote] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleaned = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setError('Enter the valid email address linked to your account.');
      return;
    }

    setError('');
    setReturnNote('');
    setSubmittedEmail(cleaned);
  };

  const handleReturn = () => {
    setSubmittedEmail(null);
    setError('');
    setEmail('');
    setReturnNote('Returned to sign-in prompt.');
  };

  return (
    <Card className="w-full max-w-md shadow-sm">
      <CardHeader className="items-center text-center pb-4">
        <div
          className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl text-warning"
          style={{ backgroundColor: 'color-mix(in srgb, var(--warning) 14%, transparent)' }}
        >
          <KeyRound className="h-5 w-5" aria-hidden="true" />
        </div>
        <CardTitle className="text-xl tracking-tight">Reset your password</CardTitle>
        <CardDescription>
          Enter your account email and we will send secure recovery instructions.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {submittedEmail ? (
          <>
            <Alert variant="success" role="status">
              <AlertHeader>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  Recovery email sent
                </span>
              </AlertHeader>
              <AlertBody>
                If an account matches <span className="font-medium">{submittedEmail}</span>, a password reset link will
                arrive within two minutes.
              </AlertBody>
            </Alert>
            <div className="rounded-xl border border-border bg-muted/40 p-3.5 text-xs leading-relaxed text-muted-foreground">
              Check your spam or promotions folder if you do not see the email. For security reasons, reset links expire
              after 30 minutes and can only be used once.
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Button
                type="button"
                variant="outline"
                className="flex-1 justify-center"
                onClick={() => setSubmittedEmail(null)}
              >
                Edit email
              </Button>
              <Button
                type="button"
                variant="primary"
                className="flex-1 justify-center"
                onClick={handleReturn}
              >
                Done
              </Button>
            </div>
          </>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {error && (
              <Alert variant="danger" role="alert">
                <AlertBody className="mt-0">{error}</AlertBody>
              </Alert>
            )}

            {returnNote && (
              <Alert variant="info" role="status">
                <AlertBody className="mt-0">{returnNote}</AlertBody>
              </Alert>
            )}

            <div className="space-y-1.5">
              <label htmlFor={emailId} className="block text-xs font-medium text-foreground">
                Recovery email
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
                  aria-describedby={hintId}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="name@company.com"
                  className="h-10 w-full rounded-lg border border-input bg-background pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"
                />
              </div>
              <p id={hintId} className="text-[11px] leading-relaxed text-muted-foreground">
                Use the same address you signed up with. SSO accounts should reset credentials through their identity
                provider.
              </p>
            </div>

            <Button type="submit" variant="primary" className="w-full justify-center">
              Send reset link
            </Button>
          </form>
        )}
      </CardContent>

      <CardFooter className="justify-center border-t border-border bg-muted/30 py-3">
        <button
          type="button"
          onClick={handleReturn}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to sign in
        </button>
      </CardFooter>
    </Card>
  );
};

export default AuthForgotPassword;
