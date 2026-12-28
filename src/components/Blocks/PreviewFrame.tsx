import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/utils';
import type { BlockWidth } from './blockTypes';

export type ViewportMode = 'desktop' | 'tablet' | 'mobile';

interface PreviewFrameProps {
  children: React.ReactNode;
  viewport: ViewportMode;
  width: BlockWidth;
  title: string;
  minHeight?: number;
  className?: string;
}

const VIEWPORT_WIDTHS: Record<Exclude<ViewportMode, 'desktop'>, number> = {
  tablet: 768,
  mobile: 375,
};

function syncIframeStyles(targetDoc: Document) {
  const head = targetDoc.head;
  head.querySelectorAll('[data-cloned-style="true"]').forEach((node) => node.remove());

  const sourceNodes = document.head.querySelectorAll('style, link[rel="stylesheet"]');
  sourceNodes.forEach((node) => {
    const clone = node.cloneNode(true) as HTMLElement;
    clone.setAttribute('data-cloned-style', 'true');
    head.appendChild(clone);
  });

  targetDoc.documentElement.className = document.documentElement.className;
  targetDoc.documentElement.style.colorScheme = document.documentElement.style.colorScheme;
  targetDoc.body.className = 'bg-background text-foreground antialiased overflow-x-hidden m-0 p-0';
}

const IframePreview = ({
  children,
  frameWidth,
  title,
  stageClassName,
  minHeight = 260,
}: {
  children: React.ReactNode;
  frameWidth: number;
  title: string;
  stageClassName: string;
  minHeight?: number;
}) => {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [mountNode, setMountNode] = useState<HTMLElement | null>(null);
  const [frameHeight, setFrameHeight] = useState<number>(minHeight);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    const doc = iframe.contentDocument;
    if (!doc) return;

    doc.open();
    doc.write('<!doctype html><html><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /></head><body><div id="block-portal-root"></div></body></html>');
    doc.close();

    syncIframeStyles(doc);

    const root = doc.getElementById('block-portal-root');
    if (root) {
      setMountNode(root);
    }

    const themeObserver = new MutationObserver(() => {
      if (!iframe.contentDocument) return;
      iframe.contentDocument.documentElement.className = document.documentElement.className;
      iframe.contentDocument.documentElement.style.colorScheme = document.documentElement.style.colorScheme;
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style'] });

    const headObserver = new MutationObserver(() => {
      if (!iframe.contentDocument) return;
      syncIframeStyles(iframe.contentDocument);
    });
    headObserver.observe(document.head, { childList: true, subtree: true, characterData: true });

    let resizeObserver: ResizeObserver | null = null;
    if (root && typeof ResizeObserver !== 'undefined') {
      const updateHeight = () => {
        const next = Math.ceil(root.getBoundingClientRect().height);
        setFrameHeight(Math.max(minHeight, Math.min(next + 4, 1400)));
      };
      updateHeight();
      resizeObserver = new ResizeObserver(updateHeight);
      resizeObserver.observe(root);
    }

    return () => {
      themeObserver.disconnect();
      headObserver.disconnect();
      resizeObserver?.disconnect();
    };
  }, [minHeight]);

  return (
    <div className="flex w-full justify-center bg-muted/35 p-3 sm:p-5">
      <div
        className="w-full overflow-hidden rounded-xl border border-border/90 bg-background shadow-md transition-[max-width] duration-200 ease-out"
        style={{ maxWidth: `${frameWidth}px` }}
      >
        <div className="flex items-center justify-between border-b border-border/70 bg-muted/40 px-3 py-1.5 text-[11px] font-medium text-muted-foreground">
          <span className="truncate">{title}</span>
          <span className="shrink-0 tabular-nums">{frameWidth}px</span>
        </div>
        <iframe
          ref={iframeRef}
          title={`${title} responsive preview (${frameWidth}px)`}
          className="block w-full border-0 bg-background"
          style={{ height: `${frameHeight}px` }}
          sandbox="allow-same-origin allow-scripts allow-forms"
        />
        {mountNode ? createPortal(<div className={cn('w-full', stageClassName)}>{children}</div>, mountNode) : null}
      </div>
    </div>
  );
};

export const PreviewFrame: React.FC<PreviewFrameProps> = ({
  children,
  viewport,
  width,
  title,
  minHeight = 240,
  className,
}) => {
  const stageClass = cn(
    'w-full min-w-0 bg-background text-foreground',
    width === 'full' && 'p-0',
    width === 'contained' && 'p-4 sm:p-6 lg:p-8',
    width === 'compact' && 'docs-demo-stage flex min-h-[18rem] items-center justify-center p-5 sm:p-8'
  );

  if (viewport === 'desktop') {
    return (
      <div className={cn(stageClass, className)}>
        {width === 'compact' ? <div className="flex w-full justify-center">{children}</div> : children}
      </div>
    );
  }

  return (
    <IframePreview
      frameWidth={VIEWPORT_WIDTHS[viewport]}
      title={title}
      stageClassName={cn(stageClass, className)}
      minHeight={minHeight}
    >
      {width === 'compact' ? <div className="flex w-full justify-center">{children}</div> : children}
    </IframePreview>
  );
};
