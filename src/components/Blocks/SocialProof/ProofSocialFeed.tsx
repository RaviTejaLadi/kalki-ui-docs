import { useState } from 'react';
import { BadgeCheck, Heart, MessageCircle, Repeat2 } from 'lucide-react';
import { Avatar, AvatarFallback, Badge } from 'kalki-ui';

const MENTIONS = [
  {
    id: 'm1',
    name: 'Arjun Mehta',
    handle: '@arjunbuilds',
    initials: 'AM',
    verified: true,
    time: '2h',
    avatarClass: 'bg-blue-600 text-white',
    body: 'Rebuilt our entire billing settings page with Kalki UI blocks in under an hour. Dark mode contrast worked immediately without touching a single override.',
    replies: 14,
    reposts: 28,
    likes: 186,
  },
  {
    id: 'm2',
    name: 'Nadia Kowalski',
    handle: '@nadiak_ux',
    initials: 'NK',
    verified: true,
    time: '5h',
    avatarClass: 'bg-emerald-600 text-white',
    body: 'Tiny detail I appreciate: tabular numerals on every pricing card and receipt table. No layout jump when toggling Monthly ↔ Annual.',
    replies: 9,
    reposts: 19,
    likes: 142,
  },
  {
    id: 'm3',
    name: 'Leo Fernandez',
    handle: '@leoships',
    initials: 'LF',
    verified: false,
    time: '1d',
    avatarClass: 'bg-violet-600 text-white',
    body: 'Switched our SaaS starter from a bloated component kit to clean copy-ready TSX blocks. Bundle dropped by 64 kB gzipped on the landing route.',
    replies: 22,
    reposts: 41,
    likes: 318,
  },
  {
    id: 'm4',
    name: 'Grace Osei',
    handle: '@graceosei',
    initials: 'GO',
    verified: true,
    time: '2d',
    avatarClass: 'bg-amber-600 text-white',
    body: 'The responsive preview frames caught two subtle mobile wrapping bugs before our release QA even started. Huge fan of this workflow.',
    replies: 7,
    reposts: 12,
    likes: 94,
  },
  {
    id: 'm5',
    name: 'Owen Park',
    handle: '@owenpark_dev',
    initials: 'OP',
    verified: false,
    time: '3d',
    avatarClass: 'bg-rose-600 text-white',
    body: 'Just wired up the add-on configurator and invoice receipt for our B2B portal. Clients literally asked who redesigned our billing console.',
    replies: 11,
    reposts: 15,
    likes: 127,
  },
  {
    id: 'm6',
    name: 'Zoe Laurent',
    handle: '@zoelaurent',
    initials: 'ZL',
    verified: true,
    time: '4d',
    avatarClass: 'bg-cyan-600 text-white',
    body: 'Clean semantic tokens, crisp hairline borders, zero unnecessary gradients. Exactly what calm developer tooling should look like in 2026.',
    replies: 16,
    reposts: 33,
    likes: 251,
  },
];

export default function ProofSocialFeed() {
  const [liked, setLiked] = useState<Record<string, boolean>>({});

  return (
    <section className="w-full bg-background px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <Badge variant="outline" size="sm" pill>
              Community pulse
            </Badge>
            <h2 className="mt-3 text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl">
              What builders are saying
            </h2>
          </div>
          <p className="text-xs text-muted-foreground">Real notes from developers &amp; designers shipping in production.</p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MENTIONS.map((post) => {
            const isLiked = Boolean(liked[post.id]);
            return (
              <article
                key={post.id}
                className="flex flex-col justify-between rounded-2xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md"
              >
                <div>
                  <header className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <Avatar size="sm" shape="circle">
                        <AvatarFallback className={post.avatarClass}>{post.initials}</AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1">
                          <span className="truncate text-xs font-semibold text-foreground">{post.name}</span>
                          {post.verified && (
                            <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-primary" aria-label="Verified account" />
                          )}
                        </div>
                        <p className="truncate text-[11px] text-muted-foreground">{post.handle}</p>
                      </div>
                    </div>
                    <time className="shrink-0 font-mono text-[11px] text-muted-foreground">{post.time}</time>
                  </header>

                  <p className="mt-3.5 text-xs leading-relaxed text-foreground">{post.body}</p>
                </div>

                <footer className="mt-4 flex items-center gap-5 border-t border-border/70 pt-3 text-[11px] text-muted-foreground">
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    {post.replies}
                  </span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Repeat2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {post.reposts}
                  </span>
                  <button
                    type="button"
                    aria-pressed={isLiked}
                    aria-label={`Like post by ${post.name}`}
                    onClick={() => setLiked((prev) => ({ ...prev, [post.id]: !prev[post.id] }))}
                    className={`inline-flex items-center gap-1 tabular-nums transition-colors ${
                      isLiked ? 'font-medium text-danger' : 'hover:text-foreground'
                    }`}
                  >
                    <Heart className={`h-3.5 w-3.5 ${isLiked ? 'fill-current' : ''}`} aria-hidden="true" />
                    {post.likes + (isLiked ? 1 : 0)}
                  </button>
                </footer>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
