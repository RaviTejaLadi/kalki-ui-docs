import { useState, type KeyboardEvent } from 'react';
import { Badge, Button } from 'kalki-ui';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Building2,
  ChevronDown,
  Code2,
  Compass,
  Cpu,
  Globe2,
  Menu,
  ShieldCheck,
  Sparkles,
  Workflow,
  X,
} from 'lucide-react';

type MenuKey = 'products' | 'solutions' | 'resources';

interface MenuItem {
  title: string;
  description: string;
  icon: typeof Cpu;
  accent: string;
}

const MEGA_MENUS: Record<
  MenuKey,
  {
    label: string;
    items: MenuItem[];
    featured: { badge: string; title: string; copy: string; cta: string };
  }
> = {
  products: {
    label: 'Products',
    items: [
      {
        title: 'Core Runtime',
        description: 'Zero-config edge compute with instant regional failover.',
        icon: Cpu,
        accent: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
      },
      {
        title: 'Flow Pipelines',
        description: 'Visual workflow orchestration for CI/CD and release approvals.',
        icon: Workflow,
        accent: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400',
      },
      {
        title: 'Telemetry Hub',
        description: 'Live traces, latency histograms, and anomaly digests.',
        icon: BarChart3,
        accent: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
      },
      {
        title: 'Access Guard',
        description: 'Enterprise SSO, SCIM provisioning, and audit trails.',
        icon: ShieldCheck,
        accent: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
      },
    ],
    featured: {
      badge: 'New Release',
      title: 'Adaptive Edge 3.2',
      copy: 'Cut cold starts by 62% with automatic region affinity and live traffic mirroring.',
      cta: 'Explore release',
    },
  },
  solutions: {
    label: 'Solutions',
    items: [
      {
        title: 'Enterprise SaaS',
        description: 'Multi-tenant isolation, SOC 2 controls, and custom SLAs.',
        icon: Building2,
        accent: 'bg-violet-500/10 text-violet-600 dark:text-violet-400',
      },
      {
        title: 'Global Commerce',
        description: 'Low-latency checkout caching across 112 edge nodes.',
        icon: Globe2,
        accent: 'bg-sky-500/10 text-sky-600 dark:text-sky-400',
      },
      {
        title: 'Developer Platforms',
        description: 'Embeddable SDKs and self-serve preview environments.',
        icon: Code2,
        accent: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
      },
      {
        title: 'Design Operations',
        description: 'Versioned token pipelines bridging Figma and production.',
        icon: Compass,
        accent: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
      },
    ],
    featured: {
      badge: 'Case Study',
      title: 'How Meridian scaled 8×',
      copy: 'See how a 45-engineer team cut release regressions in half across four continents.',
      cta: 'Read case study',
    },
  },
  resources: {
    label: 'Resources',
    items: [
      {
        title: 'Documentation',
        description: 'Step-by-step guides, API references, and live sandboxes.',
        icon: BookOpen,
        accent: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
      },
      {
        title: 'Changelog',
        description: 'Weekly release notes covering features and bug fixes.',
        icon: Sparkles,
        accent: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
      },
      {
        title: 'Architecture Guides',
        description: 'Reference blueprints for HA deployments and caching.',
        icon: Workflow,
        accent: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400',
      },
      {
        title: 'System Status',
        description: 'Real-time regional uptime and maintenance windows.',
        icon: ShieldCheck,
        accent: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
      },
    ],
    featured: {
      badge: 'Live Workshop',
      title: 'Design Tokens at Scale',
      copy: 'Join our principal engineers for a hands-on session migrating legacy themes.',
      cta: 'Save a seat',
    },
  },
};

const MegaMenuHeader = () => {
  const [openMenu, setOpenMenu] = useState<MenuKey | null>('products');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<MenuKey | null>('products');

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Escape') {
      setOpenMenu(null);
      setMobileOpen(false);
    }
  };

  const toggleMenu = (key: MenuKey) => {
    setOpenMenu((prev) => (prev === key ? null : key));
  };

  const activeData = openMenu ? MEGA_MENUS[openMenu] : null;

  return (
    <div className="bg-background text-foreground" onKeyDown={handleKeyDown}>
      <header className="relative border-b border-border bg-card">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Brand + Triggers */}
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setOpenMenu(null)}
              className="inline-flex shrink-0 items-center gap-2 text-sm font-bold tracking-[-0.02em] text-foreground"
            >
              <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
                <Sparkles className="size-4" aria-hidden="true" />
              </span>
              <span>Northstar</span>
            </button>

            <nav className="hidden items-center gap-1 md:flex" aria-label="Primary mega menu">
              {(Object.keys(MEGA_MENUS) as MenuKey[]).map((key) => {
                const isOpen = openMenu === key;
                return (
                  <button
                    key={key}
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleMenu(key)}
                    className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                      isOpen
                        ? 'bg-muted text-foreground'
                        : 'text-muted-foreground hover:bg-muted/70 hover:text-foreground'
                    }`}
                  >
                    <span>{MEGA_MENUS[key].label}</span>
                    <ChevronDown
                      className={`size-3.5 transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => setOpenMenu(null)}
                className="rounded-lg px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted/70 hover:text-foreground"
              >
                Pricing
              </button>
            </nav>
          </div>

          {/* Right CTAs */}
          <div className="flex shrink-0 items-center gap-2">
            <Button type="button" variant="ghost" size="sm" className="hidden sm:inline-flex">
              Contact sales
            </Button>
            <Button type="button" variant="primary" size="sm" rounded className="hidden px-4 sm:inline-flex">
              Start free
            </Button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className="inline-flex size-9 items-center justify-center rounded-lg border border-border bg-background text-foreground md:hidden"
            >
              {mobileOpen ? <X className="size-4" aria-hidden="true" /> : <Menu className="size-4" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Desktop Multi-Column Mega-Menu Panel */}
        {activeData && (
          <div className="hidden border-t border-border bg-card shadow-lg md:block">
            <div className="mx-auto grid max-w-6xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12 lg:px-8">
              <div className="grid gap-2 sm:grid-cols-2 lg:col-span-8">
                {activeData.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => setOpenMenu(null)}
                      className="group flex items-start gap-3 rounded-xl border border-transparent p-3 text-left transition-colors hover:border-border/80 hover:bg-muted/50"
                    >
                      <span className={`mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg ${item.accent}`}>
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold text-foreground">{item.title}</span>
                        <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
                          {item.description}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-border/80 bg-muted/40 p-5 lg:col-span-4">
                <div>
                  <Badge variant="primary" size="sm" pill>
                    {activeData.featured.badge}
                  </Badge>
                  <h3 className="mt-3 text-md font-semibold tracking-[-0.02em] text-foreground">
                    {activeData.featured.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{activeData.featured.copy}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpenMenu(null)}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                >
                  {activeData.featured.cta}
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Mobile Accordion Drawer */}
        {mobileOpen && (
          <div className="border-t border-border bg-card px-4 py-4 md:hidden">
            <div className="space-y-2">
              {(Object.keys(MEGA_MENUS) as MenuKey[]).map((key) => {
                const isExpanded = mobileExpanded === key;
                return (
                  <div key={key} className="rounded-xl border border-border/75 bg-background/60">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => setMobileExpanded(isExpanded ? null : key)}
                      className="flex w-full items-center justify-between px-3.5 py-2.5 text-sm font-medium text-foreground"
                    >
                      <span>{MEGA_MENUS[key].label}</span>
                      <ChevronDown
                        className={`size-4 text-muted-foreground transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                    {isExpanded && (
                      <div className="space-y-1 border-t border-border/70 p-2">
                        {MEGA_MENUS[key].items.map((item) => {
                          const Icon = item.icon;
                          return (
                            <button
                              key={item.title}
                              type="button"
                              onClick={() => setMobileOpen(false)}
                              className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs hover:bg-muted"
                            >
                              <span className={`flex size-7 shrink-0 items-center justify-center rounded-md ${item.accent}`}>
                                <Icon className="size-3.5" aria-hidden="true" />
                              </span>
                              <span className="font-medium text-foreground">{item.title}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Button type="button" variant="outline" size="sm" block>
                Sales
              </Button>
              <Button type="button" variant="primary" size="sm" block>
                Start free
              </Button>
            </div>
          </div>
        )}
      </header>

      {!openMenu && (
        <div className="mx-auto max-w-6xl px-4 py-8 text-center text-xs text-muted-foreground sm:px-6 lg:px-8">
          Select <span className="font-medium text-foreground">Products</span>,{' '}
          <span className="font-medium text-foreground">Solutions</span>, or{' '}
          <span className="font-medium text-foreground">Resources</span> above to open the multi-column dropdown panel.
        </div>
      )}
    </div>
  );
};

export default MegaMenuHeader;
