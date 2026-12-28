import { useEffect, useState } from 'react';
import { Badge, Card, CardContent } from 'kalki-ui';
import { Heart, Pause, Play, SkipBack, SkipForward } from 'lucide-react';

const DURATION = 248;
const SPEEDS = [1, 1.25, 1.5, 2];

function formatTime(totalSeconds: number) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = Math.floor(totalSeconds % 60);
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

const CardTen = () => {
  const [playing, setPlaying] = useState(false);
  const [liked, setLiked] = useState(false);
  const [position, setPosition] = useState(92);
  const [speedIndex, setSpeedIndex] = useState(0);

  const speed = SPEEDS[speedIndex];

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setPosition((prev) => {
        if (prev >= DURATION) {
          setPlaying(false);
          return 0;
        }
        return Math.min(DURATION, prev + 1);
      });
    }, 1000 / speed);
    return () => window.clearInterval(timer);
  }, [playing, speed]);

  const progressPct = (position / DURATION) * 100;

  return (
    <Card className="w-full max-w-[26rem] overflow-hidden border-border/85 bg-card shadow-sm">
      <CardContent className="space-y-5 p-5">
        {/* Top Track Row */}
        <div className="flex items-center gap-4">
          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-black/10 shadow-sm dark:border-white/15">
            <svg viewBox="0 0 80 80" className="h-full w-full" aria-hidden="true">
              <defs>
                <linearGradient id="albumGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#0ea5e9" />
                  <stop offset="50%" stopColor="#6366f1" />
                  <stop offset="100%" stopColor="#ec4899" />
                </linearGradient>
              </defs>
              <rect width="80" height="80" fill="url(#albumGrad)" />
              <circle cx="40" cy="40" r="22" fill="rgba(255,255,255,0.22)" />
              <circle cx="40" cy="40" r="8" fill="rgba(255,255,255,0.88)" />
            </svg>
          </div>

          <div className="min-w-0 flex-1">
            <div className="mb-1 flex items-center gap-1.5">
              <Badge variant="outline" size="sm">
                EP 42
              </Badge>
              <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                Lossless
              </span>
            </div>
            <h3 className="truncate text-md font-semibold tracking-[-0.015em] text-foreground">
              Motion Systems at 60fps
            </h3>
            <p className="truncate text-xs text-muted-foreground">
              Crafted UI Podcast · Host: Maya Lin
            </p>
          </div>

          <button
            type="button"
            aria-label={liked ? 'Remove from favorites' : 'Save episode to favorites'}
            aria-pressed={liked}
            onClick={() => setLiked((prev) => !prev)}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <Heart
              className={`h-4 w-4 ${liked ? 'fill-rose-500 text-rose-500' : ''}`}
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Scrub bar */}
        <div className="space-y-2">
          <div className="relative flex items-center">
            <div className="pointer-events-none h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary transition-[width] duration-150"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <input
              type="range"
              min={0}
              max={DURATION}
              value={position}
              onChange={(e) => setPosition(Number(e.target.value))}
              aria-label="Seek audio position"
              className="absolute inset-0 h-4 w-full cursor-pointer opacity-0"
            />
          </div>
          <div className="flex items-center justify-between font-mono text-[11px] tabular-nums text-muted-foreground">
            <span>{formatTime(position)}</span>
            <span>-{formatTime(Math.max(0, DURATION - position))}</span>
          </div>
        </div>

        {/* Transport controls */}
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setSpeedIndex((i) => (i + 1) % SPEEDS.length)}
            aria-label={`Playback speed ${speed}x`}
            className="min-w-[46px] rounded-full border border-border/80 bg-muted/50 px-2.5 py-1 font-mono text-[11px] font-semibold tabular-nums text-foreground transition-colors hover:bg-muted"
          >
            {speed}×
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Rewind 15 seconds"
              onClick={() => setPosition((p) => Math.max(0, p - 15))}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted"
            >
              <SkipBack className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              aria-label={playing ? 'Pause episode' : 'Play episode'}
              aria-pressed={playing}
              onClick={() => setPlaying((prev) => !prev)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm transition-transform hover:scale-105 active:scale-95"
            >
              {playing ? (
                <Pause className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Play className="ml-0.5 h-5 w-5" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              aria-label="Skip forward 15 seconds"
              onClick={() => setPosition((p) => Math.min(DURATION, p + 15))}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted"
            >
              <SkipForward className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <span className="min-w-[46px] text-right text-[11px] text-muted-foreground">
            {playing ? 'Playing' : 'Paused'}
          </span>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-border/70 bg-muted/35 px-3 py-2 text-[11px] text-muted-foreground">
          <span className="truncate">
            <strong className="font-medium text-foreground">Up next:</strong> Semantic Tokens at Scale
          </span>
          <span className="shrink-0 font-mono tabular-nums">18:40</span>
        </div>
      </CardContent>
    </Card>
  );
};

export default CardTen;
