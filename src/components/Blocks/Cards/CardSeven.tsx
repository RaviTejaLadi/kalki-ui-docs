import { useState } from 'react';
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
import { Check, RotateCcw } from 'lucide-react';

interface PollOption {
  id: string;
  label: string;
  baseVotes: number;
}

const OPTIONS: PollOption[] = [
  { id: 'tokens', label: 'Visual token editor', baseVotes: 142 },
  { id: 'figma', label: 'Figma variable sync', baseVotes: 98 },
  { id: 'cli', label: 'CLI block scaffolding', baseVotes: 116 },
  { id: 'charts', label: 'Accessible chart primitives', baseVotes: 74 },
];

const CardSeven = () => {
  const [votedId, setVotedId] = useState<string | null>(null);

  const counts = OPTIONS.map((option) => ({
    ...option,
    votes: option.baseVotes + (votedId === option.id ? 1 : 0),
  }));
  const totalVotes = counts.reduce((sum, item) => sum + item.votes, 0);
  const topVotes = Math.max(...counts.map((item) => item.votes));

  return (
    <Card className="w-full max-w-[26rem] border-border/85 bg-card shadow-sm">
      <CardHeader className="pb-4">
        <div className="mb-2 flex items-center justify-between gap-2">
          <Badge variant="info" pill size="sm">
            Live poll
          </Badge>
          <span className="font-mono text-xs tabular-nums text-muted-foreground">
            {totalVotes} votes
          </span>
        </div>
        <CardTitle className="text-lg font-semibold leading-snug tracking-[-0.02em] text-foreground">
          Which release feature should ship next?
        </CardTitle>
        <CardDescription className="text-xs text-muted-foreground">
          {votedId
            ? 'Thanks for voting. Results update in real time.'
            : 'Cast your vote to reveal live community percentages.'}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-2.5 pb-4">
        {counts.map((option) => {
          const pct = Math.round((option.votes / totalVotes) * 100);
          const isSelected = votedId === option.id;
          const isLeader = votedId !== null && option.votes === topVotes;

          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setVotedId(option.id)}
              className={`relative w-full overflow-hidden rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                isSelected
                  ? 'border-primary bg-muted/40'
                  : 'border-border/80 bg-background/60 hover:border-border hover:bg-muted/35'
              }`}
            >
              {/* Animated percentage fill bar */}
              {votedId !== null && (
                <div
                  role="progressbar"
                  aria-label={`${option.label}: ${pct}%`}
                  aria-valuenow={pct}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className={`pointer-events-none absolute inset-y-0 left-0 transition-all duration-500 ease-out ${
                    isSelected
                      ? 'bg-blue-500/15 dark:bg-blue-500/20'
                      : isLeader
                        ? 'bg-emerald-500/10 dark:bg-emerald-500/15'
                        : 'bg-muted/70'
                  }`}
                  style={{ width: `${pct}%` }}
                />
              )}

              <div className="relative flex items-center justify-between gap-2 text-xs">
                <span className="flex min-w-0 items-center gap-2 font-medium text-foreground">
                  {isSelected && (
                    <Check className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                  )}
                  <span className="truncate">{option.label}</span>
                </span>
                {votedId !== null && (
                  <span className="shrink-0 font-mono font-semibold tabular-nums text-foreground">
                    {pct}%
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </CardContent>

      <CardFooter className="flex items-center justify-between gap-2 border-t border-border/75 pt-3.5 text-xs text-muted-foreground">
        <span>Closes in 2 days</span>
        {votedId ? (
          <Button variant="ghost" size="xs" onClick={() => setVotedId(null)}>
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Reset vote
          </Button>
        ) : (
          <span className="font-medium text-foreground">Select one option</span>
        )}
      </CardFooter>
    </Card>
  );
};

export default CardSeven;
