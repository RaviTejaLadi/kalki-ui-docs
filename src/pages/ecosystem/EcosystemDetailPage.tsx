import { Fragment, type ReactNode } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Globe, Sparkles } from 'lucide-react';
import { Badge } from 'kalki-ui';
import Head from '@/components/Head';
import { ecosystemPackages, getEcosystemPackage } from './ecosystemData';
import { EcosystemVisualPreview } from './EcosystemVisualPreview';

function renderInlineCode(text: string): ReactNode[] {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, idx) =>
    part.startsWith('`') && part.endsWith('`') ? (
      <code key={idx} className="docs-inline-code">
        {part.slice(1, -1)}
      </code>
    ) : (
      <Fragment key={idx}>{part}</Fragment>
    )
  );
}

const EcosystemDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const pkg = getEcosystemPackage(slug);

  if (!pkg) {
    return <Navigate to="/ecosystem" replace />;
  }

  const others = ecosystemPackages.filter((item) => item.slug !== pkg.slug);

  return (
    <div className="docs-width py-10 sm:py-14">
      <Head title={`${pkg.name} — Ecosystem`} description={pkg.description} />

      <div className="mb-6 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        <Link to="/ecosystem" className="inline-flex items-center gap-1 transition-colors hover:text-foreground">
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          Ecosystem
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-foreground">{pkg.name}</span>
      </div>

      {/* Split Hero with Large Live Visual Preview */}
      <section className="relative overflow-hidden rounded-2xl border border-border/85 bg-card/90 p-6 shadow-[var(--docs-shadow-card)] sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(ellipse 65% 85% at 85% 0%, ${pkg.accent}1f, transparent 60%)`,
          }}
        />
        <div
          aria-hidden="true"
          className="docs-dot-grid-fade pointer-events-none absolute -right-10 -top-10 h-56 w-80 opacity-45"
        />

        <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3">
              <span
                aria-hidden="true"
                className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-sm font-bold text-white shadow-sm"
                style={{ backgroundColor: pkg.accent }}
              >
                {pkg.shortName.slice(0, 2).toUpperCase()}
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl">
                    {pkg.name}
                  </h1>
                  <Badge variant="primary" pill size="sm">
                    {pkg.category}
                  </Badge>
                </div>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Globe className="size-3.5 shrink-0" aria-hidden="true" />
                  <a
                    href={pkg.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="truncate hover:text-[var(--docs-accent)] hover:underline"
                  >
                    {pkg.url}
                  </a>
                </p>
              </div>
            </div>

            <p className="mt-5 text-base font-medium leading-snug text-foreground">{pkg.tagline}</p>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{pkg.description}</p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={pkg.url}
                target="_blank"
                rel="noopener noreferrer"
                className="docs-action docs-action-primary"
              >
                Open Official Docs
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              <Link to="/components" className="docs-action docs-action-secondary">
                Browse Kalki UI
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <EcosystemVisualPreview slug={pkg.slug} accent={pkg.accent} large />
          </div>
        </div>
      </section>

      {/* Capabilities & Use Cases */}
      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <section className="docs-elevated-card relative overflow-hidden p-6">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-1"
            style={{ background: `linear-gradient(90deg, ${pkg.accent}, ${pkg.accent}40)` }}
          />
          <h2 className="text-base font-semibold tracking-[-0.015em] text-foreground">Key Capabilities</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            {pkg.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0" style={{ color: pkg.accent }} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="docs-elevated-card relative overflow-hidden p-6">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-1"
            style={{ background: `linear-gradient(90deg, ${pkg.accent}40, ${pkg.accent})` }}
          />
          <h2 className="text-base font-semibold tracking-[-0.015em] text-foreground">Common Real-World Use Cases</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            {pkg.useCases.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Sparkles className="mt-0.5 size-4 shrink-0" style={{ color: pkg.accent }} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Integration Note */}
      <section className="mt-6 flex flex-col gap-4 rounded-2xl border border-border/80 bg-muted/35 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="docs-eyebrow mb-1">Integration Note</p>
          <h2 className="text-base font-semibold text-foreground">Using alongside Kalki UI</h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            {renderInlineCode(pkg.integrationTip)}
          </p>
        </div>
        <Link to="/blocks" className="docs-action docs-action-secondary shrink-0">
          Explore Blocks
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </Link>
      </section>

      {/* Sibling Sub-Packages */}
      <section className="mt-10 border-t border-border/75 pt-8">
        <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
          Other Ecosystem Sub-Packages
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {others.map((item) => (
            <Link
              key={item.slug}
              to={`/ecosystem/${item.slug}`}
              className="docs-elevated-card group flex flex-col gap-2 p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  aria-hidden="true"
                  className="inline-flex h-6 w-6 items-center justify-center rounded-md text-[9.5px] font-bold text-white"
                  style={{ backgroundColor: item.accent }}
                >
                  {item.shortName.slice(0, 2).toUpperCase()}
                </span>
                <span className="text-[10.5px] font-medium text-muted-foreground">{item.category}</span>
              </div>
              <p className="text-sm font-semibold text-foreground transition-colors group-hover:text-[var(--docs-accent)]">
                {item.shortName}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default EcosystemDetailPage;
