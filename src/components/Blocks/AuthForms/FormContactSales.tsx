import { useId, useState, type FormEvent } from 'react';
import { Building2, Check, Clock, Copy, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { Alert, AlertBody, AlertHeader, Badge, Button, Card, CardContent, Dropdown } from 'kalki-ui';

const OFFICES = [
  { city: 'San Francisco', detail: '548 Market St · Suite 4200' },
  { city: 'London', detail: '22 Bishopsgate · EC2N 4BQ' },
  { city: 'Bengaluru', detail: 'Indiranagar 100ft Rd · 560038' },
];

const FormContactSales = () => {
  const firstId = useId();
  const lastId = useId();
  const emailId = useId();
  const companyId = useId();
  const sizeId = useId();
  const topicLabelId = useId();
  const messageId = useId();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [teamSize, setTeamSize] = useState('51-200');
  const [topic, setTopic] = useState('enterprise');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopySales = async () => {
    try {
      await navigator.clipboard.writeText('sales@northstar.example');
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1600);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!firstName.trim() || !lastName.trim() || !company.trim()) {
      setError('Complete your name and company so we can route your inquiry.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter a valid business email address.');
      return;
    }
    if (message.trim().length < 15) {
      setError('Include at least a short note (15+ characters) describing your goals.');
      return;
    }
    setError('');
    setSubmittedRef(`SLS-${String(4200 + message.trim().length * 7).slice(0, 4)}`);
  };

  return (
    <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left SLA and office metadata */}
      <div className="flex flex-col justify-between gap-6 lg:col-span-5">
        <div className="space-y-4">
          <Badge variant="primary" pill size="sm">
            Enterprise sales
          </Badge>
          <h2 className="text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-3xl">
            Talk with our solutions engineering team
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Get custom volume pricing, dedicated onboarding, security questionnaires, and architecture reviews tailored
            to your organization.
          </p>

          <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2 lg:grid-cols-1">
            <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-3.5">
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-primary"
                style={{ backgroundColor: 'color-mix(in srgb, var(--primary) 12%, transparent)' }}
              >
                <Clock className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <div className="text-xs font-semibold text-foreground">Under 2-hour SLA</div>
                <div className="text-xs text-muted-foreground">Average first response on business days</div>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-3.5">
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-success"
                style={{ backgroundColor: 'color-mix(in srgb, var(--success) 12%, transparent)' }}
              >
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <div className="text-xs font-semibold text-foreground">Security &amp; compliance ready</div>
                <div className="text-xs text-muted-foreground">SOC 2 Type II, ISO 27001, DPA &amp; BAA</div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-3 rounded-xl border border-border bg-card p-4">
          <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
            <div className="flex items-center gap-2 text-xs font-medium text-foreground">
              <Mail className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
              sales@northstar.example
            </div>
            <button
              type="button"
              onClick={() => {
                handleCopySales().catch(() => undefined);
              }}
              className="inline-flex items-center gap-1 rounded-md border border-border bg-background px-2 py-1 text-[11px] font-medium text-muted-foreground hover:text-foreground"
            >
              {copiedEmail ? <Check className="h-3 w-3 text-success" aria-hidden="true" /> : <Copy className="h-3 w-3" aria-hidden="true" />}
              {copiedEmail ? 'Copied' : 'Copy'}
            </button>
          </div>
          <ul className="space-y-2">
            {OFFICES.map((office) => (
              <li key={office.city} className="flex items-center gap-2 text-xs">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
                <span className="font-medium text-foreground">{office.city}</span>
                <span className="truncate text-muted-foreground">{office.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Right structured inquiry form */}
      <Card className="lg:col-span-7 shadow-sm">
        <CardContent className="p-6 sm:p-7">
          {submittedRef ? (
            <div className="space-y-4 py-6">
              <Alert variant="success" role="status">
                <AlertHeader>
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 className="h-4 w-4" aria-hidden="true" />
                    Inquiry received · Ref {submittedRef}
                  </span>
                </AlertHeader>
                <AlertBody>
                  Thanks, {firstName}. Our solutions team will reach out to {email} within two business hours.
                </AlertBody>
              </Alert>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setSubmittedRef(null);
                  setMessage('');
                }}
              >
                Send another inquiry
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {error && (
                <Alert variant="danger" role="alert">
                  <AlertBody className="mt-0">{error}</AlertBody>
                </Alert>
              )}

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor={firstId} className="block text-xs font-medium text-foreground">
                    First name
                  </label>
                  <input
                    id={firstId}
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Jordan"
                    className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor={lastId} className="block text-xs font-medium text-foreground">
                    Last name
                  </label>
                  <input
                    id={lastId}
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Patel"
                    className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor={emailId} className="block text-xs font-medium text-foreground">
                    Work email
                  </label>
                  <input
                    id={emailId}
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jordan@acme.com"
                    className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor={companyId} className="block text-xs font-medium text-foreground">
                    Company
                  </label>
                  <input
                    id={companyId}
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Acme Corp"
                    className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor={sizeId} className="block text-xs font-medium text-foreground">
                    Team size
                  </label>
                  <select
                    id={sizeId}
                    value={teamSize}
                    onChange={(e) => setTeamSize(e.target.value)}
                    className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"
                  >
                    <option value="1-50">1–50 employees</option>
                    <option value="51-200">51–200 employees</option>
                    <option value="201-1000">201–1,000 employees</option>
                    <option value="1000+">1,000+ employees</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <span id={topicLabelId} className="block text-xs font-medium text-foreground">
                    Primary topic
                  </span>
                  <Dropdown value={topic} onValueChange={setTopic}>
                    <Dropdown.Trigger aria-labelledby={topicLabelId} className="h-9 w-full rounded-lg">
                      <Dropdown.Value placeholder="Choose a topic" />
                    </Dropdown.Trigger>
                    <Dropdown.Content>
                      <Dropdown.Item value="enterprise">Enterprise licensing</Dropdown.Item>
                      <Dropdown.Item value="sla">Custom SLA &amp; uptime</Dropdown.Item>
                      <Dropdown.Item value="security">Security review</Dropdown.Item>
                      <Dropdown.Item value="migration">Migration assistance</Dropdown.Item>
                    </Dropdown.Content>
                  </Dropdown>
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor={messageId} className="block text-xs font-medium text-foreground">
                  How can we help?
                </label>
                <textarea
                  id={messageId}
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your timeline, expected seat count, and any compliance requirements…"
                  className="w-full resize-y rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"
                />
              </div>

              <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-[11px] text-muted-foreground">
                  No spam. Used only to respond to this inquiry.
                </span>
                <Button type="submit" variant="primary" className="justify-center">
                  Request consultation
                </Button>
              </div>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default FormContactSales;
