import * as Dialog from '@radix-ui/react-dialog';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { categorizedRoutesComponents } from '@/components/Layout/ComponentsLayout/categorizedRoutesComponents';

const pages = [
  { label: 'Quick start', path: '/get-started', description: 'Install and use Kalki UI' },
  { label: 'Components', path: '/components', description: 'Component catalog' },
  { label: 'Component showcase', path: '/components-showcase', description: 'Live component examples' },
  { label: 'Blocks', path: '/blocks', description: 'Ready-to-use layouts' },
  { label: 'Colors', path: '/colors', description: 'Color tokens and palettes' },
];

const searchablePages = [
  ...pages,
  ...categorizedRoutesComponents.flatMap(({ category, components }) =>
    components.map(({ label, path, description }) => ({
      label,
      path,
      description: [category, description].filter(Boolean).join(' · '),
    }))
  ),
];

export function DocsSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  function changeOpen(next: boolean) {
    setOpen(next);
    if (!next) setQuery('');
  }

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen(true);
      }
    }

    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  const terms = query.toLowerCase().trim().split(/\s+/);
  const results = query.trim()
    ? searchablePages.filter(({ label, path, description }) =>
        terms.every((term) => `${label} ${path} ${description}`.toLowerCase().includes(term))
      ).sort((first, second) =>
        Number(second.label.toLowerCase().startsWith(query.trim().toLowerCase())) -
        Number(first.label.toLowerCase().startsWith(query.trim().toLowerCase()))
      )
    : pages;

  return (
    <Dialog.Root open={open} onOpenChange={changeOpen}>
      <Dialog.Trigger className="docs-search-trigger" aria-label="Search documentation" aria-keyshortcuts="Control+K Meta+K">
        <Search size={16} aria-hidden="true" />
        <span className="hidden lg:inline">Search docs</span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[70] bg-black/50" />
        <Dialog.Content className="docs-search-dialog" aria-describedby={undefined}>
          <Dialog.Title className="sr-only">Search documentation</Dialog.Title>
          <div className="flex items-center gap-3 border-b border-border px-4 py-2">
            <Search size={18} className="shrink-0 text-muted-foreground" aria-hidden="true" />
            <input
              className="min-w-0 flex-1 bg-transparent py-2 text-sm outline-none"
              type="search"
              aria-label="Search documentation"
              placeholder="Search pages and components"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <Dialog.Close className="docs-icon shrink-0" aria-label="Close search"><X size={17} /></Dialog.Close>
          </div>
          <p role="status" className="sr-only">{results.length} results</p>
          <ul className="max-h-[min(55vh,24rem)] overflow-y-auto p-2">
            {results.map(({ label, path, description }) => (
              <li key={path}>
                <Dialog.Close asChild>
                  <Link to={path} className="docs-search-result">
                    <span className="min-w-0">
                      <span className="block text-sm font-medium">{label}</span>
                      <span className="block truncate text-xs text-muted-foreground">{description}</span>
                    </span>
                    <ArrowUpRight size={15} className="shrink-0 text-muted-foreground" aria-hidden="true" />
                  </Link>
                </Dialog.Close>
              </li>
            ))}
          </ul>
          {results.length === 0 && <p className="px-4 pb-5 text-sm text-muted-foreground">No matching pages.</p>}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
