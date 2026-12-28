import { Fragment, useState } from 'react';
import { Check, Minus } from 'lucide-react';
import { Badge, Button, Table, TableBody, TableCell, TableHead, TableRow } from 'kalki-ui';

type CellValue = boolean | string;

interface MatrixGroup {
  category: string;
  rows: {
    label: string;
    hint?: string;
    free: CellValue;
    pro: CellValue;
    enterprise: CellValue;
  }[];
}

const MATRIX_GROUPS: MatrixGroup[] = [
  {
    category: 'Workspace & Collaboration',
    rows: [
      { label: 'Active projects', free: '3', pro: 'Unlimited', enterprise: 'Unlimited' },
      { label: 'Team members', free: 'Up to 3', pro: 'Up to 25', enterprise: 'Unlimited' },
      { label: 'Branch preview links', free: true, pro: true, enterprise: true },
      { label: 'Approval workflows', free: false, pro: true, enterprise: true },
    ],
  },
  {
    category: 'Platform & Performance',
    rows: [
      { label: 'Monthly API requests', free: '50k', pro: '2M', enterprise: 'Custom' },
      { label: 'Global edge regions', free: '2', pro: '18', enterprise: '35+' },
      { label: 'Custom webhook retries', free: false, pro: true, enterprise: true },
      { label: 'Dedicated compute pool', free: false, pro: false, enterprise: true },
    ],
  },
  {
    category: 'Security & Governance',
    rows: [
      { label: 'Two-factor authentication', free: true, pro: true, enterprise: true },
      { label: 'Role-based access control', free: false, pro: 'Basic', enterprise: 'Granular' },
      { label: 'SAML SSO & SCIM provisioning', free: false, pro: false, enterprise: true },
      { label: 'Audit log retention', free: '7 days', pro: '90 days', enterprise: '7 years' },
    ],
  },
];

function MatrixCell({ value, highlight }: { value: CellValue; highlight?: boolean }) {
  if (typeof value === 'boolean') {
    return value ? (
      <span
        className={`inline-flex h-5 w-5 items-center justify-center rounded-full ${
          highlight ? 'bg-primary text-primary-foreground' : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400'
        }`}
        aria-label="Included"
      >
        <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
      </span>
    ) : (
      <span
        className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-muted text-muted-foreground"
        aria-label="Not included"
      >
        <Minus className="h-3 w-3" aria-hidden="true" />
      </span>
    );
  }
  return <span className={`text-xs tabular-nums ${highlight ? 'font-semibold text-foreground' : 'text-foreground'}`}>{value}</span>;
}

export default function PricingComparisonTable() {
  const [annual, setAnnual] = useState(true);
  const [chosen, setChosen] = useState<string>('pro');

  return (
    <section className="w-full bg-background px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Badge variant="outline" size="sm" pill>
              Feature matrix
            </Badge>
            <h2 className="mt-3 text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl">
              Compare every plan side by side
            </h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Every capability, quota, and security guarantee across Free, Pro, and Enterprise.
            </p>
          </div>

          <div className="inline-flex w-fit items-center rounded-lg border border-border bg-card p-0.5 shadow-sm">
            <button
              type="button"
              aria-pressed={!annual}
              onClick={() => setAnnual(false)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                !annual ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              aria-pressed={annual}
              onClick={() => setAnnual(true)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                annual ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Annual (-20%)
            </button>
          </div>
        </div>

        <div className="mt-8 overflow-x-auto rounded-2xl border border-border bg-card shadow-sm">
          <Table className="w-full min-w-[680px] border-collapse">
            <TableHead className="sticky top-0 z-10 bg-card">
              <TableRow className="border-b border-border">
                <TableCell isHeader scope="col" className="w-[34%] px-5 py-5 text-left align-bottom">
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Plan capabilities
                  </span>
                </TableCell>
                <TableCell isHeader scope="col" className="w-[22%] px-4 py-5 text-center align-top">
                  <div className="text-sm font-semibold text-foreground">Free</div>
                  <div className="mt-1 text-2xl font-bold tabular-nums text-foreground">$0</div>
                  <div className="text-[11px] font-normal text-muted-foreground">Forever free</div>
                  <div className="mt-3">
                    <Button
                      type="button"
                      size="xs"
                      variant={chosen === 'free' ? 'secondary' : 'outline'}
                      onClick={() => setChosen('free')}
                    >
                      {chosen === 'free' ? 'Selected' : 'Get started'}
                    </Button>
                  </div>
                </TableCell>
                <TableCell
                  isHeader
                  scope="col"
                  className="w-[22%] border-x border-border/70 bg-muted/40 px-4 py-5 text-center align-top"
                >
                  <div className="inline-flex items-center gap-1.5">
                    <span className="text-sm font-semibold text-foreground">Pro</span>
                    <Badge variant="primary" size="sm" pill>
                      Popular
                    </Badge>
                  </div>
                  <div className="mt-1 text-2xl font-bold tabular-nums text-foreground">
                    ${annual ? 39 : 49}
                  </div>
                  <div className="text-[11px] font-normal text-muted-foreground">
                    per seat / {annual ? 'mo billed yearly' : 'month'}
                  </div>
                  <div className="mt-3">
                    <Button
                      type="button"
                      size="xs"
                      variant={chosen === 'pro' ? 'primary' : 'outline'}
                      onClick={() => setChosen('pro')}
                    >
                      {chosen === 'pro' ? 'Current choice' : 'Choose Pro'}
                    </Button>
                  </div>
                </TableCell>
                <TableCell isHeader scope="col" className="w-[22%] px-4 py-5 text-center align-top">
                  <div className="text-sm font-semibold text-foreground">Enterprise</div>
                  <div className="mt-1 text-2xl font-bold text-foreground">Custom</div>
                  <div className="text-[11px] font-normal text-muted-foreground">Annual contract</div>
                  <div className="mt-3">
                    <Button
                      type="button"
                      size="xs"
                      variant={chosen === 'enterprise' ? 'dark' : 'outline'}
                      onClick={() => setChosen('enterprise')}
                    >
                      {chosen === 'enterprise' ? 'Selected' : 'Contact sales'}
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {MATRIX_GROUPS.map((group) => (
                <Fragment key={group.category}>
                  <TableRow className="bg-muted/50">
                    <TableCell
                      isHeader
                      scope="rowgroup"
                      colSpan={4}
                      className="px-5 py-2.5 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground"
                    >
                      {group.category}
                    </TableCell>
                  </TableRow>
                  {group.rows.map((row) => (
                    <TableRow key={row.label} className="border-t border-border/70 transition-colors hover:bg-muted/25">
                      <TableCell className="px-5 py-3.5 text-left text-xs font-medium text-foreground">
                        {row.label}
                      </TableCell>
                      <TableCell className="px-4 py-3.5 text-center">
                        <MatrixCell value={row.free} />
                      </TableCell>
                      <TableCell className="border-x border-border/60 bg-muted/20 px-4 py-3.5 text-center">
                        <MatrixCell value={row.pro} highlight />
                      </TableCell>
                      <TableCell className="px-4 py-3.5 text-center">
                        <MatrixCell value={row.enterprise} />
                      </TableCell>
                    </TableRow>
                  ))}
                </Fragment>
              ))}
            </TableBody>
          </Table>
        </div>

        <p role="status" className="mt-4 text-right text-xs text-muted-foreground">
          Selected tier: <strong className="font-semibold capitalize text-foreground">{chosen}</strong> ({annual ? 'Annual billing' : 'Monthly billing'})
        </p>
      </div>
    </section>
  );
}
