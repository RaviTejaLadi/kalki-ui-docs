import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { Check, Code2, Copy, Eye, Hash, Maximize2, Monitor, Smartphone, Tablet, X } from 'lucide-react';
import { Badge } from 'kalki-ui';
import { useToast } from 'kalki-ui-toast';
import { cn } from '@/utils';
import { SyntaxHighlighter } from '@/components/shared/SyntaxHighLighter/SyntaxHighLighter';
import type { BlockEntry } from './blockTypes';
import { PreviewFrame, type ViewportMode } from './PreviewFrame';

interface BlockShowcaseCardProps {
  block: BlockEntry;
  categoryLabel: string;
  highlighted?: boolean;
}

const VIEWPORT_OPTIONS: Array<{ id: ViewportMode; label: string; width: string; Icon: typeof Monitor }> = [
  { id: 'desktop', label: 'Desktop preview', width: '100%', Icon: Monitor },
  { id: 'tablet', label: 'Tablet preview', width: '768px', Icon: Tablet },
  { id: 'mobile', label: 'Mobile preview', width: '375px', Icon: Smartphone },
];

export const BlockShowcaseCard: React.FC<BlockShowcaseCardProps> = ({
  block,
  categoryLabel,
  highlighted = false,
}) => {
  const [activeTab, setActiveTab] = useState<'preview' | 'code'>('preview');
  const [viewport, setViewport] = useState<ViewportMode>('desktop');
  const [modalViewport, setModalViewport] = useState<ViewportMode>('desktop');
  const [copied, setCopied] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [isFullscreenOpen, setIsFullscreenOpen] = useState(false);

  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const linkTimerRef = useRef<number | null>(null);
  const previewTabRef = useRef<HTMLButtonElement | null>(null);
  const codeTabRef = useRef<HTMLButtonElement | null>(null);

  const { addToast } = useToast();
  const baseId = useId();
  const previewTabId = `${baseId}-preview-tab`;
  const codeTabId = `${baseId}-code-tab`;
  const previewPanelId = `${baseId}-preview-panel`;
  const codePanelId = `${baseId}-code-panel`;
  const dialogTitleId = `${baseId}-dialog-title`;

  const Component = block.component;
  const formattedNumber = String(block.number).padStart(2, '0');

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      if (linkTimerRef.current !== null) window.clearTimeout(linkTimerRef.current);
    };
  }, []);

  const openFullscreen = useCallback(() => {
    setModalViewport(viewport);
    setIsFullscreenOpen(true);
    const dialog = dialogRef.current;
    if (dialog && typeof dialog.showModal === 'function' && !dialog.open) {
      dialog.showModal();
    }
  }, [viewport]);

  const closeFullscreen = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
    setIsFullscreenOpen(false);
  }, []);

  const handleCopyCode = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(block.code.trim());
      setCopied(true);
      setStatusMessage(`Copied ${block.title} source code`);
      addToast({ message: `Copied "${block.title}" TSX`, variant: 'default' });
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setStatusMessage('Copy failed. Switch to the Code tab to select manually.');
    }
  }, [addToast, block.code, block.title]);

  const handleCopyAnchor = useCallback(async () => {
    const url = `${window.location.origin}${window.location.pathname}#${block.id}`;
    try {
      await navigator.clipboard.writeText(url);
      setLinkCopied(true);
      setStatusMessage(`Copied link to ${block.title}`);
      if (linkTimerRef.current !== null) window.clearTimeout(linkTimerRef.current);
      linkTimerRef.current = window.setTimeout(() => setLinkCopied(false), 1800);
    } catch {
      setStatusMessage('Unable to copy anchor link.');
    }
  }, [block.id, block.title]);

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft' || event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      if (event.key === 'Home') {
        setActiveTab('preview');
        previewTabRef.current?.focus();
      } else if (event.key === 'End') {
        setActiveTab('code');
        codeTabRef.current?.focus();
      } else {
        const next = activeTab === 'preview' ? 'code' : 'preview';
        setActiveTab(next);
        (next === 'preview' ? previewTabRef.current : codeTabRef.current)?.focus();
      }
    }
  };

  return (
    <article
      id={block.id}
      className={cn(
        'scroll-mt-24 overflow-hidden rounded-2xl border border-border/85 bg-card shadow-[var(--docs-shadow-card)] transition-shadow duration-200',
        highlighted && 'ring-2 ring-[var(--docs-accent)] ring-offset-2 ring-offset-background'
      )}
    >
      {/* Window Header Toolbar */}
      <div className="flex flex-col gap-3 border-b border-border/80 bg-card/95 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <div className="hidden items-center gap-1.5 pr-1 sm:flex" aria-hidden="true">
              <span className="docs-window-dot bg-[#ff5f57]/90" />
              <span className="docs-window-dot bg-[#febc2e]/90" />
              <span className="docs-window-dot bg-[#28c840]/90" />
            </div>
            <span className="inline-flex items-center rounded-md border border-border/80 bg-muted/70 px-1.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-muted-foreground">
              #{formattedNumber}
            </span>
            <h3 className="truncate text-[14px] font-semibold tracking-[-0.015em] text-foreground">
              {block.title}
            </h3>
            <Badge variant="outline" size="sm" pill className="text-[11px] font-medium">
              {block.variant}
            </Badge>
            <span className="hidden max-w-[13rem] truncate rounded-md border border-border/70 bg-background/70 px-2 py-0.5 font-mono text-[10px] text-muted-foreground xl:inline-flex">
              blocks/{block.id}
            </span>
            <button
              type="button"
              onClick={() => {
                handleCopyAnchor().catch(() => undefined);
              }}
              className="inline-flex h-6 w-6 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              aria-label={`Copy direct link to ${block.title}`}
              title={linkCopied ? 'Link copied' : 'Copy direct link'}
            >
              {linkCopied ? <Check className="size-3.5 text-success" aria-hidden="true" /> : <Hash className="size-3.5" aria-hidden="true" />}
            </button>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">{block.description}</p>
        </div>

        {/* Right Controls Toolbar */}
        <div
          role="toolbar"
          aria-label={`${block.title} preview controls`}
          className="flex shrink-0 flex-wrap items-center gap-2"
        >
          {/* Preview / Code Segmented Switch */}
          <div
            role="tablist"
            aria-label="View mode"
            className="inline-flex items-center rounded-lg border border-border/80 bg-muted/65 p-0.5"
          >
            <button
              ref={previewTabRef}
              id={previewTabId}
              type="button"
              role="tab"
              aria-selected={activeTab === 'preview'}
              tabIndex={activeTab === 'preview' ? 0 : -1}
              onClick={() => setActiveTab('preview')}
              onKeyDown={handleTabKeyDown}
              className={cn(
                'inline-flex min-h-[26px] items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition-colors',
                activeTab === 'preview'
                  ? 'bg-card text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <Eye className="size-3.5" aria-hidden="true" />
              <span>Preview</span>
            </button>
            <button
              ref={codeTabRef}
              id={codeTabId}
              type="button"
              role="tab"
              aria-selected={activeTab === 'code'}
              tabIndex={activeTab === 'code' ? 0 : -1}
              onClick={() => setActiveTab('code')}
              onKeyDown={handleTabKeyDown}
              className={cn(
                'inline-flex min-h-[26px] items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition-colors',
                activeTab === 'code'
                  ? 'bg-card text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <Code2 className="size-3.5" aria-hidden="true" />
              <span>Code</span>
            </button>
          </div>

          {activeTab === 'preview' && (
            <>
              <span role="separator" aria-orientation="vertical" className="hidden h-5 border-l border-border sm:block" />
              <div
                role="group"
                aria-label="Viewport size"
                className="inline-flex items-center rounded-lg border border-border/80 bg-muted/65 p-0.5"
              >
                {VIEWPORT_OPTIONS.map(({ id, label, Icon }) => {
                  const isActive = viewport === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-label={label}
                      aria-pressed={isActive}
                      title={label}
                      onClick={() => setViewport(id)}
                      className={cn(
                        'inline-flex min-h-[26px] min-w-[26px] items-center justify-center rounded-md px-1.5 transition-colors',
                        isActive
                          ? 'bg-card text-[var(--docs-accent)] shadow-sm'
                          : 'text-muted-foreground hover:text-foreground'
                      )}
                    >
                      <Icon className="size-3.5" aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
            </>
          )}

          <span role="separator" aria-orientation="vertical" className="hidden h-5 border-l border-border sm:block" />

          <div role="group" aria-label="Actions" className="inline-flex items-center gap-1">
            <button
              type="button"
              onClick={() => {
                handleCopyCode().catch(() => undefined);
              }}
              aria-label={`Copy ${block.title} TSX code`}
              title={copied ? 'Copied!' : 'Copy TSX'}
              className="inline-flex min-h-[30px] items-center gap-1.5 rounded-lg border border-border/80 bg-card px-2.5 text-xs font-medium text-foreground shadow-sm transition-colors hover:bg-muted"
            >
              {copied ? (
                <Check className="size-3.5 text-success" aria-hidden="true" />
              ) : (
                <Copy className="size-3.5" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy'}</span>
            </button>
            <button
              type="button"
              onClick={openFullscreen}
              aria-label={`Expand ${block.title} fullscreen`}
              title="Fullscreen preview"
              className="inline-flex min-h-[30px] min-w-[30px] items-center justify-center rounded-lg border border-border/80 bg-card text-muted-foreground shadow-sm transition-colors hover:bg-muted hover:text-foreground"
            >
              <Maximize2 className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Live region for toolbar actions */}
      <p role="status" className="sr-only">
        {statusMessage}
      </p>

      {/* Preview Panel */}
      <div
        id={previewPanelId}
        role="tabpanel"
        aria-labelledby={previewTabId}
        hidden={activeTab !== 'preview'}
        className="w-full overflow-x-auto"
      >
        <PreviewFrame viewport={viewport} width={block.width} title={block.title}>
          <Component />
        </PreviewFrame>
      </div>

      {/* Code Panel (lazy mounted when opened so pages stay snappy) */}
      <div
        id={codePanelId}
        role="tabpanel"
        aria-labelledby={codeTabId}
        hidden={activeTab !== 'code'}
      >
        {activeTab === 'code' && (
          <div className="max-h-[34rem] overflow-auto p-3 sm:p-4">
            <SyntaxHighlighter code={block.code} language="tsx" lineNumbers />
          </div>
        )}
      </div>

      {/* Fullscreen Native Dialog Modal */}
      <dialog
        ref={dialogRef}
        aria-labelledby={dialogTitleId}
        onClose={() => setIsFullscreenOpen(false)}
        onClick={(event) => {
          if (event.target === dialogRef.current) closeFullscreen();
        }}
        className="m-auto h-[min(94dvh,100%)] w-[min(96vw,96rem)] max-w-none overflow-hidden rounded-2xl border border-border bg-card p-0 text-foreground shadow-2xl backdrop:bg-black/55 backdrop:backdrop-blur-sm"
      >
        {isFullscreenOpen && (
          <div className="flex h-full flex-col">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/80 bg-card px-4 py-3 sm:px-5">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-muted-foreground">
                    #{formattedNumber}
                  </span>
                  <h2 id={dialogTitleId} className="truncate text-sm font-semibold">
                    {block.title}
                  </h2>
                  <Badge variant="outline" size="sm" pill>
                    {categoryLabel}
                  </Badge>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div
                  role="group"
                  aria-label="Fullscreen viewport size"
                  className="inline-flex items-center rounded-lg border border-border/80 bg-muted/65 p-0.5"
                >
                  {VIEWPORT_OPTIONS.map(({ id, label, Icon }) => (
                    <button
                      key={id}
                      type="button"
                      aria-label={label}
                      aria-pressed={modalViewport === id}
                      title={label}
                      onClick={() => setModalViewport(id)}
                      className={cn(
                        'inline-flex min-h-[28px] min-w-[28px] items-center justify-center rounded-md px-1.5 transition-colors',
                        modalViewport === id
                          ? 'bg-card text-[var(--docs-accent)] shadow-sm'
                          : 'text-muted-foreground hover:text-foreground'
                      )}
                    >
                      <Icon className="size-3.5" aria-hidden="true" />
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    handleCopyCode().catch(() => undefined);
                  }}
                  className="inline-flex min-h-[30px] items-center gap-1.5 rounded-lg border border-border/80 bg-card px-2.5 text-xs font-medium hover:bg-muted"
                >
                  {copied ? <Check className="size-3.5 text-success" aria-hidden="true" /> : <Copy className="size-3.5" aria-hidden="true" />}
                  <span>{copied ? 'Copied' : 'Copy TSX'}</span>
                </button>
                <button
                  type="button"
                  onClick={closeFullscreen}
                  aria-label="Close fullscreen preview"
                  className="inline-flex min-h-[30px] min-w-[30px] items-center justify-center rounded-lg border border-border/80 bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="min-h-0 flex-1 overflow-auto bg-background">
              <PreviewFrame viewport={modalViewport} width={block.width} title={block.title} minHeight={480}>
                <Component />
              </PreviewFrame>
            </div>
          </div>
        )}
      </dialog>
    </article>
  );
};
