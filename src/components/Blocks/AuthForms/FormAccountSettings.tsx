import { useId, useMemo, useState } from 'react';
import { Bell, Check, Mail, RotateCcw, ShieldAlert } from 'lucide-react';
import { Alert, AlertBody, Badge, Button, Card, CardContent, CardHeader, Dropdown } from 'kalki-ui';

type SettingKey =
  | 'mentions'
  | 'replies'
  | 'deploys'
  | 'weeklyDigest'
  | 'productNotes'
  | 'monthlyUsage'
  | 'newDevice'
  | 'apiKeyChanges'
  | 'roleChanges';

interface SettingItem {
  key: SettingKey;
  title: string;
  description: string;
  recommended?: boolean;
}

const GROUPS: Array<{
  title: string;
  subtitle: string;
  icon: typeof Bell;
  items: SettingItem[];
}> = [
  {
    title: 'Activity & Alerts',
    subtitle: 'Real-time updates for mentions, reviews, and live deployments.',
    icon: Bell,
    items: [
      { key: 'mentions', title: 'Direct @mentions', description: 'Notify instantly when someone tags you in a thread.' },
      { key: 'replies', title: 'Thread replies', description: 'Receive alerts on conversations you participate in.' },
      { key: 'deploys', title: 'Production deployments', description: 'Get pinged when a release succeeds or rolls back.' },
    ],
  },
  {
    title: 'Digests & Updates',
    subtitle: 'Low-noise summaries delivered on a predictable schedule.',
    icon: Mail,
    items: [
      { key: 'weeklyDigest', title: 'Weekly executive digest', description: 'KPI highlights and shipped work every Monday.' },
      { key: 'monthlyUsage', title: 'Monthly billing & quota report', description: 'Forecast seat usage and upcoming invoices.' },
      { key: 'productNotes', title: 'Release notes & tips', description: 'Occasional highlights about major platform updates.' },
    ],
  },
  {
    title: 'Security Notices',
    subtitle: 'High-priority alerts protecting account access and permissions.',
    icon: ShieldAlert,
    items: [
      { key: 'newDevice', title: 'New device sign-ins', description: 'Alert when an unrecognized browser authenticates.', recommended: true },
      { key: 'apiKeyChanges', title: 'API token creation & revocation', description: 'Immediate notice for credential lifecycle events.', recommended: true },
      { key: 'roleChanges', title: 'Admin & role updates', description: 'Track whenever workspace permissions change.', recommended: true },
    ],
  },
];

const INITIAL_PREFS: Record<SettingKey, boolean> = {
  mentions: true,
  replies: true,
  deploys: true,
  weeklyDigest: true,
  monthlyUsage: false,
  productNotes: false,
  newDevice: true,
  apiKeyChanges: true,
  roleChanges: true,
};

const FormAccountSettings = () => {
  const cadenceLabelId = useId();
  const [savedPrefs, setSavedPrefs] = useState(INITIAL_PREFS);
  const [prefs, setPrefs] = useState(INITIAL_PREFS);
  const [savedCadence, setSavedCadence] = useState('weekly');
  const [cadence, setCadence] = useState('weekly');
  const [savedMessage, setSavedMessage] = useState('');

  const isDirty = useMemo(() => {
    if (cadence !== savedCadence) return true;
    return (Object.keys(prefs) as SettingKey[]).some((key) => prefs[key] !== savedPrefs[key]);
  }, [cadence, prefs, savedCadence, savedPrefs]);

  const togglePref = (key: SettingKey) => {
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
    setSavedMessage('');
  };

  const handleSave = () => {
    setSavedPrefs(prefs);
    setSavedCadence(cadence);
    setSavedMessage('Notification preferences saved.');
  };

  const handleReset = () => {
    setPrefs(savedPrefs);
    setCadence(savedCadence);
    setSavedMessage('');
  };

  return (
    <Card className="mx-auto w-full max-w-3xl shadow-sm">
      <CardHeader className="flex max-sm:flex-col gap-3 border-b border-border pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold tracking-tight text-foreground">Notification preferences</h2>
            {isDirty ? (
              <Badge variant="warning" pill size="sm">
                Unsaved
              </Badge>
            ) : (
              <Badge variant="outline" pill size="sm">
                Synced
              </Badge>
            )}
          </div>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Control how and when workspace events reach your inbox.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button type="button" variant="outline" size="sm" disabled={!isDirty} onClick={handleReset} className="gap-1.5">
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset
          </Button>
          <Button type="button" variant="primary" size="sm" disabled={!isDirty} onClick={handleSave} className="gap-1.5">
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            Save changes
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-6 pt-5">
        {savedMessage && (
          <Alert variant="success" role="status">
            <AlertBody className="mt-0">{savedMessage}</AlertBody>
          </Alert>
        )}

        <div className="flex flex-col gap-2 rounded-xl border border-border bg-muted/40 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span id={cadenceLabelId} className="block text-sm font-medium text-foreground">
              Email digest cadence
            </span>
            <span className="text-xs text-muted-foreground">
              Bundles non-urgent notifications into one clean summary.
            </span>
          </div>
          <div className="w-full sm:w-48">
            <Dropdown value={cadence} onValueChange={(value) => { setCadence(value); setSavedMessage(''); }}>
              <Dropdown.Trigger aria-labelledby={cadenceLabelId} className="h-9 w-full rounded-lg">
                <Dropdown.Value />
              </Dropdown.Trigger>
              <Dropdown.Content>
                <Dropdown.Item value="realtime">Instant (as they happen)</Dropdown.Item>
                <Dropdown.Item value="daily">Daily at 9:00 AM</Dropdown.Item>
                <Dropdown.Item value="weekly">Weekly on Mondays</Dropdown.Item>
              </Dropdown.Content>
            </Dropdown>
          </div>
        </div>

        {GROUPS.map((group) => {
          const Icon = group.icon;
          return (
            <section key={group.title} className="space-y-2.5">
              <div className="flex items-center gap-2">
                <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-foreground">{group.title}</h3>
                  <p className="text-xs text-muted-foreground">{group.subtitle}</p>
                </div>
              </div>

              <div className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-background">
                {group.items.map((item) => {
                  const checked = prefs[item.key];
                  return (
                    <div
                      key={item.key}
                      className="flex items-center justify-between gap-4 px-4 py-3.5 transition-colors hover:bg-muted/25"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-medium text-foreground">{item.title}</span>
                          {item.recommended && (
                            <Badge variant="info" size="sm" pill>
                              Recommended
                            </Badge>
                          )}
                        </div>
                        <p className="mt-0.5 text-xs text-muted-foreground">{item.description}</p>
                      </div>

                      <button
                        type="button"
                        role="switch"
                        aria-checked={checked}
                        aria-label={item.title}
                        onClick={() => togglePref(item.key)}
                        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 ${
                          checked ? 'bg-primary' : 'bg-muted'
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 rounded-full bg-card shadow-sm transition-transform ${
                            checked ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </CardContent>
    </Card>
  );
};

export default FormAccountSettings;
