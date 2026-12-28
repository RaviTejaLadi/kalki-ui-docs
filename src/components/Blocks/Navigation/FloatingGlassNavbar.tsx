import { useState } from 'react';
import { Button } from 'kalki-ui';
import { ArrowRight, Layers, Menu, X } from 'lucide-react';

const NAV_LINKS = ['Product', 'Features', 'Pricing', 'Docs', 'Changelog'] as const;

const FloatingGlassNavbar = () => {
  const [activeLink, setActiveLink] = useState<(typeof NAV_LINKS)[number]>('Product');
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="relative overflow-hidden bg-background px-4 py-10 text-foreground sm:px-6 sm:py-12">
      {/* Subtle Ambient Surface so Translucent Glass Stands Out */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_25%_20%,rgba(0,113,227,0.14),transparent_65%),radial-gradient(ellipse_50%_70%_at_80%_80%,rgba(16,185,129,0.12),transparent_65%)] dark:bg-[radial-gradient(ellipse_60%_80%_at_25%_20%,rgba(10,132,255,0.22),transparent_65%),radial-gradient(ellipse_50%_70%_at_80%_80%,rgba(16,185,129,0.16),transparent_65%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30 dark:opacity-20"
        style={{
          backgroundImage: 'radial-gradient(hsl(var(--border)) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      <header className="relative mx-auto max-w-5xl">
        <div className="flex items-center justify-between gap-3 rounded-full border border-border/80 bg-card/75 px-3 py-2 shadow-lg backdrop-blur-xl sm:px-4">
          {/* Brand */}
          <button
            type="button"
            onClick={() => {
              setActiveLink('Product');
              setMobileOpen(false);
            }}
            className="inline-flex shrink-0 items-center gap-2 rounded-full pl-1 pr-2 text-sm font-semibold tracking-[-0.02em] text-foreground"
          >
            <span className="flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm">
              <Layers className="size-4" aria-hidden="true" />
            </span>
            <span>Kalki</span>
          </button>

          {/* Desktop Links with Active Pill */}
          <nav className="hidden items-center gap-0.5 rounded-full border border-border/60 bg-muted/50 p-1 md:flex" aria-label="Primary navigation">
            {NAV_LINKS.map((item) => {
              const isActive = activeLink === item;
              return (
                <button
                  key={item}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setActiveLink(item)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-card text-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              className="hidden rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:inline-flex"
            >
              Sign in
            </button>
            <Button type="button" variant="primary" size="sm" rounded className="hidden px-4 sm:inline-flex">
              Get started
              <ArrowRight className="ml-1.5 size-3.5" aria-hidden="true" />
            </Button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex size-9 items-center justify-center rounded-full border border-border/80 bg-card/90 text-foreground transition-colors hover:bg-muted md:hidden"
            >
              {mobileOpen ? <X className="size-4" aria-hidden="true" /> : <Menu className="size-4" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile Floating Glass Drawer */}
        {mobileOpen && (
          <div className="mt-3 rounded-3xl border border-border/85 bg-card/90 p-3 shadow-xl backdrop-blur-xl md:hidden">
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((item) => {
                const isActive = activeLink === item;
                return (
                  <button
                    key={item}
                    type="button"
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => {
                      setActiveLink(item);
                      setMobileOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-2xl px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-muted text-foreground'
                        : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground'
                    }`}
                  >
                    <span>{item}</span>
                    {isActive && <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />}
                  </button>
                );
              })}
            </nav>
            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-border/75 pt-3">
              <Button type="button" variant="outline" size="sm" rounded block>
                Sign in
              </Button>
              <Button type="button" variant="primary" size="sm" rounded block>
                Get started
              </Button>
            </div>
          </div>
        )}

        {/* Active Route Context Bar for Preview */}
        <div className="mt-6 flex items-center justify-center">
          <p className="rounded-full border border-border/70 bg-card/70 px-3.5 py-1 text-2xs text-muted-foreground backdrop-blur-sm">
            Active view: <span className="font-semibold text-foreground">{activeLink}</span>
          </p>
        </div>
      </header>
    </div>
  );
};

export default FloatingGlassNavbar;
