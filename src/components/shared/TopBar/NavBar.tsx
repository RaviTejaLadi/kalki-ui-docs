import { useEffect, useState } from 'react';
import { Github, Menu } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/schadcn/sheet';
import Logo from './Logo';
import { DocsSearch } from './DocsSearch';
import { ThemeToggle } from './ThemeToggle';

const menu = [
  { title: 'Get started', url: '/get-started' },
  { title: 'Components', url: '/components' },
  { title: 'Showcase', url: '/components-showcase' },
  { title: 'Blocks', url: '/blocks' },
  { title: 'Ecosystem', url: '/ecosystem' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      data-scrolled={scrolled ? 'true' : 'false'}
      className="docs-header border-b border-border/80"
    >
      <div className="docs-width flex h-14 items-center gap-4 lg:gap-7">
        <div className="flex shrink-0 items-center gap-2">
          <Link to="/" className="group shrink-0 rounded-md" aria-label="Kalki UI home">
            <Logo />
          </Link>
          <span className="hidden rounded-full border border-border/80 bg-muted/70 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-muted-foreground sm:inline-flex">
            v3.3
          </span>
        </div>
        <nav aria-label="Main navigation" className="hidden items-center gap-0.5 md:flex">
          {menu.map(({ title, url }) => (
            <NavLink key={url} to={url} className="docs-nav-link">
              {title}
            </NavLink>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1.5">
          <DocsSearch />
          <ThemeToggle />
          <a
            className="docs-icon"
            href="https://github.com/RaviTejaLadi/kalki-ui"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Kalki UI on GitHub"
            title="GitHub"
          >
            <Github size={17} aria-hidden="true" />
          </a>
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <button type="button" className="docs-icon" aria-label="Open main menu">
                  <Menu size={18} aria-hidden="true" />
                </button>
              </SheetTrigger>
              <SheetContent className="w-[min(100vw,20rem)]">
                <SheetHeader>
                  <SheetTitle>Navigation</SheetTitle>
                </SheetHeader>
                <nav aria-label="Mobile main navigation" className="mt-5 grid gap-1">
                  {menu.map(({ title, url }) => (
                    <SheetClose key={url} asChild>
                      <NavLink to={url} className="docs-nav-link">
                        {title}
                      </NavLink>
                    </SheetClose>
                  ))}
                  <a
                    className="docs-nav-link"
                    href="https://github.com/RaviTejaLadi/kalki-ui"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
