import { useState } from 'react';
import { Badge, Button } from 'kalki-ui';
import {
  Check,
  Download,
  FileCheck2,
  KeyRound,
  Lock,
  Minus,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';

const CERTIFICATIONS = [
  { name: 'SOC 2 Type II', scope: 'Security & Availability', cycle: 'Audited Q4 2026' },
  { name: 'ISO 27001', scope: 'ISMS Certified', cycle: 'Valid thru 2028' },
  { name: 'GDPR Ready', scope: 'EU Data Residency', cycle: 'DPA included' },
  { name: 'HIPAA BAA', scope: 'Healthcare Controls', cycle: 'Enterprise tier' },
];

const GUARANTEES = [
  {
    title: 'SSO & SAML 2.0',
    description: 'Enforce single sign-on via Okta, Entra ID, or Google Workspace with automatic SCIM provisioning.',
    icon: KeyRound,
    detail: 'Hardware MFA supported',
  },
  {
    title: 'End-to-End Encryption',
    description: 'Traffic is secured with TLS 1.3 and customer payloads are encrypted at rest with rotating KMS keys.',
    icon: Lock,
    detail: 'AES-256-GCM storage',
  },
  {
    title: 'Immutable Audit Logs',
    description: 'Every role edit, key rotation, and deployment promotion streams to tamper-evident JSON exports.',
    icon: FileCheck2,
    detail: '365-day retention',
  },
  {
    title: 'Granular RBAC',
    description: 'Scope access down to individual projects, billing settings, and production environment secrets.',
    icon: UserCheck,
    detail: 'Least-privilege defaults',
  },
];

const RBAC_MATRIX = [
  { capability: 'Manage billing & SSO', owner: true, admin: false, editor: false, viewer: false },
  { capability: 'Approve production deploys', owner: true, admin: true, editor: false, viewer: false },
  { capability: 'Create drafts & previews', owner: true, admin: true, editor: true, viewer: false },
  { capability: 'Inspect audit logs', owner: true, admin: true, editor: false, viewer: true },
];

const FeatureSecurityMatrix = () => {
  const [downloaded, setDownloaded] = useState(false);

  return (
    <section
      aria-labelledby="security-matrix-heading"
      className="w-full bg-background py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header banner */}
        <div className="mb-8 flex flex-col gap-5 rounded-2xl border border-border/85 bg-card p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex min-w-0 items-start gap-4">
            <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 ring-1 ring-inset ring-emerald-500/20 dark:bg-emerald-500/15 dark:text-emerald-400">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2
                  id="security-matrix-heading"
                  className="text-xl font-bold tracking-[-0.025em] text-foreground sm:text-2xl"
                >
                  Security built into the foundation
                </h2>
                <Badge variant="success" pill size="sm">
                  Verified 2026
                </Badge>
              </div>
              <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground">
                Independent audits, regional isolation, and role-based safeguards ready for regulated enterprise reviews.
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-col items-start gap-1.5 sm:items-end">
            <Button variant="outline" size="md" onClick={() => setDownloaded(true)}>
              {downloaded ? (
                <>
                  <Check className="h-4 w-4 text-success" aria-hidden="true" />
                  Trust pack ready
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download trust pack
                </>
              )}
            </Button>
            {downloaded && (
              <span className="text-[11px] text-muted-foreground" role="status">
                Sample PDF prepared for security review.
              </span>
            )}
          </div>
        </div>

        {/* Compliance seals */}
        <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.name}
              className="flex flex-col justify-between rounded-xl border border-border/80 bg-card p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-foreground">{cert.name}</span>
                <span className="h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              </div>
              <p className="mt-1 text-xs text-muted-foreground">{cert.scope}</p>
              <p className="mt-3 font-mono text-[11px] text-muted-foreground">{cert.cycle}</p>
            </div>
          ))}
        </div>

        {/* 2x2 guarantees */}
        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {GUARANTEES.map(({ title, description, icon: Icon, detail }) => (
            <article
              key={title}
              className="flex min-w-0 gap-4 rounded-2xl border border-border/80 bg-card p-5"
            >
              <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-muted text-foreground">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-semibold text-foreground">{title}</h3>
                  <Badge variant="outline" size="sm">
                    {detail}
                  </Badge>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* RBAC Matrix */}
        <div className="overflow-hidden rounded-2xl border border-border/80 bg-card">
          <div className="border-b border-border/75 px-5 py-3.5">
            <h3 className="text-sm font-semibold text-foreground">
              Default RBAC permission matrix
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-border/70 bg-muted/45 text-muted-foreground">
                  <th scope="col" className="px-5 py-3 font-medium">
                    Capability
                  </th>
                  <th scope="col" className="px-4 py-3 text-center font-medium">
                    Owner
                  </th>
                  <th scope="col" className="px-4 py-3 text-center font-medium">
                    Admin
                  </th>
                  <th scope="col" className="px-4 py-3 text-center font-medium">
                    Editor
                  </th>
                  <th scope="col" className="px-4 py-3 text-center font-medium">
                    Viewer
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {RBAC_MATRIX.map((row) => (
                  <tr key={row.capability} className="hover:bg-muted/25">
                    <th scope="row" className="px-5 py-3 font-medium text-foreground">
                      {row.capability}
                    </th>
                    {[row.owner, row.admin, row.editor, row.viewer].map((allowed, idx) => (
                      <td key={idx} className="px-4 py-3 text-center">
                        {allowed ? (
                          <Check
                            className="mx-auto h-4 w-4 text-success"
                            aria-label="Allowed"
                          />
                        ) : (
                          <Minus
                            className="mx-auto h-4 w-4 text-muted-foreground/50"
                            aria-label="Restricted"
                          />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureSecurityMatrix;
