import { useEffect, useRef, useState } from 'react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from 'kalki-ui';
import { ArrowUpRight, Check, CheckCircle2, Copy, Sparkles } from 'lucide-react';

const IMPROVEMENTS = [
  {
    title: 'Zero-flash dark mode tokens',
    detail: 'Hydrates matching system theme before initial paint.',
    tag: 'New',
    variant: 'primary' as const,
  },
  {
    title: '34% faster virtual table scrolling',
    detail: 'Reduced overscan allocations on large datasets.',
    tag: 'Fast',
    variant: 'success' as const,
  },
  {
    title: 'Keyboard roving focus across tabs',
    detail: 'Full Home, End, and Arrow key compliance.',
    tag: 'A11y',
    variant: 'info' as const,
  },
  {
    title: 'Refined mobile sheet safe-areas',
    detail: 'Smooth bottom padding on notched viewports.',
    tag: 'Fix',
    variant: 'warning' as const,
  },
];

const CardFour = () => {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText('https://kalki-ui.dev/changelog/v2-4-0');
    } catch {
      // Clipboard may be restricted in sandboxed preview frames.
    }
    setCopied(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <Card className="w-full max-w-[26rem] border-border/85 bg-card shadow-sm">
      <CardHeader className="pb-4">
        <div className="mb-2 flex items-center justify-between gap-2">
          <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          </div>
          <Badge variant="success" pill size="sm">
            v2.4.0
          </Badge>
        </div>
        <CardTitle className="text-lg font-semibold tracking-[-0.02em] text-foreground">
          Release Highlights
        </CardTitle>
        <CardDescription className="text-xs text-muted-foreground">
          Published October 14, 2026 · 4 verified improvements
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-2.5 pb-4">
        {IMPROVEMENTS.map((item) => (
          <div
            key={item.title}
            className="flex items-start gap-2.5 rounded-xl border border-border/70 bg-background/60 p-3"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <p className="text-xs font-semibold text-foreground">{item.title}</p>
                <Badge variant={item.variant} size="sm">
                  {item.tag}
                </Badge>
              </div>
              <p className="mt-0.5 text-xs text-muted-foreground">{item.detail}</p>
            </div>
          </div>
        ))}
      </CardContent>

      <CardFooter className="flex items-center justify-between gap-2 border-t border-border/75 pt-3.5">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            handleCopyLink().catch(() => undefined);
          }}
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
              Link copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              Copy link
            </>
          )}
        </Button>

        <Button variant="outline" size="sm">
          View changelog
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Button>
      </CardFooter>
    </Card>
  );
};

export default CardFour;
