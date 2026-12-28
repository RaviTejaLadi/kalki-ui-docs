import { Quote, Star } from 'lucide-react';
import { Avatar, AvatarFallback, Badge, Card, CardContent } from 'kalki-ui';

const TESTIMONIALS = [
  {
    name: 'Maya Patel',
    initials: 'MP',
    role: 'VP of Engineering',
    company: 'Veridian Cloud',
    rating: 5,
    quote:
      'We cut our frontend sprint turnaround nearly in half within the first month. Every primitive behaves predictably across light and dark mode.',
    avatarClass: 'bg-sky-600 text-white',
  },
  {
    name: 'David Lindqvist',
    initials: 'DL',
    role: 'Staff Product Designer',
    company: 'Nordic Pay',
    rating: 5,
    quote:
      'Rarely do coded blocks feel this restrained and typographically sharp out of the box. Design reviews moved from pixel tweaks to real product flows.',
    avatarClass: 'bg-emerald-600 text-white',
  },
  {
    name: 'Sora Takahashi',
    initials: 'ST',
    role: 'Founder & CTO',
    company: 'Kitebase',
    rating: 5,
    quote:
      'Migrating our legacy checkout and billing portal took a single afternoon. Accessibility audits passed with zero blockers on the first run.',
    avatarClass: 'bg-violet-600 text-white',
  },
  {
    name: 'Claire Beaumont',
    initials: 'CB',
    role: 'Head of Platform',
    company: 'Atelier Data',
    rating: 5,
    quote:
      'Our team ships four separate web apps under one design language now. Copy-pasting clean standalone TSX removed a mountain of wrapper debt.',
    avatarClass: 'bg-amber-600 text-white',
  },
  {
    name: 'Marcus Sterling',
    initials: 'MS',
    role: 'Lead Frontend Engineer',
    company: 'PulseGrid',
    rating: 4,
    quote:
      'Tables, pricing matrices, and responsive frames actually hold up on 375px screens without awkward horizontal overflow. Solid engineering.',
    avatarClass: 'bg-rose-600 text-white',
  },
  {
    name: 'Elena Morales',
    initials: 'EM',
    role: 'Design Systems Lead',
    company: 'Harbor Health',
    rating: 5,
    quote:
      'Consistent semantic tokens let us re-theme our entire clinical portal for high-contrast accessibility in less than twenty minutes.',
    avatarClass: 'bg-teal-600 text-white',
  },
];

export default function ProofQuoteWall() {
  return (
    <section className="w-full bg-background px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="outline" size="sm" pill>
            Customer stories
          </Badge>
          <h2 className="mt-3.5 text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-4xl">
            Loved by product teams that care about craft
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
            Engineering leaders and designers share how adopting structured UI blocks changed their shipping cadence.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <Card key={item.name} className="flex h-full flex-col justify-between border-border shadow-sm">
              <CardContent className="flex h-full flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5" aria-label={`${item.rating} out of 5 stars`}>
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className={`h-3.5 w-3.5 ${
                            idx < item.rating ? 'fill-amber-400 text-amber-400' : 'text-muted-foreground/35'
                          }`}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <Quote className="h-5 w-5 text-muted-foreground/30" aria-hidden="true" />
                  </div>

                  <blockquote className="mt-4 text-sm leading-relaxed text-foreground">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <footer className="mt-6 flex items-center gap-3 border-t border-border/70 pt-4">
                  <Avatar size="sm" shape="circle">
                    <AvatarFallback className={item.avatarClass}>{item.initials}</AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-foreground">{item.name}</p>
                    <p className="truncate text-[11px] text-muted-foreground">
                      {item.role}, {item.company}
                    </p>
                  </div>
                </footer>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
