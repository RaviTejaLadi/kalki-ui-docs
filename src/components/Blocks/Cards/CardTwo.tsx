import { useState } from 'react';
import {
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from 'kalki-ui';
import { ArrowRight, Bookmark, Clock } from 'lucide-react';

const CardTwo = () => {
  const [bookmarked, setBookmarked] = useState(false);

  return (
    <Card className="w-full max-w-[26rem] overflow-hidden border-border/85 bg-card shadow-sm">
      {/* Custom SVG Artwork Banner */}
      <div className="relative h-44 w-full overflow-hidden border-b border-border/70 bg-gradient-to-br from-sky-500/20 via-indigo-500/15 to-violet-500/25">
        <svg
          viewBox="0 0 420 180"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="articleWaveA" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0.15" />
            </linearGradient>
            <linearGradient id="articleWaveB" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.15" />
            </linearGradient>
          </defs>
          <circle cx="330" cy="54" r="56" fill="#0ea5e9" fillOpacity="0.18" />
          <circle cx="330" cy="54" r="30" fill="#ffffff" fillOpacity="0.42" />
          <path
            d="M0 120 C90 80, 180 155, 290 105 C350 80, 390 95, 420 82 L420 180 L0 180 Z"
            fill="url(#articleWaveA)"
          />
          <path
            d="M0 142 C110 112, 220 172, 330 126 C370 110, 400 122, 420 118 L420 180 L0 180 Z"
            fill="url(#articleWaveB)"
          />
          <g stroke="currentColor" strokeOpacity="0.08" strokeWidth="1">
            <line x1="0" y1="45" x2="420" y2="45" />
            <line x1="0" y1="90" x2="420" y2="90" />
            <line x1="105" y1="0" x2="105" y2="180" />
            <line x1="210" y1="0" x2="210" y2="180" />
            <line x1="315" y1="0" x2="315" y2="180" />
          </g>
        </svg>

        <div className="absolute left-3.5 top-3.5">
          <Badge variant="dark" pill size="sm">
            Design Systems
          </Badge>
        </div>

        <button
          type="button"
          aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark article'}
          aria-pressed={bookmarked}
          onClick={() => setBookmarked((prev) => !prev)}
          className="absolute right-3.5 top-3.5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-card/85 text-foreground shadow-sm backdrop-blur-sm transition-transform hover:scale-105"
        >
          <Bookmark
            className={`h-4 w-4 ${bookmarked ? 'fill-primary text-primary' : ''}`}
            aria-hidden="true"
          />
        </button>
      </div>

      <CardHeader className="space-y-2 pb-2.5">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span>Oct 08, 2026</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3 w-3" aria-hidden="true" />
            5 min read
          </span>
        </div>
        <CardTitle className="text-lg font-semibold leading-snug tracking-[-0.02em] text-foreground">
          Crafting Calm Interfaces With Optical Spacing
        </CardTitle>
      </CardHeader>

      <CardContent className="pb-4">
        <p className="text-sm leading-relaxed text-muted-foreground">
          How balanced typographic rhythm, subtle hairline borders, and disciplined contrast turn dense dashboards into effortless reading experiences.
        </p>
      </CardContent>

      <CardFooter className="flex items-center justify-between gap-3 border-t border-border/75 pt-3.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <Avatar size="sm">
            <AvatarFallback>NR</AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-foreground">Nadia Rao</p>
            <p className="truncate text-[11px] text-muted-foreground">Staff Designer</p>
          </div>
        </div>

        <Button variant="ghost" size="sm">
          Read story
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Button>
      </CardFooter>
    </Card>
  );
};

export default CardTwo;
