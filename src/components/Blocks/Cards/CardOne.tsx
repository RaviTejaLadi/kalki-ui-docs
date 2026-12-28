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
import { ArrowUpRight, Bookmark, Calendar, Clock } from 'lucide-react';

const CardOne = () => {
  const [saved, setSaved] = useState(false);

  return (
    <Card className="w-full max-w-[26rem] overflow-hidden border-border/85 bg-card shadow-sm">
      <CardHeader className="space-y-3 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant="primary" pill size="sm">
            Editorial Brief
          </Badge>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              Oct 12
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              6 min read
            </span>
          </div>
        </div>

        <div className="space-y-1">
          <CardTitle className="text-lg font-semibold tracking-[-0.02em] text-foreground">
            Quarterly Architecture Review
          </CardTitle>
          <CardDescription className="text-sm leading-relaxed text-muted-foreground">
            Key decisions from our design-token consolidation and edge caching rollout across twelve customer-facing surfaces.
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent className="space-y-4 pb-5">
        <blockquote className="rounded-xl border border-border/75 border-l-[3px] border-l-primary bg-muted/45 p-3.5 text-sm leading-relaxed text-foreground">
          &ldquo;Standardizing on semantic surface tokens cut dark-mode regression reports by 74% while reducing stylesheet payloads to 14 kB.&rdquo;
        </blockquote>

        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Prepared by Platform Engineering</span>
          <span className="font-mono tabular-nums text-foreground">Rev 2.4</span>
        </div>
      </CardContent>

      <CardFooter className="flex items-center justify-between gap-2.5 border-t border-border/75 bg-muted/25 pt-4">
        <Button
          variant="outline"
          size="sm"
          aria-pressed={saved}
          onClick={() => setSaved((prev) => !prev)}
        >
          <Bookmark
            className={`h-3.5 w-3.5 ${saved ? 'fill-primary text-primary' : ''}`}
            aria-hidden="true"
          />
          {saved ? 'Saved' : 'Save brief'}
        </Button>

        <Button variant="primary" size="sm">
          Open summary
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Button>
      </CardFooter>
    </Card>
  );
};

export default CardOne;
