import React, { useMemo, useState } from 'react';
import { Avatar, AvatarFallback, Badge } from 'kalki-ui';
import { ArrowUpRight, Bookmark, Clock } from 'lucide-react';

type StoryCategory = 'All' | 'Design' | 'Engineering' | 'Guides';

interface ArticleItem {
  id: string;
  category: Exclude<StoryCategory, 'All'>;
  title: string;
  excerpt: string;
  author: string;
  initials: string;
  role: string;
  date: string;
  readTime: string;
  artVariant: 'lead' | 'grid-a' | 'grid-b' | 'grid-c';
}

const ARTICLES: ArticleItem[] = [
  {
    id: 'design-tokens-scale',
    category: 'Design',
    title: 'Designing dark-mode-safe semantic tokens that survive real product growth',
    excerpt:
      'How we replaced ad-hoc hex shades with hairline HSL neutrals, predictable elevation layers, and accessible contrast pairs across 100 interface blocks.',
    author: 'Elena Park',
    initials: 'EP',
    role: 'Principal Designer',
    date: 'Dec 14, 2026',
    readTime: '7 min read',
    artVariant: 'lead',
  },
  {
    id: 'grid-accordion-perf',
    category: 'Engineering',
    title: 'Zero-jank disclosure panels using CSS grid row transitions',
    excerpt: 'Why animating height: auto fails at 60fps and the tiny wrapper pattern that replaces JS measurements.',
    author: 'Rohan Mehta',
    initials: 'RM',
    role: 'Staff Frontend',
    date: 'Dec 06, 2026',
    readTime: '5 min read',
    artVariant: 'grid-a',
  },
  {
    id: 'accessible-keyboard-maps',
    category: 'Guides',
    title: 'Building forgiving keyboard shortcuts for web productivity apps',
    excerpt: 'Respecting OS modifiers, avoiding input hijacking, and exposing discoverable cheatsheets.',
    author: 'Hannah Ortiz',
    initials: 'HO',
    role: 'Product Engineer',
    date: 'Nov 24, 2026',
    readTime: '6 min read',
    artVariant: 'grid-b',
  },
  {
    id: 'responsive-preview-frames',
    category: 'Engineering',
    title: 'Inside our multi-viewport preview stage architecture',
    excerpt: 'Cloning runtime stylesheets cleanly into sandboxed preview containers while syncing live theme toggles.',
    author: 'David Kim',
    initials: 'DK',
    role: 'Systems Engineer',
    date: 'Nov 12, 2026',
    readTime: '8 min read',
    artVariant: 'grid-c',
  },
];

const CATEGORIES: StoryCategory[] = ['All', 'Design', 'Engineering', 'Guides'];

const ArticleArtwork: React.FC<{ variant: ArticleItem['artVariant'] }> = ({ variant }) => {
  if (variant === 'lead') {
    return (
      <div className="relative flex h-64 w-full items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 lg:h-full">
        <svg viewBox="0 0 420 300" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="lead-glow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#818cf8" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <circle cx="310" cy="70" r="110" fill="url(#lead-glow)" />
          <rect x="44" y="54" width="186" height="192" rx="16" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
          <rect x="66" y="78" width="96" height="12" rx="6" fill="#38bdf8" opacity="0.85" />
          <rect x="66" y="104" width="140" height="8" rx="4" fill="#475569" />
          <rect x="66" y="120" width="124" height="8" rx="4" fill="#334155" />
          <rect x="66" y="152" width="44" height="44" rx="10" fill="#1e293b" stroke="#38bdf8" strokeOpacity="0.5" />
          <rect x="118" y="152" width="44" height="44" rx="10" fill="#1e293b" stroke="#818cf8" strokeOpacity="0.5" />
          <rect x="170" y="152" width="44" height="44" rx="10" fill="#1e293b" stroke="#34d399" strokeOpacity="0.5" />
          <rect x="206" y="114" width="170" height="132" rx="16" fill="#f8fafc" fillOpacity="0.96" stroke="#cbd5e1" />
          <rect x="226" y="138" width="84" height="10" rx="5" fill="#0f172a" />
          <rect x="226" y="160" width="128" height="7" rx="3.5" fill="#94a3b8" />
          <rect x="226" y="175" width="108" height="7" rx="3.5" fill="#cbd5e1" />
          <rect x="226" y="200" width="66" height="24" rx="8" fill="#0071e3" />
        </svg>
      </div>
    );
  }

  if (variant === 'grid-a') {
    return (
      <div className="flex h-40 w-full items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-500/15 via-teal-500/10 to-background">
        <svg viewBox="0 0 320 160" className="h-full w-full" aria-hidden="true">
          <rect x="42" y="26" width="236" height="26" rx="8" fill="currentColor" className="text-emerald-500/25" />
          <rect x="42" y="62" width="236" height="44" rx="8" fill="currentColor" className="text-emerald-500/15" />
          <rect x="42" y="116" width="180" height="20" rx="7" fill="currentColor" className="text-teal-500/25" />
        </svg>
      </div>
    );
  }

  if (variant === 'grid-b') {
    return (
      <div className="flex h-40 w-full items-center justify-center overflow-hidden bg-gradient-to-br from-amber-500/15 via-orange-500/10 to-background">
        <svg viewBox="0 0 320 160" className="h-full w-full" aria-hidden="true">
          <rect x="74" y="48" width="54" height="54" rx="12" fill="currentColor" className="text-amber-500/25" />
          <rect x="136" y="48" width="54" height="54" rx="12" fill="currentColor" className="text-orange-500/25" />
          <rect x="198" y="48" width="54" height="54" rx="12" fill="currentColor" className="text-amber-500/15" />
          <rect x="106" y="112" width="114" height="14" rx="7" fill="currentColor" className="text-amber-500/20" />
        </svg>
      </div>
    );
  }

  return (
    <div className="flex h-40 w-full items-center justify-center overflow-hidden bg-gradient-to-br from-violet-500/15 via-sky-500/10 to-background">
      <svg viewBox="0 0 320 160" className="h-full w-full" aria-hidden="true">
        <rect x="38" y="28" width="146" height="104" rx="12" fill="currentColor" className="text-violet-500/20" />
        <rect x="196" y="28" width="86" height="104" rx="12" fill="currentColor" className="text-sky-500/20" />
        <circle cx="62" cy="50" r="5" fill="currentColor" className="text-violet-500/45" />
        <circle cx="78" cy="50" r="5" fill="currentColor" className="text-sky-500/45" />
      </svg>
    </div>
  );
};

const ContentBlogEditorial: React.FC = () => {
  const [category, setCategory] = useState<StoryCategory>('All');
  const [saved, setSaved] = useState<Record<string, boolean>>({});

  const toggleSave = (id: string) => {
    setSaved((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const leadArticle = ARTICLES[0];
  const digestArticles = useMemo(() => {
    const rest = ARTICLES.slice(1);
    return category === 'All' ? rest : rest.filter((article) => article.category === category);
  }, [category]);

  const showLead = category === 'All' || leadArticle.category === category;

  return (
    <section className="w-full bg-background px-4 py-10 text-foreground sm:px-6 lg:px-10 lg:py-14">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Badge variant="outline" pill size="sm">
              Editorial Journal
            </Badge>
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Latest notes &amp; engineering stories
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter articles by topic">
            {CATEGORIES.map((item) => {
              const active = category === item;
              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(item)}
                  className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                    active
                      ? 'border-blue-500/40 bg-blue-500/10 text-primary'
                      : 'border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Lead Story */}
        {showLead && (
          <article className="mb-6 grid grid-cols-1 overflow-hidden rounded-2xl border border-border bg-card shadow-sm lg:grid-cols-2">
            <ArticleArtwork variant={leadArticle.artVariant} />
            <div className="flex flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Badge variant="primary" size="sm" pill>
                      Featured
                    </Badge>
                    <Badge variant="outline" size="sm" pill>
                      {leadArticle.category}
                    </Badge>
                  </div>
                  <button
                    type="button"
                    aria-label={saved[leadArticle.id] ? 'Remove bookmark' : 'Bookmark featured story'}
                    aria-pressed={Boolean(saved[leadArticle.id])}
                    onClick={() => toggleSave(leadArticle.id)}
                    className={`rounded-lg border p-1.5 transition-colors ${
                      saved[leadArticle.id]
                        ? 'border-blue-500/40 bg-blue-500/10 text-primary'
                        : 'border-border bg-background text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <Bookmark className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <h3 className="mt-4 text-xl font-bold leading-snug tracking-tight text-foreground sm:text-2xl">
                  {leadArticle.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{leadArticle.excerpt}</p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4">
                <div className="flex items-center gap-2.5">
                  <Avatar size="sm">
                    <AvatarFallback>{leadArticle.initials}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-xs font-semibold text-foreground">{leadArticle.author}</p>
                    <p className="text-[11px] text-muted-foreground">
                      {leadArticle.date} · {leadArticle.readTime}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
                  Read story
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </div>
          </article>
        )}

        {/* Three-Article Digest Row */}
        {digestArticles.length > 0 && (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {digestArticles.map((article) => {
              const isSaved = Boolean(saved[article.id]);
              return (
                <article
                  key={article.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-colors hover:border-blue-500/35"
                >
                  <ArticleArtwork variant={article.artVariant} />
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <Badge variant="secondary" size="sm" pill>
                          {article.category}
                        </Badge>
                        <button
                          type="button"
                          aria-label={isSaved ? `Remove bookmark for ${article.title}` : `Bookmark ${article.title}`}
                          aria-pressed={isSaved}
                          onClick={() => toggleSave(article.id)}
                          className={`rounded-md p-1 transition-colors ${
                            isSaved
                              ? 'bg-blue-500/10 text-primary'
                              : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                          }`}
                        >
                          <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <h3 className="mt-3 text-[1rem] leading-6 font-semibold leading-snug text-foreground">{article.title}</h3>
                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{article.excerpt}</p>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-2 border-t border-border/60 pt-3.5 text-[11px] text-muted-foreground">
                      <span className="truncate font-medium text-foreground">{article.author}</span>
                      <span className="inline-flex shrink-0 items-center gap-1">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {article.readTime}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default ContentBlogEditorial;
