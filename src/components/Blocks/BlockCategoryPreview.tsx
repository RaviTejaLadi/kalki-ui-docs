import React from 'react';
import {
  AlertTriangle,
  Bell,
  Check,
  ChevronRight,
  Copy,
  FileText,
  Folder,
  Heart,
  Image as ImageIcon,
  Layers,
  Lock,
  Play,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Star,
  Upload,
  Zap,
} from 'lucide-react';
import { cn } from '@/utils';

interface BlockCategoryPreviewProps {
  categoryId: string;
  compact?: boolean;
  className?: string;
}

const Shell: React.FC<{
  children: React.ReactNode;
  accent?: string;
  compact?: boolean;
  className?: string;
}> = ({ children, accent = 'from-blue-500/12 via-transparent to-violet-500/12', compact = false, className }) => (
  <div
    className={cn(
      'docs-demo-stage-dots relative flex w-full flex-col overflow-hidden border-b border-border/70',
      compact ? 'h-20' : 'h-40 sm:h-44',
      className
    )}
  >
    <div aria-hidden="true" className={cn('pointer-events-none absolute inset-0 bg-gradient-to-br', accent)} />
    {!compact ? (
      <div className="relative z-10 flex items-center gap-1 border-b border-border/50 bg-card/55 px-3 py-1.5 backdrop-blur-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f57]/85" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#febc2e]/85" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]/85" />
        <span className="ml-2 h-2 w-16 rounded-full bg-muted/90" />
      </div>
    ) : null}
    <div className={cn('relative z-10 flex flex-1 items-center justify-center', compact ? 'p-2' : 'p-3.5')}>
      {children}
    </div>
  </div>
);

export const BlockCategoryPreview: React.FC<BlockCategoryPreviewProps> = ({
  categoryId,
  compact = false,
  className,
}) => {
  switch (categoryId) {
    case 'hero-section':
      return (
        <Shell compact={compact} accent="from-blue-500/15 via-transparent to-cyan-500/12" className={className}>
          <div className="flex w-full max-w-[220px] flex-col items-center gap-1.5 text-center">
            <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-2 py-0.5 text-[7px] font-semibold text-blue-600 dark:text-blue-300">
              v3.3 Release
            </span>
            <div className="h-2.5 w-36 rounded-full bg-foreground/85" />
            <div className="h-2 w-24 rounded-full bg-foreground/25" />
            {!compact && (
              <>
                <div className="mt-1 flex gap-1.5">
                  <span className="h-4 w-12 rounded-md bg-blue-500 shadow-sm" />
                  <span className="h-4 w-12 rounded-md border border-border bg-card" />
                </div>
                <div className="mt-1.5 flex w-full justify-center gap-2 opacity-50">
                  {[0, 1, 2, 3].map((i) => (
                    <span key={i} className="h-1.5 w-7 rounded-full bg-muted-foreground" />
                  ))}
                </div>
              </>
            )}
          </div>
        </Shell>
      );

    case 'navigation':
      return (
        <Shell compact={compact} accent="from-sky-500/15 via-transparent to-indigo-500/12" className={className}>
          <div className="flex w-full max-w-[230px] flex-col gap-2">
            <div className="flex items-center justify-between rounded-xl border border-border/80 bg-card/90 px-2.5 py-1.5 shadow-sm">
              <span className="h-2.5 w-2.5 rounded-md bg-sky-500" />
              <div className="flex gap-1.5">
                <span className="h-1.5 w-6 rounded-full bg-muted-foreground/45" />
                <span className="h-1.5 w-6 rounded-full bg-muted-foreground/45" />
                <span className="h-1.5 w-6 rounded-full bg-foreground/70" />
              </div>
              <span className="h-3.5 w-8 rounded-md bg-primary/90" />
            </div>
            {!compact && (
              <div className="grid grid-cols-4 gap-1.5 rounded-xl border border-border/70 bg-card/75 p-2.5">
                {[0, 1, 2, 3].map((c) => (
                  <div key={c} className="space-y-1">
                    <span className="block h-1.5 w-7 rounded-full bg-foreground/65" />
                    <span className="block h-1 w-9 rounded-full bg-muted-foreground/35" />
                    <span className="block h-1 w-8 rounded-full bg-muted-foreground/25" />
                  </div>
                ))}
              </div>
            )}
          </div>
        </Shell>
      );

    case 'features':
      return (
        <Shell compact={compact} accent="from-violet-500/15 via-transparent to-blue-500/12" className={className}>
          <div className="grid w-full max-w-[230px] grid-cols-3 gap-1.5">
            <div className="col-span-2 rounded-lg border border-border/80 bg-card/90 p-2 shadow-sm">
              <Sparkles className="size-3 text-violet-500" aria-hidden="true" />
              <div className="mt-1.5 h-1.5 w-16 rounded-full bg-foreground/75" />
              {!compact && <div className="mt-1 h-1.5 w-20 rounded-full bg-muted-foreground/35" />}
            </div>
            <div className="rounded-lg border border-violet-500/25 bg-violet-500/10 p-2">
              <Zap className="size-3 text-violet-500" aria-hidden="true" />
              <div className="mt-1.5 h-1.5 w-8 rounded-full bg-violet-500/70" />
            </div>
            {!compact && (
              <>
                <div className="rounded-lg border border-border/70 bg-card/85 p-2">
                  <ShieldCheck className="size-3 text-emerald-500" aria-hidden="true" />
                  <div className="mt-1.5 h-1.5 w-8 rounded-full bg-foreground/55" />
                </div>
                <div className="col-span-2 flex items-center justify-between rounded-lg border border-border/70 bg-card/85 p-2">
                  <div className="space-y-1">
                    <div className="h-1.5 w-16 rounded-full bg-foreground/70" />
                    <div className="h-1 w-12 rounded-full bg-muted-foreground/35" />
                  </div>
                  <span className="h-5 w-10 rounded-md bg-muted" />
                </div>
              </>
            )}
          </div>
        </Shell>
      );

    case 'cards':
      return (
        <Shell compact={compact} accent="from-pink-500/12 via-transparent to-orange-500/12" className={className}>
          <div className="w-full max-w-[185px] overflow-hidden rounded-xl border border-border/80 bg-card shadow-sm">
            <div className={cn('w-full bg-gradient-to-r from-indigo-500/45 via-purple-500/40 to-pink-500/40', compact ? 'h-5' : 'h-10')} />
            <div className="p-2.5">
              <div className="flex items-center gap-2">
                <span className="h-5 w-5 rounded-full bg-primary/80 text-[8px] font-bold text-white flex items-center justify-center">RT</span>
                <div className="space-y-1">
                  <span className="block h-1.5 w-16 rounded-full bg-foreground/80" />
                  <span className="block h-1 w-10 rounded-full bg-muted-foreground/45" />
                </div>
              </div>
              {!compact && (
                <div className="mt-2 flex items-center justify-between">
                  <span className="h-4 w-12 rounded-full bg-primary/90" />
                  <Heart className="size-3 text-pink-500" aria-hidden="true" />
                </div>
              )}
            </div>
          </div>
        </Shell>
      );

    case 'pricing':
      return (
        <Shell compact={compact} accent="from-emerald-500/15 via-transparent to-teal-500/12" className={className}>
          <div className="grid w-full max-w-[230px] grid-cols-3 items-end gap-1.5">
            {['$0', '$29', '$99'].map((price, i) => (
              <div
                key={price}
                className={cn(
                  'rounded-lg border p-2 text-center shadow-sm',
                  i === 1
                    ? 'border-blue-500/60 bg-card ring-1 ring-blue-500/20'
                    : 'border-border/75 bg-card/80'
                )}
              >
                <span className="block font-mono text-[10px] font-bold text-foreground">{price}</span>
                {!compact && (
                  <div className="mt-1.5 space-y-1">
                    <span className="block h-1 w-full rounded-full bg-muted-foreground/30" />
                    <span className="block h-1 w-3/4 mx-auto rounded-full bg-muted-foreground/25" />
                    <span className={cn('mt-1.5 block h-3 w-full rounded', i === 1 ? 'bg-blue-500' : 'bg-muted')} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </Shell>
      );

    case 'social-proof':
      return (
        <Shell compact={compact} accent="from-amber-500/15 via-transparent to-rose-500/12" className={className}>
          <div className="w-full max-w-[220px] space-y-1.5 rounded-xl border border-border/80 bg-card/90 p-2.5 shadow-sm">
            <div className="flex items-center gap-0.5 text-amber-400">
              {[0, 1, 2, 3, 4].map((s) => (
                <Star key={s} className="size-2.5 fill-current" aria-hidden="true" />
              ))}
            </div>
            <span className="block h-1.5 w-full rounded-full bg-foreground/65" />
            {!compact && (
              <>
                <span className="block h-1.5 w-4/5 rounded-full bg-foreground/35" />
                <div className="flex items-center justify-between pt-1">
                  <div className="flex items-center gap-1.5">
                    <span className="h-4 w-4 rounded-full bg-emerald-500/25" />
                    <span className="h-1.5 w-12 rounded-full bg-muted-foreground/50" />
                  </div>
                  <span className="rounded-full bg-blue-500 px-2 py-0.5 text-[7px] font-semibold text-white">Try Free</span>
                </div>
              </>
            )}
          </div>
        </Shell>
      );

    case 'auth-forms':
      return (
        <Shell compact={compact} accent="from-indigo-500/15 via-transparent to-blue-500/12" className={className}>
          <div className="w-full max-w-[180px] space-y-1.5 rounded-xl border border-border/80 bg-card p-2.5 shadow-sm">
            <div className="flex items-center gap-1.5">
              <Lock className="size-2.5 text-indigo-500" aria-hidden="true" />
              <span className="h-1.5 w-12 rounded-full bg-foreground/80" />
            </div>
            <div className="h-4 w-full rounded-md border border-border bg-muted/40" />
            {!compact && (
              <>
                <div className="flex justify-center gap-1 pt-0.5">
                  {[0, 1, 2, 3].map((k) => (
                    <span key={k} className="flex h-4 w-4 items-center justify-center rounded border border-border bg-background font-mono text-[8px] font-bold">
                      {k === 0 ? '4' : k === 1 ? '8' : '•'}
                    </span>
                  ))}
                </div>
                <span className="block h-4 w-full rounded-md bg-indigo-500" />
              </>
            )}
          </div>
        </Shell>
      );

    case 'dashboards':
      return (
        <Shell compact={compact} accent="from-blue-500/15 via-transparent to-emerald-500/12" className={className}>
          <div className="w-full max-w-[230px] space-y-1.5">
            <div className="grid grid-cols-3 gap-1.5">
              {['84k', '99%', '14m'].map((v) => (
                <div key={v} className="rounded-lg border border-border/80 bg-card/90 px-2 py-1">
                  <span className="font-mono text-[9px] font-bold text-foreground">{v}</span>
                </div>
              ))}
            </div>
            {!compact && (
              <div className="flex h-14 items-end gap-1.5 rounded-lg border border-border/80 bg-card/90 p-2">
                {[38, 62, 48, 84, 68, 95, 76].map((h, idx) => (
                  <span
                    key={idx}
                    className={cn('flex-1 rounded-t-sm', idx === 5 ? 'bg-blue-500' : 'bg-blue-500/35')}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            )}
          </div>
        </Shell>
      );

    case 'content':
      return (
        <Shell compact={compact} accent="from-teal-500/14 via-transparent to-sky-500/12" className={className}>
          <div className="w-full max-w-[215px] space-y-1.5">
            {[true, false, false].slice(0, compact ? 2 : 3).map((open, i) => (
              <div key={i} className="rounded-lg border border-border/80 bg-card/90 px-2.5 py-1.5">
                <div className="flex items-center justify-between">
                  <span className="h-1.5 w-24 rounded-full bg-foreground/70" />
                  <ChevronRight className={cn('size-2.5 text-muted-foreground', open && 'rotate-90 text-teal-500')} aria-hidden="true" />
                </div>
                {open && !compact && <span className="mt-1.5 block h-1 w-4/5 rounded-full bg-muted-foreground/40" />}
              </div>
            ))}
          </div>
        </Shell>
      );

    case 'error-pages':
      return (
        <Shell compact={compact} accent="from-rose-500/15 via-transparent to-amber-500/12" className={className}>
          <div className="flex flex-col items-center gap-1 rounded-xl border border-border/80 bg-card/90 px-5 py-2.5 text-center shadow-sm">
            <div className="flex items-center gap-1.5 text-rose-500">
              <AlertTriangle className="size-3.5" aria-hidden="true" />
              <span className="font-mono text-sm font-black tracking-tight">404</span>
            </div>
            {!compact && (
              <>
                <span className="h-1.5 w-24 rounded-full bg-muted-foreground/45" />
                <span className="mt-1 rounded-md bg-foreground px-2.5 py-0.5 text-[7px] font-semibold text-background">Go Home</span>
              </>
            )}
          </div>
        </Shell>
      );

    case 'media-studio':
      return (
        <Shell compact={compact} accent="from-fuchsia-500/15 via-transparent to-blue-500/12" className={className}>
          <div className="w-full max-w-[225px] space-y-1.5 rounded-xl border border-border/80 bg-card p-2 shadow-sm">
            <div className={cn('relative flex items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br from-slate-800 via-indigo-900 to-fuchsia-900', compact ? 'h-8' : 'h-16')}>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/90 text-slate-900 shadow">
                <Play className="size-2.5 fill-current ml-0.5" aria-hidden="true" />
              </span>
              <span className="absolute bottom-1 right-1.5 rounded bg-black/65 px-1 font-mono text-[7px] text-white">4:12</span>
            </div>
            {!compact && (
              <div className="flex h-4 items-center gap-0.5 px-1">
                {[30, 65, 95, 50, 80, 40, 90, 60, 45, 85, 70, 35, 60, 90, 50, 40].map((h, i) => (
                  <span key={i} className={cn('flex-1 rounded-full', i < 7 ? 'bg-blue-500' : 'bg-muted-foreground/30')} style={{ height: `${h}%` }} />
                ))}
              </div>
            )}
          </div>
        </Shell>
      );

    case 'file-capture':
      return (
        <Shell compact={compact} accent="from-cyan-500/15 via-transparent to-indigo-500/12" className={className}>
          <div className="flex w-full max-w-[215px] flex-col items-center gap-1.5 rounded-xl border border-dashed border-cyan-500/45 bg-card/85 p-3 text-center">
            <Upload className="size-4 text-cyan-500" aria-hidden="true" />
            <span className="h-1.5 w-20 rounded-full bg-foreground/70" />
            {!compact && (
              <div className="mt-1 flex w-full gap-1.5">
                <div className="flex flex-1 items-center gap-1 rounded-md border border-border bg-muted/40 px-1.5 py-1">
                  <FileText className="size-2.5 text-rose-500" aria-hidden="true" />
                  <span className="h-1 w-8 rounded-full bg-muted-foreground/50" />
                </div>
                <div className="flex flex-1 items-center gap-1 rounded-md border border-border bg-muted/40 px-1.5 py-1">
                  <ImageIcon className="size-2.5 text-blue-500" aria-hidden="true" />
                  <span className="h-1 w-8 rounded-full bg-muted-foreground/50" />
                </div>
              </div>
            )}
          </div>
        </Shell>
      );

    case 'color-design':
      return (
        <Shell compact={compact} accent="from-purple-500/15 via-pink-500/12 to-amber-500/12" className={className}>
          <div className="flex w-full max-w-[215px] items-center gap-2.5 rounded-xl border border-border/80 bg-card/90 p-2.5 shadow-sm">
            <div
              className={cn('shrink-0 rounded-full border border-white/25 shadow-inner', compact ? 'h-10 w-10' : 'h-14 w-14')}
              style={{
                background: 'conic-gradient(#ff2d55, #ff9500, #ffcc00, #34c759, #007aff, #af52de, #ff2d55)',
              }}
            />
            <div className="flex-1 space-y-1.5">
              <div className="h-2.5 w-full rounded-full" style={{ background: 'linear-gradient(90deg, #ff3b30, #ff9500, #34c759, #007aff, #af52de)' }} />
              {!compact && (
                <>
                  <div className="h-2 w-full rounded-full border border-border bg-gradient-to-r from-transparent to-blue-500" />
                  <div className="flex gap-1">
                    {['#007aff', '#34c759', '#ff9500', '#af52de'].map((c) => (
                      <span key={c} className="h-3.5 w-3.5 rounded-md border border-white/20" style={{ backgroundColor: c }} />
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </Shell>
      );

    case 'advanced-inputs':
      return (
        <Shell compact={compact} accent="from-blue-500/15 via-transparent to-teal-500/12" className={className}>
          <div className="w-full max-w-[210px] space-y-2 rounded-xl border border-border/80 bg-card/90 p-2.5 shadow-sm">
            <div className="flex gap-1 rounded-lg bg-muted p-0.5">
              <span className="flex-1 rounded-md bg-card py-1 text-center text-[7px] font-bold shadow-xs">Day</span>
              <span className="flex-1 py-1 text-center text-[7px] text-muted-foreground">Week</span>
              <span className="flex-1 py-1 text-center text-[7px] text-muted-foreground">Year</span>
            </div>
            {!compact && (
              <>
                <div className="relative h-1.5 w-full rounded-full bg-muted">
                  <span className="absolute left-[18%] right-[25%] top-0 h-full rounded-full bg-blue-500" />
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5 text-amber-400">
                    {[0, 1, 2, 3, 4].map((s) => <Star key={s} className={cn('size-2.5', s < 4 && 'fill-current')} aria-hidden="true" />)}
                  </div>
                  <div className="flex gap-1">
                    {['9', '4', '•'].map((ch, i) => (
                      <span key={i} className="flex h-4 w-4 items-center justify-center rounded border border-border font-mono text-[8px] font-bold">{ch}</span>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </Shell>
      );

    case 'combobox-pickers':
      return (
        <Shell compact={compact} accent="from-violet-500/15 via-transparent to-indigo-500/12" className={className}>
          <div className="w-full max-w-[210px] space-y-1.5">
            <div className="flex items-center justify-between rounded-lg border border-border bg-card px-2 py-1.5 shadow-sm">
              <div className="flex items-center gap-1">
                <Search className="size-2.5 text-muted-foreground" aria-hidden="true" />
                <span className="rounded bg-blue-500/15 px-1.5 py-0.5 text-[7px] font-semibold text-blue-600 dark:text-blue-300">@alice</span>
                <span className="rounded bg-violet-500/15 px-1.5 py-0.5 text-[7px] font-semibold text-violet-600 dark:text-violet-300">#ui</span>
              </div>
              <span className="rounded border border-border bg-muted px-1 font-mono text-[7px]">⌘K</span>
            </div>
            {!compact && (
              <div className="rounded-lg border border-border/80 bg-card/95 p-1.5 shadow-sm">
                {['Design System', 'Release Notes'].map((item, i) => (
                  <div key={item} className={cn('flex items-center justify-between rounded px-2 py-1 text-[8px]', i === 0 ? 'bg-blue-500 text-white font-semibold' : 'text-muted-foreground')}>
                    <span>{item}</span>
                    {i === 0 ? <Check className="size-2.5" aria-hidden="true" /> : null}
                  </div>
                ))}
              </div>
            )}
          </div>
        </Shell>
      );

    case 'overlays-workspace':
      return (
        <Shell compact={compact} accent="from-sky-500/15 via-transparent to-purple-500/12" className={className}>
          <div className="relative flex w-full max-w-[210px] flex-col items-center gap-1.5">
            <span className="rounded-md border border-border bg-card px-2.5 py-1 text-[8px] font-semibold shadow-sm">Share Workspace</span>
            {!compact && (
              <div className="w-40 rounded-xl border border-border/90 bg-card/95 p-2 shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="h-1.5 w-16 rounded-full bg-foreground/75" />
                  <span className="h-2.5 w-5 rounded-full bg-blue-500" />
                </div>
                <div className="mt-2 flex items-center justify-between rounded-md bg-muted/60 px-2 py-1 text-[7px] text-muted-foreground">
                  <span className="font-mono">/s/4f2a</span>
                  <Copy className="size-2.5" aria-hidden="true" />
                </div>
              </div>
            )}
          </div>
        </Shell>
      );

    case 'data-telemetry':
      return (
        <Shell compact={compact} accent="from-emerald-500/15 via-transparent to-blue-500/12" className={className}>
          <div className="flex w-full max-w-[225px] items-center justify-center gap-2.5">
            <div className="relative flex h-12 w-12 items-center justify-center rounded-full border-[5px] border-blue-500/20">
              <div className="absolute inset-0 rounded-full border-[5px] border-transparent border-t-blue-500 border-r-emerald-500" />
              <span className="font-mono text-[9px] font-bold text-foreground">86%</span>
            </div>
            {!compact && (
              <div className="grid grid-cols-3 gap-0.5 rounded-lg border border-border bg-white p-1.5 shadow-sm">
                {[1, 1, 0, 1, 0, 1, 0, 1, 1].map((f, i) => (
                  <span key={i} className={cn('h-2.5 w-2.5 rounded-[1px]', f ? 'bg-slate-900' : 'bg-transparent')} />
                ))}
              </div>
            )}
          </div>
        </Shell>
      );

    case 'navigation-hierarchy':
      return (
        <Shell compact={compact} accent="from-indigo-500/15 via-transparent to-cyan-500/12" className={className}>
          <div className="w-full max-w-[220px] overflow-hidden rounded-xl border border-border/85 bg-card shadow-sm">
            <div className="border-b border-border/75 bg-muted/45 px-2.5 py-1 text-[7px] font-semibold">AppShell Console</div>
            <div className="grid grid-cols-[56px_1fr]">
              <div className="space-y-1 border-r border-border/75 bg-muted/25 p-1.5">
                <div className="flex items-center gap-1 text-[7px] text-foreground"><Folder className="size-2 text-blue-500" aria-hidden="true" />src</div>
                {!compact && <div className="flex items-center gap-1 pl-2 text-[7px] text-muted-foreground"><FileText className="size-2" aria-hidden="true" />app</div>}
              </div>
              <div className="flex flex-col justify-center gap-1 p-2">
                <span className="h-1.5 w-20 rounded-full bg-foreground/65" />
                {!compact && <span className="h-1.5 w-14 rounded-full bg-muted-foreground/35" />}
              </div>
            </div>
          </div>
        </Shell>
      );

    case 'layout-patterns':
      return (
        <Shell compact={compact} accent="from-slate-500/15 via-transparent to-blue-500/12" className={className}>
          <div className="grid w-full max-w-[220px] grid-cols-12 gap-1.5">
            <div className="col-span-8 h-8 rounded-lg border border-border/80 bg-card/90 p-1.5 shadow-sm">
              <span className="block h-1.5 w-12 rounded-full bg-foreground/65" />
            </div>
            <div className="col-span-4 h-8 rounded-lg border border-blue-500/30 bg-blue-500/10" />
            {!compact && (
              <>
                <div className="col-span-4 h-8 rounded-lg border border-border/75 bg-card/85" />
                <div className="col-span-4 h-8 rounded-lg border border-border/75 bg-card/85" />
                <div className="col-span-4 h-8 rounded-lg border border-border/75 bg-card/85" />
              </>
            )}
          </div>
        </Shell>
      );

    case 'feedback-content':
    default:
      return (
        <Shell compact={compact} accent="from-emerald-500/12 via-transparent to-violet-500/12" className={className}>
          <div className="w-full max-w-[215px] space-y-1.5">
            <div className="flex items-center gap-2 rounded-lg border border-border/80 bg-card/95 px-2.5 py-1.5 shadow-sm">
              <Bell className="size-3 text-emerald-500" aria-hidden="true" />
              <span className="h-1.5 w-20 rounded-full bg-foreground/75" />
              <span className="ml-auto rounded-full bg-emerald-500/15 px-1.5 py-0.5 text-[7px] font-semibold text-emerald-600 dark:text-emerald-300">Live</span>
            </div>
            {!compact && (
              <div className="flex items-center gap-1">
                {['React', 'UI', 'WCAG', '+3'].map((t, i) => (
                  <span key={t} className={cn('rounded-full border px-2 py-0.5 text-[7px] font-medium', i === 3 ? 'border-blue-500/40 bg-blue-500/10 text-blue-600 dark:text-blue-300' : 'border-border bg-card text-muted-foreground')}>
                    {t}
                  </span>
                ))}
              </div>
            )}
            <div className="flex items-center justify-end gap-1 opacity-70">
              <Layers className="size-2.5 text-muted-foreground" aria-hidden="true" />
              <Plus className="size-2.5 text-muted-foreground" aria-hidden="true" />
              <Settings className="size-2.5 text-muted-foreground" aria-hidden="true" />
            </div>
          </div>
        </Shell>
      );
  }
};
