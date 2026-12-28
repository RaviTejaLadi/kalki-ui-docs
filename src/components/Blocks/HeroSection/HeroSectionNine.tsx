import { useEffect, useState } from 'react';
import { Badge, Button, Heading, Paragraph } from 'kalki-ui';
import { ArrowRight, Layers, Pause, Play, Sparkles, Terminal, Volume2, VolumeX, Wand2 } from 'lucide-react';

interface Chapter {
  id: string;
  timeLabel: string;
  title: string;
  caption: string;
  durationSec: number;
  gradientClass: string;
  icon: typeof Sparkles;
  stats: Array<{ label: string; value: string }>;
}

const CHAPTERS: Chapter[] = [
  {
    id: 'overview',
    timeLabel: '00:00',
    title: 'Workspace Overview',
    caption: 'Navigate projects, live previews, and review threads from one unified command center.',
    durationSec: 75,
    gradientClass: 'from-blue-600/25 via-indigo-500/15 to-cyan-500/20',
    icon: Sparkles,
    stats: [
      { label: 'Setup Time', value: '1m 40s' },
      { label: 'Active Flows', value: '24' },
    ],
  },
  {
    id: 'tokens',
    timeLabel: '01:15',
    title: 'Design Tokens',
    caption: 'Adjust semantic color, spacing, and optical radius variables with instant contrast checks.',
    durationSec: 85,
    gradientClass: 'from-emerald-500/25 via-teal-500/15 to-sky-500/20',
    icon: Wand2,
    stats: [
      { label: 'Contrast Ratio', value: '7.4:1' },
      { label: 'Themes Synced', value: 'Light + Dark' },
    ],
  },
  {
    id: 'inspector',
    timeLabel: '02:40',
    title: 'Live Inspector',
    caption: 'Test desktop, tablet, and 375px mobile frames side by side with interactive keyboard states.',
    durationSec: 85,
    gradientClass: 'from-violet-600/25 via-purple-500/15 to-pink-500/20',
    icon: Layers,
    stats: [
      { label: 'Viewports', value: '3 Live' },
      { label: 'A11y Checks', value: 'Passing' },
    ],
  },
  {
    id: 'exports',
    timeLabel: '04:05',
    title: 'Code Exports',
    caption: 'Copy clean, standalone React TSX source code with zero hidden wrappers or runtime lock-in.',
    durationSec: 65,
    gradientClass: 'from-amber-500/25 via-orange-500/15 to-rose-500/20',
    icon: Terminal,
    stats: [
      { label: 'Format', value: 'Strict TSX' },
      { label: 'Dependencies', value: 'Minimal' },
    ],
  },
];

const formatSeconds = (total: number) => {
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

const HeroSectionNine = () => {
  const [chapterIndex, setChapterIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  const chapter = CHAPTERS[chapterIndex];
  const ChapterIcon = chapter.icon;

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setElapsed((prev) => {
        if (prev + 1 >= chapter.durationSec) {
          setChapterIndex((curr) => (curr + 1) % CHAPTERS.length);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPlaying, chapter.durationSec]);

  const progressPct = Math.min(100, Math.round((elapsed / chapter.durationSec) * 100));

  const selectChapter = (idx: number) => {
    setChapterIndex(idx);
    setElapsed(0);
  };

  return (
    <section className="relative overflow-hidden bg-background text-foreground">
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Badge variant="outline" pill size="sm" className="mb-5">
            Interactive Product Tour · 5:10
          </Badge>

          <Heading
            as="h1"
            className="text-[2.2rem] font-bold leading-[1.06] tracking-[-0.04em] text-foreground sm:text-[3rem] lg:text-[3.45rem]"
          >
            See how every screen comes together in five minutes
          </Heading>

          <Paragraph className="mx-auto mt-4 max-w-2xl text-md leading-relaxed text-muted-foreground sm:text-lg">
            Walk through token authoring, responsive inspection, and one-click code handoff without waiting for a sales
            call.
          </Paragraph>

          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              type="button"
              variant="primary"
              size="lg"
              rounded
              className="max-sm:w-full px-6"
              onClick={() => setIsPlaying((prev) => !prev)}
            >
              {isPlaying ? (
                <>
                  <Pause className="mr-2 size-4" aria-hidden="true" />
                  Pause demo reel
                </>
              ) : (
                <>
                  <Play className="mr-2 size-4 fill-current" aria-hidden="true" />
                  Play demo reel
                </>
              )}
            </Button>
            <Button type="button" variant="outline" size="lg" rounded className="max-sm:w-full px-6">
              Book live walkthrough
              <ArrowRight className="ml-2 size-4" aria-hidden="true" />
            </Button>
          </div>
        </div>

        {/* Interactive Demo Reel Poster Frame */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-border/90 bg-zinc-950 text-zinc-50 shadow-2xl">
          <div className={`relative flex min-h-[280px] flex-col justify-between bg-gradient-to-br p-5 sm:min-h-[360px] sm:p-8 ${chapter.gradientClass}`}>
            {/* Subtle Mock UI Grid Lines */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-15"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.2) 1px, transparent 1px)',
                backgroundSize: '36px 36px',
              }}
            />

            {/* Top Scene Header */}
            <div className="relative flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-3 py-1 text-xs font-medium backdrop-blur-md">
                <span className={`size-2 rounded-full ${isPlaying ? 'bg-emerald-400 animate-pulse' : 'bg-zinc-400'}`} aria-hidden="true" />
                <span>
                  Chapter {chapterIndex + 1} of {CHAPTERS.length}: {chapter.title}
                </span>
              </div>

              <span className="rounded-full border border-white/15 bg-black/40 px-2.5 py-1 font-mono text-2xs tabular-nums text-zinc-200 backdrop-blur-md">
                {formatSeconds(elapsed)} / {formatSeconds(chapter.durationSec)}
              </span>
            </div>

            {/* Center Poster Content / Play Button */}
            <div className="relative my-8 flex flex-col items-center justify-center text-center">
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? 'Pause demo reel' : 'Play demo reel'}
                className="group flex size-16 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white shadow-xl backdrop-blur-md transition-transform hover:scale-105 hover:bg-white/25 sm:size-20"
              >
                {isPlaying ? (
                  <Pause className="size-7 sm:size-8" aria-hidden="true" />
                ) : (
                  <Play className="ml-1 size-7 fill-current sm:size-8" aria-hidden="true" />
                )}
              </button>

              <div className="mt-5 max-w-xl rounded-2xl border border-white/10 bg-black/35 px-4 py-3 backdrop-blur-md">
                <div className="flex items-center justify-center gap-2 text-sm font-semibold text-white">
                  <ChapterIcon className="size-4 text-sky-300" aria-hidden="true" />
                  <span>{chapter.title}</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-zinc-300 sm:text-sm">{chapter.caption}</p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                {chapter.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-white/10 bg-black/40 px-3 py-1.5 text-center backdrop-blur-md"
                  >
                    <p className="text-3xs uppercase tracking-wider text-zinc-400">{stat.label}</p>
                    <p className="text-xs font-semibold tabular-nums text-white">{stat.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Controls & Scrubber */}
            <div className="relative space-y-2.5">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/15" aria-hidden="true">
                <div
                  className="h-full rounded-full bg-sky-400 transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>

              <div className="flex items-center justify-between gap-2 text-xs text-zinc-300">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 rounded-md bg-white/10 px-2.5 py-1 text-2xs font-medium text-white hover:bg-white/20"
                  >
                    {isPlaying ? <Pause className="size-3.5" aria-hidden="true" /> : <Play className="size-3.5" aria-hidden="true" />}
                    {isPlaying ? 'Pause' : 'Play'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMuted((prev) => !prev)}
                    aria-label={muted ? 'Unmute demo audio' : 'Mute demo audio'}
                    className="inline-flex items-center justify-center rounded-md bg-white/10 p-1.5 text-white hover:bg-white/20"
                  >
                    {muted ? <VolumeX className="size-3.5" aria-hidden="true" /> : <Volume2 className="size-3.5" aria-hidden="true" />}
                  </button>
                </div>

                <span className="font-mono text-3xs text-zinc-400">
                  {muted ? 'Audio muted' : 'Captions on · 1080p'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Chapter Chips */}
        <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4" role="tablist" aria-label="Demo chapters">
          {CHAPTERS.map((item, idx) => {
            const isActive = idx === chapterIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => selectChapter(idx)}
                className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                  isActive
                    ? 'border-blue-500/50 bg-blue-500/10 text-foreground dark:border-sky-400/50 dark:bg-sky-500/15'
                    : 'border-border/80 bg-card text-muted-foreground hover:bg-muted/70 hover:text-foreground'
                }`}
              >
                <span className="shrink-0 rounded-md bg-muted px-1.5 py-0.5 font-mono text-3xs font-semibold tabular-nums text-foreground">
                  {item.timeLabel}
                </span>
                <span className="min-w-0 truncate text-xs font-medium">{item.title}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HeroSectionNine;
