import { useState } from 'react';
import { Menu, Search, ShoppingBag, User, X } from 'lucide-react';

const LEFT_LINKS = ['Collection', 'Journal', 'Atelier'] as const;

const CenteredBrandNav = () => {
  const [active, setActive] = useState<(typeof LEFT_LINKS)[number]>('Collection');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [bagCount] = useState(2);

  return (
    <div className="bg-background text-foreground">
      <header className="border-b border-border bg-card">
        <div className="mx-auto grid h-16 max-w-6xl grid-cols-3 items-center px-4 sm:px-6 lg:px-8">
          {/* Left Links (Desktop) / Menu Toggle (Mobile) */}
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
              className="inline-flex size-9 items-center justify-center rounded-md text-foreground hover:bg-muted md:hidden"
            >
              {mobileOpen ? <X className="size-4" aria-hidden="true" /> : <Menu className="size-4" aria-hidden="true" />}
            </button>

            <nav className="hidden items-center gap-6 md:flex" aria-label="Editorial links">
              {LEFT_LINKS.map((link) => {
                const isActive = active === link;
                return (
                  <button
                    key={link}
                    type="button"
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setActive(link)}
                    className={`relative py-1 text-xs font-medium uppercase tracking-[0.12em] transition-colors ${
                      isActive ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {link}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-0.5 h-px bg-foreground"
                      />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Centered Wordmark */}
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => {
                setActive('Collection');
                setSearchOpen(false);
              }}
              className="inline-flex flex-col items-center leading-none text-foreground"
            >
              <span className="text-sm font-semibold uppercase tracking-[0.26em] sm:text-md">
                Vellum
              </span>
              <span className="mt-1 text-3xs uppercase tracking-[0.32em] text-muted-foreground">
                Studio
              </span>
            </button>
          </div>

          {/* Right Utility Actions */}
          <div className="flex items-center justify-end gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-expanded={searchOpen}
              aria-label="Toggle search bar"
              className="inline-flex size-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {searchOpen ? <X className="size-4" aria-hidden="true" /> : <Search className="size-4" aria-hidden="true" />}
            </button>

            <button
              type="button"
              aria-label="Account"
              className="hidden items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:inline-flex"
            >
              <User className="size-3.5" aria-hidden="true" />
              <span className="hidden lg:inline">Account</span>
            </button>

            <button
              type="button"
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
            >
              <ShoppingBag className="size-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Bag</span>
              <span className="inline-flex size-4 items-center justify-center rounded-full bg-foreground text-3xs font-semibold tabular-nums text-background">
                {bagCount}
              </span>
            </button>
          </div>
        </div>

        {/* Inline Expanding Search Bar */}
        {searchOpen && (
          <div className="border-t border-border/80 bg-muted/35 px-4 py-3 sm:px-6 lg:px-8">
            <div className="mx-auto flex max-w-xl items-center gap-2 rounded-full border border-border bg-card px-4 py-2 shadow-sm">
              <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              <label htmlFor="centered-nav-search" className="sr-only">
                Search catalog
              </label>
              <input
                id="centered-nav-search"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search objects, editions, or journal essays…"
                className="w-full bg-transparent text-xs text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-2xs font-medium text-muted-foreground hover:text-foreground"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        )}

        {/* Mobile Drawer */}
        {mobileOpen && (
          <nav className="border-t border-border bg-card px-4 py-3 md:hidden" aria-label="Mobile editorial navigation">
            <div className="flex flex-col gap-1">
              {LEFT_LINKS.map((link) => (
                <button
                  key={link}
                  type="button"
                  onClick={() => {
                    setActive(link);
                    setMobileOpen(false);
                  }}
                  className={`rounded-lg px-3 py-2 text-left text-xs font-medium uppercase tracking-[0.14em] ${
                    active === link ? 'bg-muted text-foreground' : 'text-muted-foreground hover:bg-muted/60'
                  }`}
                >
                  {link}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-left text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground hover:bg-muted/60"
              >
                Account
              </button>
            </div>
          </nav>
        )}
      </header>

      <div className="mx-auto max-w-6xl px-4 py-6 text-center text-2xs uppercase tracking-[0.18em] text-muted-foreground sm:px-6 lg:px-8">
        Currently viewing · <span className="font-semibold text-foreground">{active}</span>
      </div>
    </div>
  );
};

export default CenteredBrandNav;
