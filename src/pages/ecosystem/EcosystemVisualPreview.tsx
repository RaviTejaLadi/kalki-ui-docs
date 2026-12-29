import React, { useState } from 'react';
import {
  Bell,
  Bookmark,
  Check,
  CheckCircle2,
  Clipboard,
  Code2,
  Eye,
  Heart,
  Image as ImageIcon,
  Layers,
  Maximize2,
  Minus,
  Plus,
  RotateCw,
  Search,
  Settings,
  Shield,
  Sparkles,
  Star,
  Zap,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { cn } from '@/utils';

const ALPINE_IMG = 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80';

interface EcosystemVisualPreviewProps {
  slug: string;
  accent: string;
  large?: boolean;
  className?: string;
}

const ChromeShell: React.FC<{
  label: string;
  accent: string;
  large?: boolean;
  children: React.ReactNode;
  className?: string;
}> = ({ label, accent, large = false, children, className }) => (
  <div
    className={cn(
      'docs-demo-stage-dots relative flex w-full flex-col overflow-hidden',
      large ? 'min-h-[18rem] rounded-2xl border border-border/85 shadow-[var(--docs-shadow-card)]' : 'h-48 border-b border-border/75',
      className
    )}
  >
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{
        background: `radial-gradient(ellipse 80% 70% at 50% 0%, ${accent}22, transparent 70%)`,
      }}
    />
    <div className="relative z-10 flex items-center justify-between border-b border-border/60 bg-card/65 px-3 py-2 backdrop-blur-md">
      <div className="flex items-center gap-1.5" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-[#ff5f57]/90" />
        <span className="h-2 w-2 rounded-full bg-[#febc2e]/90" />
        <span className="h-2 w-2 rounded-full bg-[#28c840]/90" />
      </div>
      <span className="rounded-md border border-border/70 bg-background/70 px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
        {label}
      </span>
      <span className="h-2 w-6" aria-hidden="true" />
    </div>
    <div className={cn('relative z-10 flex flex-1 items-center justify-center', large ? 'p-6 sm:p-8' : 'p-4')}>
      {children}
    </div>
  </div>
);

const HooksPreview: React.FC<{ large?: boolean; accent: string }> = ({ large, accent }) => {
  const [count, setCount] = useState(4);
  const [copied, setCopied] = useState(false);
  return (
    <ChromeShell label="useCounter · useClipboard" accent={accent} large={large}>
      <div className={cn('w-full space-y-2.5 rounded-xl border border-border/85 bg-card/95 p-3.5 shadow-lg', large ? 'max-w-sm p-5' : 'max-w-[235px]')}>
        <div className="flex items-center justify-between font-mono text-[10px] text-muted-foreground">
          <span>const [n, inc] = useCounter()</span>
          <span className="rounded-full bg-blue-500/15 px-1.5 py-0.5 text-blue-600 dark:text-blue-300">live</span>
        </div>
        <div className="flex items-center justify-between gap-2 rounded-lg border border-border bg-muted/45 px-3 py-2">
          <button
            type="button"
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); setCount((c) => Math.max(0, c - 1)); }}
            aria-label="Decrement preview counter"
            className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-md border border-border bg-card hover:bg-muted"
          >
            <Minus className="size-3" aria-hidden="true" />
          </button>
          <span className="font-mono text-lg font-bold tabular-nums text-foreground">{count}</span>
          <button
            type="button"
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); setCount((c) => c + 1); }}
            aria-label="Increment preview counter"
            className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-md bg-blue-500 text-white hover:bg-blue-600"
          >
            <Plus className="size-3" aria-hidden="true" />
          </button>
        </div>
        <button
          type="button"
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); setCopied(true); window.setTimeout(() => setCopied(false), 1200); }}
          className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-border bg-card py-1.5 text-[11px] font-medium text-foreground hover:bg-muted"
        >
          {copied ? <Check className="size-3 text-emerald-500" aria-hidden="true" /> : <Clipboard className="size-3" aria-hidden="true" />}
          {copied ? 'Copied state!' : 'Test useClipboard'}
        </button>
      </div>
    </ChromeShell>
  );
};

const ToastPreview: React.FC<{ large?: boolean; accent: string }> = ({ large, accent }) => {
  const [pulse, setPulse] = useState(0);
  const toasts = [
    { title: 'Changes saved', sub: 'Synced to cloud', icon: CheckCircle2, color: 'text-emerald-500' },
    { title: 'Uploading 4 assets', sub: '68% complete', icon: Sparkles, color: 'text-blue-500' },
    { title: 'New comment', sub: '@maya mentioned you', icon: Bell, color: 'text-amber-500' },
  ];
  return (
    <ChromeShell label="toast.promise()" accent={accent} large={large}>
      <div className={cn('relative w-full space-y-2', large ? 'max-w-sm' : 'max-w-[230px]')}>
        {toasts.slice(0, large ? 3 : 2).map((t, i) => {
          const Icon = t.icon;
          const active = i === pulse % (large ? 3 : 2);
          return (
            <div
              key={t.title}
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); setPulse((p) => p + 1); }}
              className={cn(
                'flex cursor-pointer items-center gap-2.5 rounded-xl border bg-card/95 px-3 py-2.5 shadow-lg transition-all duration-200',
                active ? 'border-emerald-500/45 scale-[1.02]' : 'border-border/80 opacity-85'
              )}
            >
              <Icon className={cn('size-4 shrink-0', t.color)} aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold text-foreground">{t.title}</p>
                <p className="truncate text-[10px] text-muted-foreground">{t.sub}</p>
              </div>
              <span className="text-[9px] font-mono text-muted-foreground">now</span>
            </div>
          );
        })}
      </div>
    </ChromeShell>
  );
};

const ImageViewerPreview: React.FC<{ large?: boolean; accent: string }> = ({ large, accent }) => {
  const [zoom, setZoom] = useState(1);
  return (
    <ChromeShell label="zoom · pan · rotate" accent={accent} large={large}>
      <div className={cn('relative w-full overflow-hidden rounded-xl border border-border/85 bg-slate-950 shadow-lg', large ? 'max-w-md h-48' : 'max-w-[240px] h-32')}>
        <img
          src={ALPINE_IMG}
          alt="Interactive viewer preview"
          className="h-full w-full object-cover transition-transform duration-300 ease-out"
          style={{ transform: `scale(${zoom})` }}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-2 flex justify-center">
          <div className="pointer-events-auto flex items-center gap-1 rounded-full border border-white/15 bg-black/65 px-2 py-1 text-white backdrop-blur-md">
            <button type="button" onClick={(e) => { e.preventDefault(); e.stopPropagation(); setZoom((z) => Math.max(1, Number((z - 0.35).toFixed(2)))); }} aria-label="Zoom out" className="cursor-pointer rounded-full p-1 hover:bg-white/15"><ZoomOut className="size-3" aria-hidden="true" /></button>
            <span className="px-1 font-mono text-[9px] tabular-nums">{Math.round(zoom * 100)}%</span>
            <button type="button" onClick={(e) => { e.preventDefault(); e.stopPropagation(); setZoom((z) => Math.min(2.4, Number((z + 0.35).toFixed(2)))); }} aria-label="Zoom in" className="cursor-pointer rounded-full p-1 hover:bg-white/15"><ZoomIn className="size-3" aria-hidden="true" /></button>
            <RotateCw className="mx-0.5 size-3 opacity-80" aria-hidden="true" />
            <Maximize2 className="mx-0.5 size-3 opacity-80" aria-hidden="true" />
          </div>
        </div>
      </div>
    </ChromeShell>
  );
};

const IconsPreview: React.FC<{ large?: boolean; accent: string }> = ({ large, accent }) => {
  const icons = [Search, Sparkles, Layers, Heart, Star, Bookmark, Shield, Zap, Code2, Eye, Settings, ImageIcon];
  return (
    <ChromeShell label="react-ui-essentials-icons" accent={accent} large={large}>
      <div className={cn('grid grid-cols-4 gap-2', large ? 'max-w-xs gap-3' : 'max-w-[210px]')}>
        {icons.map((Icon, i) => (
          <div
            key={i}
            className={cn(
              'flex items-center justify-center rounded-xl border border-border/80 bg-card/90 text-foreground shadow-sm transition-all duration-150 group-hover:border-amber-500/35',
              large ? 'h-12 w-12' : 'h-9 w-9',
              i === 1 && 'border-amber-500/50 bg-amber-500/15 text-amber-500'
            )}
          >
            <Icon className={large ? 'size-5' : 'size-4'} aria-hidden="true" />
          </div>
        ))}
      </div>
    </ChromeShell>
  );
};

const EssentialsPreview: React.FC<{ large?: boolean; accent: string }> = ({ large, accent }) => (
  <ChromeShell label="react-ui-essentials" accent={accent} large={large}>
    <div className={cn('grid w-full grid-cols-2 gap-2 rounded-xl border border-border/85 bg-card/95 p-3 shadow-lg', large ? 'max-w-sm gap-3 p-4' : 'max-w-[235px]')}>
      <div className="col-span-2 flex items-center justify-between rounded-lg border border-border bg-muted/45 px-2.5 py-1.5">
        <span className="text-[10px] font-medium text-muted-foreground">Search components…</span>
        <Search className="size-3 text-muted-foreground" aria-hidden="true" />
      </div>
      <div className="flex flex-col gap-1.5 rounded-lg border border-border/75 bg-background/70 p-2">
        <span className="h-2 w-10 rounded-full bg-indigo-500/80" />
        <span className="h-1.5 w-14 rounded-full bg-muted-foreground/35" />
      </div>
      <div className="flex items-center justify-center rounded-lg bg-indigo-500 p-2 text-[10px] font-semibold text-white">
        Primary
      </div>
      <div className="col-span-2 h-2 w-full overflow-hidden rounded-full bg-muted">
        <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-indigo-500 to-blue-500" />
      </div>
    </div>
  </ChromeShell>
);

const CreativeTextPreview: React.FC<{ large?: boolean; accent: string }> = ({ large, accent }) => (
  <ChromeShell label="SVG Display Typography" accent={accent} large={large}>
    <div className="flex flex-col items-center gap-2 text-center">
      <svg
        viewBox="0 0 320 76"
        className={cn('w-full drop-shadow-[0_6px_18px_rgba(255,45,85,0.28)]', large ? 'max-w-md' : 'max-w-[250px]')}
        role="img"
        aria-label="Creative SVG text effect preview"
      >
        <defs>
          <linearGradient id={`ct-grad-${large ? 'lg' : 'sm'}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ff2d55" />
            <stop offset="50%" stopColor="#ff9500" />
            <stop offset="100%" stopColor="#af52de" />
          </linearGradient>
        </defs>
        <text
          x="50%"
          y="54"
          textAnchor="middle"
          fontSize="48"
          fontWeight="900"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          letterSpacing="-1.5"
          fill={`url(#ct-grad-${large ? 'lg' : 'sm'})`}
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="1.2"
        >
          KALKI
        </text>
      </svg>
      <div className="flex items-center gap-1.5 text-[10px] font-medium text-muted-foreground">
        <span className="rounded-full border border-rose-500/30 bg-rose-500/10 px-2 py-0.5 text-rose-600 dark:text-rose-300">Gradient</span>
        <span className="rounded-full border border-border bg-card px-2 py-0.5">Stroke</span>
        <span className="rounded-full border border-border bg-card px-2 py-0.5">Shadow</span>
      </div>
    </div>
  </ChromeShell>
);

export const EcosystemVisualPreview: React.FC<EcosystemVisualPreviewProps> = ({
  slug,
  accent,
  large = false,
  className,
}) => {
  const wrap = (node: React.ReactNode) => (className ? <div className={className}>{node}</div> : node);
  switch (slug) {
    case 'hooks':
      return wrap(<HooksPreview large={large} accent={accent} />);
    case 'toast':
      return wrap(<ToastPreview large={large} accent={accent} />);
    case 'image-viewer':
      return wrap(<ImageViewerPreview large={large} accent={accent} />);
    case 'icons':
      return wrap(<IconsPreview large={large} accent={accent} />);
    case 'essentials':
      return wrap(<EssentialsPreview large={large} accent={accent} />);
    case 'creative-text':
      return wrap(<CreativeTextPreview large={large} accent={accent} />);
    default:
      return wrap(<EssentialsPreview large={large} accent={accent} />);
  }
};
