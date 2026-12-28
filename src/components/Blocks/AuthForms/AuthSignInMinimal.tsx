import { useId, useState, type FormEvent } from 'react';
import { Eye, EyeOff, Lock, ArrowRight } from 'lucide-react';
import { Alert, AlertBody, AlertHeader, Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from 'kalki-ui';

const AuthSignInMinimal = () => {
  const emailId = useId();
  const passwordId = useId();
  const rememberId = useId();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [signedInUser, setSignedInUser] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice('');

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Enter a valid work email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setError('');
    setSignedInUser(trimmedEmail);
  };

  const handleOAuth = (provider: 'GitHub' | 'Google') => {
    setError('');
    setSignedInUser(null);
    setNotice(`Redirecting to ${provider} single sign-on…`);
  };

  return (
    <Card className="w-full max-w-md shadow-sm">
      <CardHeader className="items-center text-center pb-4">
        <div
          className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl text-primary"
          style={{ backgroundColor: 'color-mix(in srgb, var(--primary) 12%, transparent)' }}
        >
          <Lock className="h-5 w-5" aria-hidden="true" />
        </div>
        <CardTitle className="text-xl tracking-tight">Sign in to your account</CardTitle>
        <CardDescription>Welcome back. Enter your credentials to continue.</CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-2.5">
          <Button type="button" variant="outline" size="sm" className="w-full justify-center gap-2" onClick={() => handleOAuth('GitHub')}>
            <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
            </svg>
            GitHub
          </Button>
          <Button type="button" variant="outline" size="sm" className="w-full justify-center gap-2" onClick={() => handleOAuth('Google')}>
            <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#4285F4" d="M21.8 12.23c0-.72-.06-1.42-.19-2.09H12v3.95h5.5a4.71 4.71 0 0 1-2.04 3.09v2.56h3.3c1.93-1.78 3.04-4.4 3.04-7.51Z" />
              <path fill="#34A853" d="M12 22c2.76 0 5.07-.91 6.76-2.46l-3.3-2.56c-.91.61-2.08.98-3.46.98-2.66 0-4.91-1.79-5.72-4.21H2.87v2.64A9.99 9.99 0 0 0 12 22Z" />
              <path fill="#FBBC05" d="M6.28 13.75A5.99 5.99 0 0 1 5.97 12c0-.61.11-1.2.31-1.75V7.61H2.87A9.99 9.99 0 0 0 2 12c0 1.61.39 3.13 1.07 4.39l3.21-2.64Z" />
              <path fill="#EA4335" d="M12 6.04c1.5 0 2.85.52 3.91 1.53l2.93-2.93C17.06 2.98 14.75 2 12 2a9.99 9.99 0 0 0-9.13 5.61l3.41 2.64c.81-2.42 3.06-4.21 5.72-4.21Z" />
            </svg>
            Google
          </Button>
        </div>

        <div className="relative flex items-center py-1">
          <div className="w-full border-t border-border" />
          <span className="shrink-0 bg-card px-2.5 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            or continue with email
          </span>
          <div className="w-full border-t border-border" />
        </div>

        {error && (
          <Alert variant="danger" role="alert">
            <AlertBody className="mt-0">{error}</AlertBody>
          </Alert>
        )}

        {notice && (
          <Alert variant="info" role="status">
            <AlertBody className="mt-0">{notice}</AlertBody>
          </Alert>
        )}

        {signedInUser && (
          <Alert variant="success" role="status">
            <AlertHeader>Signed in successfully</AlertHeader>
            <AlertBody>
              Authenticated as {signedInUser} ({remember ? 'session remembered' : 'single session'}).
            </AlertBody>
          </Alert>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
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
              placeholder="alex@company.com"
              className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label htmlFor={passwordId} className="block text-xs font-medium text-foreground">
                Password
              </label>
              <button
                type="button"
                onClick={() => {
                  setError('');
                  setSignedInUser(null);
                  setNotice('Password reset instructions would be sent to your email.');
                }}
                className="text-xs font-medium text-primary hover:underline"
              >
                Forgot password?
              </button>
            </div>
            <div className="relative">
              <input
                id={passwordId}
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="h-9 w-full rounded-lg border border-input bg-background pl-3 pr-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                aria-pressed={showPassword}
                className="absolute right-1.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                {showPassword ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 pt-0.5">
            <input
              id={rememberId}
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="h-4 w-4 rounded border-input accent-primary"
            />
            <label htmlFor={rememberId} className="text-xs text-muted-foreground select-none">
              Keep me signed in for 30 days
            </label>
          </div>

          <Button type="submit" variant="primary" className="w-full justify-center gap-1.5">
            Sign in
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </form>
      </CardContent>

      <CardFooter className="justify-center border-t border-border bg-muted/30 py-3.5">
        <span className="text-xs text-muted-foreground">
          New to the workspace?{' '}
          <button
            type="button"
            onClick={() => {
              setError('');
              setNotice('Switch to the Sign Up view to create a new account.');
            }}
            className="font-medium text-primary hover:underline"
          >
            Create an account
          </button>
        </span>
      </CardFooter>
    </Card>
  );
};

export default AuthSignInMinimal;
