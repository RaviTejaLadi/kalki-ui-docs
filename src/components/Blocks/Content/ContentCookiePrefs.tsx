import React, { useState } from 'react';
import { Badge, Button, Card, CardContent, CardFooter, CardHeader, CardTitle } from 'kalki-ui';
import { Check, ChevronDown, ChevronUp, Cookie, Lock, ShieldCheck } from 'lucide-react';

interface ConsentState {
  essential: boolean;
  analytics: boolean;
  personalization: boolean;
}

const PREF_META: Array<{
  key: keyof ConsentState;
  title: string;
  description: string;
  duration: string;
  locked?: boolean;
}> = [
  {
    key: 'essential',
    title: 'Essential cookies',
    description: 'Keeps sessions authenticated, preserves CSRF protection, and remembers your privacy choice.',
    duration: 'Session / 12 months',
    locked: true,
  },
  {
    key: 'analytics',
    title: 'Analytics & performance',
    description: 'Aggregated page telemetry to identify broken layouts, slow routes, and documentation gaps.',
    duration: '90 days',
  },
  {
    key: 'personalization',
    title: 'Personalization',
    description: 'Remembers preferred package manager, OS shortcut layout, and recently viewed components.',
    duration: '6 months',
  },
];

const ContentCookiePrefs: React.FC = () => {
  const [consent, setConsent] = useState<ConsentState>({
    essential: true,
    analytics: true,
    personalization: false,
  });
  const [showDetails, setShowDetails] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const toggleKey = (key: keyof ConsentState) => {
    if (key === 'essential') return;
    setConsent((prev) => ({ ...prev, [key]: !prev[key] }));
    setStatusMessage(null);
  };

  const applyPreset = (analytics: boolean, personalization: boolean, label: string) => {
    setConsent({ essential: true, analytics, personalization });
    setStatusMessage(label);
  };

  return (
    <Card className="w-full max-w-lg border-border bg-card text-foreground shadow-lg">
      <CardHeader className="border-b border-border/80 pb-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-primary">
              <Cookie className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <CardTitle className="text-[1rem] leading-6 font-semibold tracking-tight text-foreground">
                Privacy &amp; cookie preferences
              </CardTitle>
              <p className="mt-0.5 text-xs text-muted-foreground">Control how this workspace stores local data.</p>
            </div>
          </div>
          <Badge variant="outline" size="sm" pill>
            GDPR
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-3 pt-4">
        {PREF_META.map((item) => {
          const enabled = consent[item.key];
          return (
            <div
              key={item.key}
              className="flex items-start justify-between gap-4 rounded-xl border border-border/80 bg-background p-3.5"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-medium text-foreground">{item.title}</span>
                  {item.locked && (
                    <Badge variant="secondary" size="sm" pill>
                      <Lock className="mr-1 h-2.5 w-2.5" aria-hidden="true" />
                      Required
                    </Badge>
                  )}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{item.description}</p>
                {showDetails && (
                  <p className="mt-2 font-mono text-[11px] text-muted-foreground">Retention: {item.duration}</p>
                )}
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={enabled}
                aria-label={item.title}
                disabled={item.locked}
                onClick={() => toggleKey(item.key)}
                className={`relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                  enabled ? 'border-primary bg-primary' : 'border-border bg-muted'
                } ${item.locked ? 'cursor-not-allowed opacity-70' : 'cursor-pointer'}`}
              >
                <span
                  aria-hidden="true"
                  className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform ${
                    enabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          );
        })}

        <button
          type="button"
          aria-expanded={showDetails}
          onClick={() => setShowDetails((prev) => !prev)}
          className="inline-flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground"
        >
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            {showDetails ? 'Hide retention details' : 'View cookie retention details'}
          </span>
          {showDetails ? (
            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>

        {statusMessage && (
          <div
            role="status"
            className="flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs font-medium text-emerald-700 dark:text-emerald-400"
          >
            <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{statusMessage}</span>
          </div>
        )}
      </CardContent>

      <CardFooter className="flex flex-wrap items-center justify-between gap-2 border-t border-border/80 bg-muted/30 pt-4">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => applyPreset(false, false, 'Saved: Essential cookies only.')}
        >
          Reject optional
        </Button>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() =>
              applyPreset(
                consent.analytics,
                consent.personalization,
                `Preferences saved (${[
                  'Essential',
                  consent.analytics ? 'Analytics' : null,
                  consent.personalization ? 'Personalization' : null,
                ]
                  .filter(Boolean)
                  .join(', ')}).`
              )
            }
          >
            Save choices
          </Button>
          <Button
            type="button"
            variant="primary"
            size="sm"
            onClick={() => applyPreset(true, true, 'All cookie categories enabled.')}
          >
            Accept all
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};

export default ContentCookiePrefs;
