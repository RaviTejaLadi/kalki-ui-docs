import { useState } from 'react';
import { Badge, Button } from 'kalki-ui';
import { ArrowRight, Layers, Menu, RotateCcw, Sparkles, X } from 'lucide-react';

const NAV_LINKS = ['Overview', 'Integrations', 'Security', 'Pricing', 'Docs'] as const;

const AnnouncementHeader = () => {
  const [bannerVisible, setBannerVisible] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [note, setNote] = useState<string | null>(null);

  return (
    <div className="bg-background text-foreground">
      <header className="w-full">
        {/* Tier 1: Dismissible Announcement Banner */}
        {bannerVisible && (
          <div className="bg-primary text-primary-foreground">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2 text-xs sm:px-6 lg:px-8">
              <div className="flex min-w-0 flex-1 flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center sm:text-left">
                <Sparkles className="hidden size-3.5 shrink-0 sm:inline-block" aria-hidden="true" />
                <span className="truncate font-medium">
                  Autumn Release 3.2 is live — adaptive dark surfaces &amp; 40% faster builds.
                </span>
                <button
                  type="button"
                  onClick={() => setNote('Opened v3.2 release announcement summary.')}
                  className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-2xs font-semibold text-white transition-colors hover:bg-white/25"
                >
                  Read notes
                  <ArrowRight className="size-3" aria-hidden="true" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => setBannerVisible(false)}
                aria-label="Dismiss announcement banner"
                className="inline-flex size-6 shrink-0 items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/20 hover:text-white"
              >
                <X className="size-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {/* Tier 2: Compact Utility Navbar */}
        <div className="border-b border-border bg-card">
          <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-5">
              <div className="inline-flex shrink-0 items-center gap-2 text-sm font-bold tracking-[-0.02em] text-foreground">
                <span className="flex size-7 items-center justify-center rounded-lg bg-foreground text-background">
                  <Layers className="size-3.5" aria-hidden="true" />
                </span>
                <span>Meridian</span>
                <Badge variant="outline" size="sm" pill className="hidden font-mono sm:inline-flex">
                  v3.2
                </Badge>
              </div>

              <nav className="hidden items-center gap-1 md:flex" aria-label="Utility navigation">
                {NAV_LINKS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setNote(`Selected ${item} section.`)}
                    className="rounded-md px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    {item}
                  </button>
                ))}
              </nav>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <Button type="button" variant="ghost" size="sm" className="hidden sm:inline-flex">
                Log in
              </Button>
              <Button type="button" variant="primary" size="sm" className="hidden sm:inline-flex">
                Start free
              </Button>
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="inline-flex size-8 items-center justify-center rounded-md border border-border bg-background text-foreground md:hidden"
              >
                {mobileOpen ? <X className="size-4" aria-hidden="true" /> : <Menu className="size-4" aria-hidden="true" />}
              </button>
            </div>
          </div>

          {mobileOpen && (
            <div className="border-t border-border bg-card px-4 py-3 md:hidden">
              <nav className="flex flex-col gap-1" aria-label="Mobile utility navigation">
                {NAV_LINKS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setNote(`Selected ${item} section.`);
                      setMobileOpen(false);
                    }}
                    className="rounded-md px-3 py-2 text-left text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
                  >
                    {item}
                  </button>
                ))}
              </nav>
              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-border/75 pt-3">
                <Button type="button" variant="outline" size="sm" block>
                  Log in
                </Button>
                <Button type="button" variant="primary" size="sm" block>
                  Start free
                </Button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Preview Footer Utility to Restore Dismissed Banner */}
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-3 px-4 py-6 text-xs text-muted-foreground sm:px-6 lg:px-8">
        {!bannerVisible ? (
          <button
            type="button"
            onClick={() => setBannerVisible(true)}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground shadow-sm transition-colors hover:bg-muted"
          >
            <RotateCcw className="size-3.5 text-primary" aria-hidden="true" />
            Restore announcement banner
          </button>
        ) : (
          <span>{note ?? 'Click the dismiss button on the promo strip to test stacked header collapse.'}</span>
        )}
      </div>
    </div>
  );
};

export default AnnouncementHeader;
