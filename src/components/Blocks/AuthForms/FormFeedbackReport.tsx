import { useId, useState, type FormEvent } from 'react';
import { Bug, CheckCircle2, FileText, Lightbulb, MessageSquarePlus, Sparkles } from 'lucide-react';
import { Alert, AlertBody, Badge, Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from 'kalki-ui';

const CATEGORIES = [
  { id: 'bug', label: 'Bug report', icon: Bug },
  { id: 'feature', label: 'Feature idea', icon: Lightbulb },
  { id: 'polish', label: 'UI polish', icon: Sparkles },
  { id: 'docs', label: 'Documentation', icon: FileText },
];

const SEVERITIES: Array<{ id: string; label: string; color: string }> = [
  { id: 'low', label: 'Low', color: 'var(--info)' },
  { id: 'medium', label: 'Medium', color: 'var(--warning)' },
  { id: 'high', label: 'High', color: 'var(--danger)' },
];

const MAX_LENGTH = 500;

const FormFeedbackReport = () => {
  const subjectId = useId();
  const severityId = useId();
  const detailsId = useId();
  const pathId = useId();

  const [category, setCategory] = useState('bug');
  const [severity, setSeverity] = useState('medium');
  const [subject, setSubject] = useState('');
  const [details, setDetails] = useState('');
  const [pagePath, setPagePath] = useState('/blocks/auth-forms');
  const [error, setError] = useState('');
  const [ticketId, setTicketId] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (subject.trim().length < 5) {
      setError('Add a short summary title (at least 5 characters).');
      return;
    }
    if (details.trim().length < 15) {
      setError('Include enough detail to reproduce or evaluate the report (15+ characters).');
      return;
    }
    setError('');
    setTicketId(`FB-${4800 + (details.trim().length % 199)}`);
  };

  if (ticketId) {
    return (
      <Card className="w-full max-w-lg shadow-sm">
        <CardContent className="flex flex-col items-center p-7 text-center">
          <div
            className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl text-success"
            style={{ backgroundColor: 'color-mix(in srgb, var(--success) 14%, transparent)' }}
          >
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <Badge variant="success" pill size="sm" className="font-mono">
            Ticket #{ticketId}
          </Badge>
          <h3 className="mt-2.5 text-xl font-bold tracking-tight text-foreground">Thanks for the report</h3>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Your <span className="font-medium capitalize text-foreground">{category}</span> submission titled “
            {subject.trim()}” has been logged at <span className="capitalize font-medium text-foreground">{severity}</span>{' '}
            priority.
          </p>
          <Button
            type="button"
            variant="outline"
            className="mt-5"
            onClick={() => {
              setTicketId(null);
              setSubject('');
              setDetails('');
            }}
          >
            Submit another report
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-lg shadow-sm">
      <CardHeader className="pb-4">
        <div className="flex items-start gap-3">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-primary"
            style={{ backgroundColor: 'color-mix(in srgb, var(--primary) 12%, transparent)' }}
          >
            <MessageSquarePlus className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <CardTitle className="text-lg">Send feedback or report a bug</CardTitle>
            <CardDescription>Share reproduction steps or suggest improvements directly to the team.</CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {error && (
            <Alert variant="danger" role="alert">
              <AlertBody className="mt-0">{error}</AlertBody>
            </Alert>
          )}

          <div className="space-y-1.5">
            <span className="block text-xs font-medium text-foreground">Category</span>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Feedback category">
              {CATEGORIES.map(({ id, label, icon: Icon }) => {
                const active = category === id;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCategory(id)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border bg-background text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor={severityId} className="block text-xs font-medium text-foreground">
                Severity
              </label>
              <select
                id={severityId}
                value={severity}
                onChange={(e) => setSeverity(e.target.value)}
                className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"
              >
                {SEVERITIES.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label} impact
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor={pathId} className="block text-xs font-medium text-foreground">
                Page path (optional)
              </label>
              <input
                id={pathId}
                type="text"
                value={pagePath}
                onChange={(e) => setPagePath(e.target.value)}
                placeholder="/dashboard"
                className="h-9 w-full rounded-lg border border-input bg-background px-3 font-mono text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor={subjectId} className="block text-xs font-medium text-foreground">
              Summary
            </label>
            <input
              id={subjectId}
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Short description of the issue or idea"
              className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label htmlFor={detailsId} className="block text-xs font-medium text-foreground">
                Details
              </label>
              <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                {details.length} / {MAX_LENGTH}
              </span>
            </div>
            <textarea
              id={detailsId}
              rows={4}
              maxLength={MAX_LENGTH}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Steps to reproduce, expected behavior, or helpful context…"
              className="w-full resize-y rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"
            />
          </div>

          <Button type="submit" variant="primary" className="w-full justify-center">
            Submit feedback
          </Button>
        </form>
      </CardContent>

      <CardFooter className="justify-between border-t border-border bg-muted/30 py-3">
        <span className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: SEVERITIES.find((item) => item.id === severity)?.color }}
            aria-hidden="true"
          />
          Priority: <span className="capitalize font-medium text-foreground">{severity}</span>
        </span>
        <span className="text-[11px] text-muted-foreground">Reviewed daily by engineering</span>
      </CardFooter>
    </Card>
  );
};

export default FormFeedbackReport;
