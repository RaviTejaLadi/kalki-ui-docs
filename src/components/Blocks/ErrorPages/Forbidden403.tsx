import React, { useState } from 'react';
import {
  Badge,
  Button,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from 'kalki-ui';
import { Check, Lock, ShieldAlert, X } from 'lucide-react';

interface PermissionRow {
  capability: string;
  scope: string;
  viewer: boolean;
  admin: boolean;
}

const MATRIX_ROWS: PermissionRow[] = [
  { capability: 'View invoice history', scope: 'Read-only', viewer: true, admin: true },
  { capability: 'Download CSV receipts', scope: 'Export', viewer: true, admin: true },
  { capability: 'Update payment method', scope: 'Billing write', viewer: false, admin: true },
  { capability: 'Manage workspace seats', scope: 'Member admin', viewer: false, admin: true },
  { capability: 'Delete workspace', scope: 'Destructive', viewer: false, admin: true },
];

const REASONS = [
  'Need to update company billing card',
  'Auditing quarterly seat invoices',
  'Temporary coverage for team lead',
];

const Forbidden403: React.FC = () => {
  const [requestOpen, setRequestOpen] = useState(false);
  const [selectedReason, setSelectedReason] = useState(REASONS[0]);
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="mx-auto w-full max-w-4xl text-foreground">
      {/* Top Role Mismatch Header */}
      <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-500/25 bg-amber-500/10 text-warning">
            <ShieldAlert className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="warning" size="sm" pill>
                403 Forbidden
              </Badge>
              <span className="font-mono text-xs text-muted-foreground">/settings/billing/invoices</span>
            </div>
            <h2 className="mt-1.5 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
              Higher role permissions required
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Your account is signed in with <strong className="font-semibold text-foreground">Viewer</strong> access,
              while this screen requires <strong className="font-semibold text-foreground">Workspace Admin</strong>.
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 self-start rounded-xl border border-border bg-background px-3 py-2 sm:self-center">
          <div className="text-right">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Current</p>
            <p className="text-xs font-semibold text-foreground">Viewer</p>
          </div>
          <span className="text-muted-foreground" aria-hidden="true">
            →
          </span>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Required</p>
            <p className="text-xs font-semibold text-warning">Admin</p>
          </div>
        </div>
      </div>

      {/* Permission Comparison Table */}
      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="flex items-center justify-between border-b border-border bg-muted/40 px-5 py-3">
          <h3 className="text-sm font-semibold text-foreground">Role access matrix</h3>
          <span className="text-xs text-muted-foreground">Comparing current vs required scopes</span>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHead>
              <TableRow>
                <TableCell isHeader scope="col">
                  Capability
                </TableCell>
                <TableCell isHeader scope="col">
                  Scope
                </TableCell>
                <TableCell isHeader scope="col" className="text-center">
                  Your Role (Viewer)
                </TableCell>
                <TableCell isHeader scope="col" className="text-center">
                  Required (Admin)
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {MATRIX_ROWS.map((row) => (
                <TableRow key={row.capability}>
                  <TableCell className="font-medium text-foreground">{row.capability}</TableCell>
                  <TableCell>
                    <Badge variant="outline" size="sm" pill>
                      {row.scope}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center">
                    {row.viewer ? (
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-emerald-500/25 bg-emerald-500/10 text-success">
                        <Check className="h-3.5 w-3.5" aria-label="Allowed" />
                      </span>
                    ) : (
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-rose-500/25 bg-rose-500/10 text-danger">
                        <X className="h-3.5 w-3.5" aria-label="Denied" />
                      </span>
                    )}
                  </TableCell>
                  <TableCell className="text-center">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-emerald-500/25 bg-emerald-500/10 text-success">
                      <Check className="h-3.5 w-3.5" aria-label="Allowed" />
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Access Request Toggle Panel */}
        <div className="border-t border-border bg-muted/25 p-5">
          {submitted ? (
            <div
              role="status"
              className="flex flex-col gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-2.5 text-xs text-emerald-800 dark:text-emerald-300">
                <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Access request sent to workspace admins</p>
                  <p className="mt-0.5 opacity-90">Reason: {selectedReason}</p>
                </div>
              </div>
              <Button
                type="button"
                variant="outline"
                size="xs"
                onClick={() => {
                  setSubmitted(false);
                  setRequestOpen(false);
                }}
              >
                Withdraw
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Need temporary elevation? Notify the workspace owners for approval.</span>
                </div>
                <Button
                  type="button"
                  variant={requestOpen ? 'outline' : 'primary'}
                  size="sm"
                  onClick={() => setRequestOpen((prev) => !prev)}
                >
                  {requestOpen ? 'Cancel request' : 'Request Admin access'}
                </Button>
              </div>

              {requestOpen && (
                <div className="space-y-3 rounded-xl border border-border bg-card p-4">
                  <fieldset className="space-y-2">
                    <legend className="text-xs font-semibold text-foreground">Select a reason for access</legend>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {REASONS.map((reason) => {
                        const active = selectedReason === reason;
                        return (
                          <button
                            key={reason}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setSelectedReason(reason)}
                            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                              active
                                ? 'border-blue-500/40 bg-blue-500/10 text-primary'
                                : 'border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground'
                            }`}
                          >
                            {reason}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                  <div className="flex justify-end">
                    <Button type="button" variant="primary" size="sm" onClick={() => setSubmitted(true)}>
                      Send approval request
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Forbidden403;
