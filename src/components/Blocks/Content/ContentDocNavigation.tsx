import React, { useState } from 'react';
import { Alert, AlertBody, AlertFooter, AlertHeader, Badge, Code } from 'kalki-ui';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Clock,
  Info,
  Lightbulb,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react';

const ContentDocNavigation: React.FC = () => {
  const [helpful, setHelpful] = useState<'yes' | 'no' | null>(null);
  const [navNotice, setNavNotice] = useState<string | null>(null);

  return (
    <article className="mx-auto w-full max-w-3xl text-foreground">
      {/* Article Meta */}
      <div className="mb-6 border-b border-border pb-5">
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <Badge variant="outline" size="sm" pill>
            Documentation
          </Badge>
          <span>/</span>
          <span>Theming &amp; Tokens</span>
          <span className="ml-auto inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            Updated Dec 2026
          </span>
        </div>
        <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Semantic Surface Tokens
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Replace hard-coded grays with semantic classes such as <Code size="sm">bg-background</Code>,{' '}
          <Code size="sm">bg-card</Code>, and <Code size="sm">text-muted-foreground</Code> so every screen adapts
          automatically when users switch appearance modes.
        </p>
      </div>

      {/* Info, Tip, and Warning Alerts */}
      <div className="space-y-4">
        <Alert variant="info">
          <AlertHeader className="flex items-center gap-2">
            <Info className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Note on token inheritance</span>
          </AlertHeader>
          <AlertBody>
            Nested cards inside modals or drawers automatically inherit <Code size="sm">card-foreground</Code> and
            hairline <Code size="sm">border-border</Code> contrast without additional utility overrides.
          </AlertBody>
        </Alert>

        <Alert variant="success">
          <AlertHeader className="flex items-center gap-2">
            <Lightbulb className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Pro tip: pair muted labels thoughtfully</span>
          </AlertHeader>
          <AlertBody>
            Use <Code size="sm">text-muted-foreground</Code> for secondary descriptions and timestamps, reserving{' '}
            <Code size="sm">text-foreground</Code> strictly for titles, primary data values, and interactive controls.
          </AlertBody>
          <AlertFooter>
            <span className="text-xs opacity-80">Tested against WCAG 2.2 AA contrast thresholds in light and dark mode.</span>
          </AlertFooter>
        </Alert>

        <Alert variant="warning">
          <AlertHeader className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Breaking change in v3.3</span>
          </AlertHeader>
          <AlertBody>
            Hex-backed variables like <Code size="sm">--primary</Code> do not accept Tailwind slash-opacity modifiers in
            v3 builds. Use semantic component variants or standard palette tints for translucent fills.
          </AlertBody>
        </Alert>
      </div>

      {/* Feedback Bar */}
      <div className="mt-8 flex flex-col gap-3 rounded-xl border border-border bg-card px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-foreground">Was this page helpful?</p>
          <p role="status" className="text-xs text-muted-foreground">
            {helpful === 'yes'
              ? 'Glad this helped — thanks for the feedback!'
              : helpful === 'no'
              ? 'Thanks — we will clarify this guide in the next docs pass.'
              : 'Help us keep the documentation concise and accurate.'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-pressed={helpful === 'yes'}
            onClick={() => setHelpful('yes')}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
              helpful === 'yes'
                ? 'border-emerald-500/40 bg-emerald-500/10 text-success'
                : 'border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground'
            }`}
          >
            <ThumbsUp className="h-3.5 w-3.5" aria-hidden="true" />
            Yes
          </button>
          <button
            type="button"
            aria-pressed={helpful === 'no'}
            onClick={() => setHelpful('no')}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
              helpful === 'no'
                ? 'border-rose-500/40 bg-rose-500/10 text-danger'
                : 'border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground'
            }`}
          >
            <ThumbsDown className="h-3.5 w-3.5" aria-hidden="true" />
            No
          </button>
        </div>
      </div>

      {/* Previous / Next Pagination Cards */}
      <nav aria-label="Documentation pagination" className="mt-6 grid grid-cols-1 gap-3 border-t border-border pt-6 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => setNavNotice('Previewing previous page: Installation & Setup')}
          className="group flex items-start gap-3 rounded-xl border border-border bg-card p-4 text-left transition-colors hover:border-primary"
        >
          <ArrowLeft
            className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-0.5 group-hover:text-primary"
            aria-hidden="true"
          />
          <div className="min-w-0">
            <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Previous</span>
            <p className="mt-0.5 truncate text-sm font-semibold text-foreground group-hover:text-primary">
              Installation &amp; Setup
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">Configure Vite, Tailwind, and root styles.</p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setNavNotice('Previewing next page: Keyboard Accessibility')}
          className="group flex items-start justify-end gap-3 rounded-xl border border-border bg-card p-4 text-right transition-colors hover:border-primary"
        >
          <div className="min-w-0">
            <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Next</span>
            <p className="mt-0.5 truncate text-sm font-semibold text-foreground group-hover:text-primary">
              Keyboard Accessibility
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">Focus traps, roving tab index, and shortcuts.</p>
          </div>
          <ArrowRight
            className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
            aria-hidden="true"
          />
        </button>
      </nav>

      {navNotice && (
        <p role="status" className="mt-3 text-center text-xs font-medium text-primary">
          {navNotice}
        </p>
      )}
    </article>
  );
};

export default ContentDocNavigation;
