import * as Dialog from '@radix-ui/react-dialog';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { useEffect, useMemo, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { categorizedRoutesComponents } from '@/components/Layout/ComponentsLayout/categorizedRoutesComponents';
import { categorizedBlocksRoutesData } from '@/components/Layout/BlocksLayout/categorizedBlocksRoutes';
import { blocksCatalog } from '@/components/Layout/BlocksLayout/blocksCatalog';

const pages = [
  { label: 'Quick start', path: '/get-started', description: 'Install and use Kalki UI' },
  { label: 'Components', path: '/components', description: 'Component catalog' },
  { label: 'Component showcase', path: '/components-showcase', description: 'Live component examples' },
  { label: 'Blocks (100)', path: '/blocks', description: '100 unique ready-to-use UI blocks' },
];

const searchablePages = [
  ...pages,
  ...categorizedBlocksRoutesData.map(({ category, path, description, count }) => ({
    label: category,
    path,
    description: `Blocks (${count}) · ${description}`,
  })),
  ...blocksCatalog.map(({ title, category, categoryPath, id, description, number }) => ({
    label: `#${String(number).padStart(2, '0')} ${title}`,
    path: `${categoryPath}#${id}`,
    description: `${category} · ${description}`,
  })),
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
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate();

  function changeOpen(next: boolean) {
    setOpen(next);
    if (!next) {
      setQuery('');
      setActiveIndex(0);
    }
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

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return pages;
    const terms = trimmed.split(/\s+/);
    return searchablePages
      .filter(({ label, path, description }) =>
        terms.every((term) => `${label} ${path} ${description}`.toLowerCase().includes(term))
      )
      .sort(
        (first, second) =>
          Number(second.label.toLowerCase().startsWith(trimmed)) - Number(first.label.toLowerCase().startsWith(trimmed))
      );
  }, [query]);

  const clampedIndex = results.length > 0 ? Math.min(activeIndex, results.length - 1) : -1;

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (!results.length) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % results.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
    } else if (event.key === 'Enter' && clampedIndex >= 0) {
      event.preventDefault();
      const target = results[clampedIndex];
      changeOpen(false);
      navigate(target.path);
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={changeOpen}>
      <Dialog.Trigger
        className="docs-search-trigger"
        aria-label="Search documentation"
        aria-keyshortcuts="Control+K Meta+K"
      >
        <Search size={14} aria-hidden="true" />
        <span className="hidden lg:inline">Search</span>
        <kbd className="docs-kbd hidden lg:inline-flex" aria-hidden="true">
          ⌘K
        </kbd>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[70] bg-black/30 backdrop-blur-sm" />
        <Dialog.Content className="docs-search-dialog" aria-describedby={undefined}>
          <Dialog.Title className="sr-only">Search documentation</Dialog.Title>
          <div className="flex items-center gap-3 border-b border-border/80 px-4 py-2.5">
            <Search size={18} className="shrink-0 text-muted-foreground" aria-hidden="true" />
            <input
              autoFocus
              className="min-w-0 flex-1 bg-transparent py-1.5 text-[15px] tracking-[-0.01em] outline-none placeholder:text-muted-foreground"
              type="search"
              aria-label="Search documentation"
              placeholder="Search components and docs…"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActiveIndex(0);
              }}
              onKeyDown={handleKeyDown}
            />
            <Dialog.Close className="docs-icon shrink-0" aria-label="Close search">
              <X size={16} />
            </Dialog.Close>
          </div>
          <p role="status" className="sr-only">
            {results.length} results
          </p>
          <ul className="max-h-[min(55vh,24rem)] overflow-y-auto p-2" role="listbox">
            {results.map(({ label, path, description }, index) => (
              <li key={path} role="option" aria-selected={index === clampedIndex}>
                <button
                  type="button"
                  data-active={index === clampedIndex}
                  className="docs-search-result w-full text-left"
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => {
                    changeOpen(false);
                    navigate(path);
                  }}
                >
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] font-medium">{label}</span>
                    <span className="docs-search-desc block truncate text-xs text-muted-foreground">{description}</span>
                  </span>
                  <ArrowUpRight
                    size={14}
                    className="docs-search-arrow shrink-0 text-muted-foreground"
                    aria-hidden="true"
                  />
                </button>
              </li>
            ))}
          </ul>
          {results.length === 0 && (
            <p className="px-4 pb-6 pt-3 text-center text-sm text-muted-foreground">
              No matching pages for &ldquo;{query}&rdquo;.
            </p>
          )}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/75 bg-muted/40 px-4 py-2 text-[11px] text-muted-foreground">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1">
                <kbd className="docs-kbd">↑</kbd>
                <kbd className="docs-kbd">↓</kbd>
                Navigate
              </span>
              <span className="inline-flex items-center gap-1">
                <kbd className="docs-kbd">↵</kbd>
                Open
              </span>
              <span className="inline-flex items-center gap-1">
                <kbd className="docs-kbd">esc</kbd>
                Close
              </span>
            </div>
            <span className="tabular-nums">{results.length} {results.length === 1 ? 'result' : 'results'}</span>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
