import React, { useMemo, useState } from 'react';
import {
  Accordion,
  AccordionBody,
  AccordionHeader,
  AccordionItem,
  Badge,
  Button,
} from 'kalki-ui';
import {
  ChevronsDownUp,
  ChevronsUpDown,
  HelpCircle,
  Search,
  ThumbsDown,
  ThumbsUp,
  X,
} from 'lucide-react';

type FaqCategory = 'All' | 'Getting Started' | 'Billing' | 'Security' | 'API';

interface FaqEntry {
  id: string;
  category: Exclude<FaqCategory, 'All'>;
  question: string;
  answer: string;
}

const CATEGORIES: FaqCategory[] = ['All', 'Getting Started', 'Billing', 'Security', 'API'];

const FAQ_ITEMS: FaqEntry[] = [
  {
    id: 'install-tailwind',
    category: 'Getting Started',
    question: 'Does Kalki UI require a specific Tailwind CSS setup?',
    answer:
      'Kalki UI works out of the box with Tailwind CSS v3 and v4. Import the stylesheet once at your app root and ensure your content glob includes your source files so layout utilities stay purged and compact.',
  },
  {
    id: 'dark-mode',
    category: 'Getting Started',
    question: 'How does automatic light and dark theming work?',
    answer:
      'Every surface uses semantic CSS variables mapped to background, card, foreground, muted, and border tokens. Toggle the dark class on the root html element to switch the entire component tree instantaneously.',
  },
  {
    id: 'seat-billing',
    category: 'Billing',
    question: 'How are seats calculated when inviting collaborators?',
    answer:
      'Only active editors count toward your billed seat total. Read-only viewers and invited members who have not accepted their invitation yet are completely free on every workspace plan.',
  },
  {
    id: 'annual-switch',
    category: 'Billing',
    question: 'Can we switch from monthly to annual billing mid-cycle?',
    answer:
      'Yes. When you upgrade to annual billing, any unused balance from your current monthly cycle is automatically prorated and credited to your next invoice without interrupting team access.',
  },
  {
    id: 'sso-saml',
    category: 'Security',
    question: 'Which SSO and identity providers are supported?',
    answer:
      'Workspaces support SAML 2.0 and OIDC out of the box, including Okta, Microsoft Entra ID, Google Workspace, and OneLogin. Enforce SSO-only login and SCIM directory sync from Workspace Settings.',
  },
  {
    id: 'data-residency',
    category: 'Security',
    question: 'Where is workspace data encrypted and stored?',
    answer:
      'All payloads are encrypted in transit with TLS 1.3 and at rest using AES-256. Enterprise organizations can pin primary storage and backups to US, EU, or APAC regions to satisfy residency rules.',
  },
  {
    id: 'rate-limits',
    category: 'API',
    question: 'What rate limits apply to the REST and webhook APIs?',
    answer:
      'Starter tokens allow 120 requests per minute, Pro allows 1,200 requests per minute, and Scale supports custom burst ceilings. Every response includes X-RateLimit-Remaining and Retry-After headers.',
  },
  {
    id: 'webhook-retries',
    category: 'API',
    question: 'How do webhook delivery retries behave on timeouts?',
    answer:
      'If your endpoint does not return a 2xx response within 10 seconds, we retry with exponential backoff up to 8 times over 24 hours. Failed payloads remain replayable from the developer dashboard.',
  },
];

const ContentFaqSearch: React.FC = () => {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<FaqCategory>('All');
  const [openKeys, setOpenKeys] = useState<string[]>(['install-tailwind']);
  const [feedback, setFeedback] = useState<Record<string, 'up' | 'down'>>({});

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      if (activeCategory !== 'All' && item.category !== activeCategory) return false;
      if (!q) return true;
      return `${item.question} ${item.answer} ${item.category}`.toLowerCase().includes(q);
    });
  }, [query, activeCategory]);

  const allVisibleOpen =
    filteredItems.length > 0 && filteredItems.every((item) => openKeys.includes(item.id));

  const handleToggleAll = () => {
    if (allVisibleOpen) {
      setOpenKeys((prev) => prev.filter((key) => !filteredItems.some((item) => item.id === key)));
    } else {
      setOpenKeys(filteredItems.map((item) => item.id));
    }
  };

  const resetFilters = () => {
    setQuery('');
    setActiveCategory('All');
  };

  return (
    <section className="mx-auto w-full max-w-4xl text-foreground">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Badge variant="primary" pill size="sm">
            Help Center
          </Badge>
          <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Frequently asked questions
          </h2>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Search installation tips, billing rules, security guarantees, and API limits.
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleToggleAll}
          disabled={filteredItems.length === 0}
          className="shrink-0 self-start sm:self-auto"
        >
          {allVisibleOpen ? (
            <ChevronsDownUp className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ChevronsUpDown className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
          )}
          {allVisibleOpen ? 'Collapse all' : 'Expand all'}
        </Button>
      </div>

      {/* Search & Category Filters */}
      <div className="mb-5 space-y-3 rounded-xl border border-border bg-card p-4 shadow-sm">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions (e.g. dark mode, SSO, rate limits)…"
            aria-label="Search frequently asked questions"
            className="h-10 w-full rounded-lg border border-border bg-background pl-9 pr-9 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search query"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter FAQs by category">
            {CATEGORIES.map((category) => {
              const selected = activeCategory === category;
              const count =
                category === 'All'
                  ? FAQ_ITEMS.length
                  : FAQ_ITEMS.filter((item) => item.category === category).length;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                    selected
                      ? 'border-blue-500/40 bg-blue-500/10 text-primary'
                      : 'border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <span>{category}</span>
                  <span className="tabular-nums opacity-70">{count}</span>
                </button>
              );
            })}
          </div>

          <span role="status" className="text-xs font-medium tabular-nums text-muted-foreground">
            {filteredItems.length} {filteredItems.length === 1 ? 'result' : 'results'}
          </span>
        </div>
      </div>

      {/* Results Accordion */}
      {filteredItems.length > 0 ? (
        <Accordion
          type="multiple"
          size="md"
          openKeys={openKeys}
          onOpenKeysChange={setOpenKeys}
          className="border-border bg-card"
        >
          {filteredItems.map((item) => {
            const vote = feedback[item.id];
            return (
              <AccordionItem key={item.id}>
                <AccordionHeader eventKey={item.id}>
                  <span className="flex min-w-0 items-center gap-2.5 pr-2">
                    <span className="hidden shrink-0 rounded-md border border-border bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground sm:inline-flex">
                      {item.category}
                    </span>
                    <span className="truncate">{item.question}</span>
                  </span>
                </AccordionHeader>
                <AccordionBody eventKey={item.id}>
                  <p className="text-sm leading-relaxed text-muted-foreground">{item.answer}</p>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-3">
                    <span className="text-xs text-muted-foreground">
                      {vote ? 'Thanks for sharing your feedback!' : 'Was this answer helpful?'}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        aria-label="Mark answer helpful"
                        aria-pressed={vote === 'up'}
                        onClick={() => setFeedback((prev) => ({ ...prev, [item.id]: 'up' }))}
                        className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-xs font-medium transition-colors ${
                          vote === 'up'
                            ? 'border-emerald-500/30 bg-emerald-500/10 text-success'
                            : 'border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground'
                        }`}
                      >
                        <ThumbsUp className="h-3 w-3" aria-hidden="true" />
                        Yes
                      </button>
                      <button
                        type="button"
                        aria-label="Mark answer not helpful"
                        aria-pressed={vote === 'down'}
                        onClick={() => setFeedback((prev) => ({ ...prev, [item.id]: 'down' }))}
                        className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-xs font-medium transition-colors ${
                          vote === 'down'
                            ? 'border-rose-500/30 bg-rose-500/10 text-danger'
                            : 'border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground'
                        }`}
                      >
                        <ThumbsDown className="h-3 w-3" aria-hidden="true" />
                        No
                      </button>
                    </div>
                  </div>
                </AccordionBody>
              </AccordionItem>
            );
          })}
        </Accordion>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card px-6 py-12 text-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <HelpCircle className="h-5 w-5" aria-hidden="true" />
          </div>
          <h3 className="mt-3 text-sm font-semibold text-foreground">No matching answers</h3>
          <p className="mt-1 max-w-sm text-xs text-muted-foreground">
            We could not find any questions matching &ldquo;{query}&rdquo; in {activeCategory}.
          </p>
          <Button type="button" variant="outline" size="sm" onClick={resetFilters} className="mt-4">
            Reset search &amp; filters
          </Button>
        </div>
      )}
    </section>
  );
};

export default ContentFaqSearch;
