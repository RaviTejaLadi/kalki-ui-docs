import { useState } from 'react';
import { BadgeCheck, Star, ThumbsUp } from 'lucide-react';
import { Avatar, AvatarFallback, Badge, Card } from 'kalki-ui';

const DISTRIBUTION = [
  { stars: 5, count: 842, pct: 78 },
  { stars: 4, count: 162, pct: 15 },
  { stars: 3, count: 43, pct: 4 },
  { stars: 2, count: 22, pct: 2 },
  { stars: 1, count: 11, pct: 1 },
];

const SAMPLE_REVIEWS = [
  {
    id: 'r1',
    author: 'Priya Nair',
    initials: 'PN',
    role: 'Principal Engineer',
    date: '3 days ago',
    rating: 5,
    title: 'Finally a block library that passes strict TypeScript out of the box',
    body: 'Zero hacky overrides, clean responsive breakpoints, and every interactive element handles keyboard focus properly.',
    helpful: 24,
  },
  {
    id: 'r2',
    author: 'Thomas Weber',
    initials: 'TW',
    role: 'Product Manager',
    date: '1 week ago',
    rating: 5,
    title: 'Cut prototyping time from a sprint to an afternoon',
    body: 'Our designers and engineers speak the same vocabulary now. Dropping in a pricing estimator and onboarding flow felt effortless.',
    helpful: 17,
  },
];

export default function ProofReviewBreakdown() {
  const [helpfulVotes, setHelpfulVotes] = useState<Record<string, boolean>>({});
  const [activeFilter, setActiveFilter] = useState<number | null>(null);

  const totalReviews = DISTRIBUTION.reduce((sum, item) => sum + item.count, 0);

  return (
    <div className="mx-auto w-full max-w-5xl">
      <Card className="overflow-hidden border-border shadow-sm">
        <div className="grid lg:grid-cols-12">
          {/* Aggregate rating column */}
          <div className="border-b border-border bg-muted/30 p-6 sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r">
            <Badge variant="success" size="sm" pill>
              <BadgeCheck className="mr-1 h-3 w-3" aria-hidden="true" />
              Verified reviews
            </Badge>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-4xl font-bold tracking-[-0.04em] tabular-nums text-foreground">4.8</span>
              <div>
                <div className="flex items-center gap-0.5" aria-label="4.8 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                  ))}
                </div>
                <p className="mt-0.5 text-xs tabular-nums text-muted-foreground">
                  Based on {totalReviews.toLocaleString()} verified buyers
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-2.5">
              {DISTRIBUTION.map((row) => {
                const isActive = activeFilter === row.stars;
                return (
                  <button
                    key={row.stars}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(isActive ? null : row.stars)}
                    className={`group flex w-full items-center gap-3 rounded-lg px-2 py-1 text-left transition-colors ${
                      isActive ? 'bg-card shadow-sm ring-1 ring-inset ring-primary' : 'hover:bg-card/70'
                    }`}
                  >
                    <span className="flex w-10 shrink-0 items-center gap-1 text-xs font-medium tabular-nums text-foreground">
                      {row.stars}
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" aria-hidden="true" />
                    </span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-amber-400 transition-all"
                        style={{ width: `${row.pct}%` }}
                      />
                    </div>
                    <span className="w-10 shrink-0 text-right text-[11px] tabular-nums text-muted-foreground">
                      {row.pct}%
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="mt-5 text-[11px] text-muted-foreground">
              {activeFilter
                ? `Filtering breakdown by ${activeFilter}-star ratings.`
                : '93% of teams recommend this kit to peers.'}
            </p>
          </div>

          {/* Sample verified reviews */}
          <div className="divide-y divide-border p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-center justify-between pb-4">
              <h3 className="text-sm font-semibold text-foreground">Recent verified feedback</h3>
              <span className="text-[11px] text-muted-foreground">Showing top highlights</span>
            </div>

            {SAMPLE_REVIEWS.map((review) => {
              const voted = Boolean(helpfulVotes[review.id]);
              return (
                <article key={review.id} className="py-5 first:pt-4 last:pb-0">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <Avatar size="sm" shape="circle">
                        <AvatarFallback className="bg-muted text-foreground">{review.initials}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-semibold text-foreground">{review.author}</span>
                          <BadgeCheck className="h-3.5 w-3.5 text-primary" aria-label="Verified purchase" />
                        </div>
                        <p className="text-[11px] text-muted-foreground">
                          {review.role} · {review.date}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star key={idx} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                      ))}
                    </div>
                  </div>

                  <h4 className="mt-3 text-xs font-semibold text-foreground">{review.title}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{review.body}</p>

                  <div className="mt-3.5 flex items-center justify-between">
                    <button
                      type="button"
                      aria-pressed={voted}
                      onClick={() => setHelpfulVotes((prev) => ({ ...prev, [review.id]: !prev[review.id] }))}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                        voted
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-border bg-background text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      <ThumbsUp className="h-3 w-3" aria-hidden="true" />
                      <span>Helpful ({review.helpful + (voted ? 1 : 0)})</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </Card>
    </div>
  );
}
