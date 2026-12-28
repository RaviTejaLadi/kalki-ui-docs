import React, { useState } from 'react';
import { Avatar, AvatarFallback, Badge, Button, Card, CardContent, CardHeader } from 'kalki-ui';
import { ArrowRight, CheckCircle2, Eye, EyeOff, LockKeyhole, LogOut } from 'lucide-react';

const Unauthorized401: React.FC = () => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [keepSignedIn, setKeepSignedIn] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [unlocked, setUnlocked] = useState(false);
  const [switchMode, setSwitchMode] = useState(false);
  const [email, setEmail] = useState('maya.lin@kalki.dev');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Enter a valid workspace email address.');
      return;
    }
    if (password.trim().length < 4) {
      setError('Enter at least 4 characters to unlock your session.');
      return;
    }
    setError(null);
    setUnlocked(true);
  };

  if (unlocked) {
    return (
      <Card className="w-full max-w-sm border-border bg-card text-foreground shadow-lg">
        <CardContent className="flex flex-col items-center p-7 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-500/25 bg-emerald-500/10 text-success">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-lg font-bold tracking-tight text-foreground">Session restored</h2>
          <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
            Welcome back, <span className="font-medium text-foreground">{email}</span>. Your workspace draft is safe.
          </p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              setUnlocked(false);
              setPassword('');
            }}
            className="mt-5 w-full"
          >
            Lock session again
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-sm overflow-hidden border-border bg-card text-foreground shadow-lg">
      {/* Subtle Lock Banner */}
      <div className="flex items-center justify-between border-b border-border bg-muted/45 px-5 py-2.5">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          <LockKeyhole className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
          Session expired
        </span>
        <Badge variant="outline" size="sm" pill className="font-mono">
          401
        </Badge>
      </div>

      <CardHeader className="pb-3 pt-5 text-center">
        <div className="mx-auto mb-3 flex justify-center">
          <Avatar size="lg">
            <AvatarFallback>ML</AvatarFallback>
          </Avatar>
        </div>
        <h2 className="text-lg font-bold tracking-tight text-foreground">Confirm it&apos;s still you</h2>
        <p className="mt-1 text-xs text-muted-foreground">
          For your security, please re-authenticate after 30 minutes of inactivity.
        </p>
      </CardHeader>

      <CardContent className="pb-6">
        <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
          {switchMode ? (
            <div>
              <label htmlFor="reauth-email" className="mb-1 block text-xs font-medium text-foreground">
                Workspace email
              </label>
              <input
                id="reauth-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="username"
                className="h-9 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
          ) : (
            <div className="flex items-center justify-between rounded-lg border border-border bg-background px-3 py-2 text-xs">
              <span className="truncate font-mono text-foreground">{email}</span>
              <button
                type="button"
                onClick={() => setSwitchMode(true)}
                className="ml-2 inline-flex shrink-0 items-center gap-1 font-medium text-primary hover:underline"
              >
                <LogOut className="h-3 w-3" aria-hidden="true" />
                Switch
              </button>
            </div>
          )}

          <div>
            <label htmlFor="reauth-password" className="mb-1 block text-xs font-medium text-foreground">
              Password
            </label>
            <div className="relative">
              <input
                id="reauth-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="Enter your password"
                autoComplete="current-password"
                className="h-9 w-full rounded-lg border border-border bg-background pl-3 pr-9 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                {showPassword ? (
                  <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-2 text-xs text-muted-foreground">
            <input
              type="checkbox"
              checked={keepSignedIn}
              onChange={(e) => setKeepSignedIn(e.target.checked)}
              className="h-3.5 w-3.5 rounded border-border accent-primary"
            />
            Keep me signed in on this device
          </label>

          {error && (
            <p role="alert" className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-2.5 py-2 text-xs text-danger">
              {error}
            </p>
          )}

          <Button type="submit" variant="primary" size="md" block>
            Unlock session
            <ArrowRight className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default Unauthorized401;
