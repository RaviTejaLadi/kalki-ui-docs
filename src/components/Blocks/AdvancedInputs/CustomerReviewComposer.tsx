import { useState } from 'react';
import { Button, Rating, Textarea } from 'kalki-ui';

export default function CustomerReviewComposer() {
  const [stars, setStars] = useState(4.5);
  return (
    <div className="mx-auto w-full max-w-md space-y-4 rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground">Leave a Review</h3>
        <span className="font-mono text-xs font-semibold text-foreground">{stars} / 5</span>
      </div>
      <Rating value={stars} fractions={2} size="lg" onChange={setStars} />
      <Textarea placeholder="Share what stood out in your experience…" rows={3} />
      <Button variant="primary" size="sm" block>Publish Review</Button>
    </div>
  );
}
