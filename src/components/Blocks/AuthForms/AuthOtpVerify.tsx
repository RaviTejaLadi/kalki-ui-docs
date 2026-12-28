import { useEffect, useId, useRef, useState, type ClipboardEvent, type KeyboardEvent } from 'react';
import { CheckCircle2, RefreshCw, ShieldCheck } from 'lucide-react';
import { Alert, AlertBody, AlertHeader, Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from 'kalki-ui';

const DEMO_CODE = '482916';
const DIGIT_COUNT = 6;

const AuthOtpVerify = () => {
  const baseId = useId();
  const labelId = `${baseId}-otp-label`;
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  const [digits, setDigits] = useState<string[]>(Array(DIGIT_COUNT).fill(''));
  const [error, setError] = useState('');
  const [verified, setVerified] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [resentNote, setResentNote] = useState('');

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = window.setTimeout(() => setSecondsLeft((prev) => prev - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [secondsLeft]);

  const validateCode = (value: string) => {
    if (value.length < DIGIT_COUNT) {
      setError('Enter all 6 digits from your authenticator app.');
      setVerified(false);
      return;
    }
    if (value !== DEMO_CODE) {
      setError(`Code "${value}" is invalid. Try the demo code ${DEMO_CODE}.`);
      setVerified(false);
      return;
    }
    setError('');
    setResentNote('');
    setVerified(true);
  };

  const handleChange = (index: number, raw: string) => {
    const clean = raw.replace(/\D/g, '');
    if (!clean) {
      const next = [...digits];
      next[index] = '';
      setDigits(next);
      return;
    }

    const next = [...digits];
    if (clean.length === 1) {
      next[index] = clean;
      setDigits(next);
      setError('');
      setVerified(false);
      if (index < DIGIT_COUNT - 1) {
        inputRefs.current[index + 1]?.focus();
      }
      return;
    }

    const chars = clean.slice(0, DIGIT_COUNT - index).split('');
    chars.forEach((char, offset) => {
      next[index + offset] = char;
    });
    setDigits(next);
    setError('');
    const targetIndex = Math.min(index + chars.length, DIGIT_COUNT - 1);
    inputRefs.current[targetIndex]?.focus();
  };

  const handleKeyDown = (index: number, event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (event.key === 'ArrowLeft' && index > 0) {
      event.preventDefault();
      inputRefs.current[index - 1]?.focus();
    } else if (event.key === 'ArrowRight' && index < DIGIT_COUNT - 1) {
      event.preventDefault();
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (event: ClipboardEvent<HTMLInputElement>) => {
    const pasted = event.clipboardData.getData('text').replace(/\D/g, '').slice(0, DIGIT_COUNT);
    if (!pasted) return;
    event.preventDefault();

    const next = Array(DIGIT_COUNT).fill('');
    pasted.split('').forEach((char, idx) => {
      next[idx] = char;
    });
    setDigits(next);
    setError('');
    setVerified(false);
    inputRefs.current[Math.min(pasted.length, DIGIT_COUNT) - 1]?.focus();
  };

  const handleResend = () => {
    if (secondsLeft > 0) return;
    setDigits(Array(DIGIT_COUNT).fill(''));
    setError('');
    setVerified(false);
    setSecondsLeft(30);
    setResentNote(`New verification code sent. Demo code remains ${DEMO_CODE}.`);
    inputRefs.current[0]?.focus();
  };

  const code = digits.join('');

  return (
    <Card className="w-full max-w-md shadow-sm">
      <CardHeader className="items-center text-center pb-3">
        <div
          className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl text-primary"
          style={{ backgroundColor: 'color-mix(in srgb, var(--primary) 12%, transparent)' }}
        >
          <ShieldCheck className="h-5 w-5" aria-hidden="true" />
        </div>
        <CardTitle className="text-xl tracking-tight">Two-step verification</CardTitle>
        <CardDescription>
          Enter the 6-digit code sent to <span className="font-medium text-foreground">m•••@company.com</span>.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label id={labelId} htmlFor={`${baseId}-0`} className="text-xs font-medium text-foreground">
              Verification code
            </label>
            <button
              type="button"
              onClick={() => {
                setDigits(DEMO_CODE.split(''));
                setError('');
                setVerified(false);
              }}
              className="text-[11px] font-medium text-primary hover:underline"
            >
              Fill demo ({DEMO_CODE})
            </button>
          </div>

          <div
            role="group"
            aria-labelledby={labelId}
            className="grid grid-cols-6 gap-2"
          >
            {digits.map((digit, index) => (
              <input
                key={index}
                id={`${baseId}-${index}`}
                ref={(el) => {
                  inputRefs.current[index] = el;
                }}
                type="text"
                inputMode="numeric"
                autoComplete={index === 0 ? 'one-time-code' : 'off'}
                maxLength={1}
                value={digit}
                aria-label={`Digit ${index + 1} of ${DIGIT_COUNT}`}
                aria-invalid={Boolean(error)}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={handlePaste}
                className="h-12 w-full rounded-xl border border-input bg-background text-center font-mono text-lg font-semibold tabular-nums text-foreground transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"
                style={error ? { borderColor: 'var(--danger)' } : verified ? { borderColor: 'var(--success)' } : undefined}
              />
            ))}
          </div>
          <p className="text-[11px] text-muted-foreground">
            Paste all 6 digits directly into any box or type to auto-advance.
          </p>
        </div>

        {error && (
          <Alert variant="danger" role="alert">
            <AlertBody className="mt-0">{error}</AlertBody>
          </Alert>
        )}

        {resentNote && !verified && (
          <Alert variant="info" role="status">
            <AlertBody className="mt-0">{resentNote}</AlertBody>
          </Alert>
        )}

        {verified && (
          <Alert variant="success" role="status">
            <AlertHeader>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                Identity verified
              </span>
            </AlertHeader>
            <AlertBody>Your session is confirmed and ready to continue.</AlertBody>
          </Alert>
        )}

        <Button
          type="button"
          variant="primary"
          className="w-full justify-center"
          onClick={() => validateCode(code)}
        >
          Verify code
        </Button>
      </CardContent>

      <CardFooter className="justify-between border-t border-border bg-muted/30 py-3">
        <span className="text-xs text-muted-foreground">Didn&apos;t receive a code?</span>
        <button
          type="button"
          disabled={secondsLeft > 0}
          onClick={handleResend}
          className="inline-flex items-center gap-1 text-xs font-medium text-primary disabled:cursor-not-allowed disabled:text-muted-foreground"
        >
          <RefreshCw className="h-3 w-3" aria-hidden="true" />
          {secondsLeft > 0 ? `Resend in ${secondsLeft}s` : 'Resend code'}
        </button>
      </CardFooter>
    </Card>
  );
};

export default AuthOtpVerify;
