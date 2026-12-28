import React, { useCallback, useEffect, useState } from 'react';
import { Badge, Button, Card, CardContent } from 'kalki-ui';
import { Pause, Play, RefreshCw, RotateCcw, WifiOff } from 'lucide-react';

const TOTAL_SECONDS = 15;
const RADIUS = 54;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const RequestTimeout408: React.FC = () => {
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS);
  const [paused, setPaused] = useState(false);
  const [attempt, setAttempt] = useState(1);
  const [statusMessage, setStatusMessage] = useState('Auto-retry armed — waiting for connection window.');

  const triggerRetry = useCallback(() => {
    setAttempt((prev) => (prev >= 3 ? 1 : prev + 1));
    setSecondsLeft(TOTAL_SECONDS);
    setStatusMessage(`Retry triggered at ${new Date().toLocaleTimeString([], { hour12: false })}. Timer reset.`);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setAttempt((a) => (a >= 3 ? 1 : a + 1));
          setStatusMessage('Auto-retry fired — restarting countdown window.');
          return TOTAL_SECONDS;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [paused]);

  const progress = secondsLeft / TOTAL_SECONDS;
  const strokeDashoffset = CIRCUMFERENCE * (1 - progress);

  return (
    <Card className="w-full max-w-md border-border bg-card text-foreground shadow-lg">
      <CardContent className="p-6 text-center">
        <div className="mb-4 flex items-center justify-between">
          <Badge variant="warning" size="sm" pill>
            <WifiOff className="mr-1 h-3 w-3" aria-hidden="true" />
            408 Timeout
          </Badge>
          <span className="font-mono text-xs tabular-nums text-muted-foreground">Attempt {attempt} of 3</span>
        </div>

        {/* SVG Countdown Progress Ring */}
        <div className="relative mx-auto my-5 flex h-36 w-36 items-center justify-center">
          <svg viewBox="0 0 132 132" className="h-full w-full -rotate-90" aria-hidden="true">
            <circle
              cx="66"
              cy="66"
              r={RADIUS}
              fill="none"
              strokeWidth="8"
              className="stroke-muted"
            />
            <circle
              cx="66"
              cy="66"
              r={RADIUS}
              fill="none"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={strokeDashoffset}
              className={`transition-all duration-700 ease-linear ${
                paused ? 'stroke-amber-500' : 'stroke-primary'
              }`}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-mono text-3xl font-bold tabular-nums tracking-tight text-foreground">
              {secondsLeft}s
            </span>
            <span className="mt-0.5 text-[11px] font-medium text-muted-foreground">
              {paused ? 'Paused' : 'Next retry'}
            </span>
          </div>
        </div>

        <h2 className="text-lg font-bold tracking-tight text-foreground">Request took too long</h2>
        <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
          The server closed the socket after waiting 30,000ms. We&apos;ll reconnect automatically when the ring
          completes.
        </p>

        {/* Controls */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              setPaused((prev) => {
                setStatusMessage(!prev ? 'Auto-retry paused.' : 'Auto-retry resumed.');
                return !prev;
              });
            }}
          >
            {paused ? (
              <Play className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Pause className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
            )}
            {paused ? 'Resume' : 'Pause'}
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => {
              setSecondsLeft(TOTAL_SECONDS);
              setStatusMessage('Countdown reset to 15 seconds.');
            }}
            aria-label="Reset countdown timer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>

          <Button type="button" variant="primary" size="sm" onClick={triggerRetry}>
            <RefreshCw className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
            Retry now
          </Button>
        </div>

        <p role="status" className="mt-4 border-t border-border/70 pt-3 font-mono text-[11px] text-muted-foreground">
          {statusMessage}
        </p>
      </CardContent>
    </Card>
  );
};

export default RequestTimeout408;
