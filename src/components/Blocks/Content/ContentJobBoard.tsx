import React, { useMemo, useState } from 'react';
import { Badge, Button } from 'kalki-ui';
import {
  Briefcase,
  Check,
  ChevronDown,
  ChevronUp,
  Globe,
  MapPin,
  Search,
} from 'lucide-react';

type Department = 'Engineering' | 'Design' | 'Product';

interface JobOpening {
  id: string;
  title: string;
  department: Department;
  location: string;
  remote: boolean;
  type: string;
  salary: string;
  summary: string;
  highlights: string[];
}

const DEPARTMENTS: Array<'All' | Department> = ['All', 'Engineering', 'Design', 'Product'];

const JOBS: JobOpening[] = [
  {
    id: 'staff-ui-eng',
    title: 'Staff UI Systems Engineer',
    department: 'Engineering',
    location: 'San Francisco / Remote (US & EU)',
    remote: true,
    type: 'Full-time',
    salary: '$185k – $220k',
    summary: 'Architect accessible React primitives, keyboard interactions, and zero-runtime styling pipelines.',
    highlights: ['6+ years TypeScript & React', 'Deep ARIA & focus-management fluency', 'Design systems tooling experience'],
  },
  {
    id: 'edge-infra-eng',
    title: 'Senior Edge Infrastructure Engineer',
    department: 'Engineering',
    location: 'New York, NY',
    remote: false,
    type: 'Full-time',
    salary: '$175k – $205k',
    summary: 'Keep documentation previews, package registries, and CI checks fast across global regions.',
    highlights: ['Node.js, Go, or Rust production services', 'CDN caching & observability', 'Zero-downtime rollouts'],
  },
  {
    id: 'design-systems-lead',
    title: 'Senior Product Designer, Systems',
    department: 'Design',
    location: 'Remote (Global)',
    remote: true,
    type: 'Full-time',
    salary: '$155k – $185k',
    summary: 'Shape typography scales, semantic dark-mode palettes, and tactile interaction details in Figma and code.',
    highlights: ['Strong visual craft & spacing intuition', 'Comfortable tweaking CSS variables', 'Portfolio of shipped web tools'],
  },
  {
    id: 'brand-motion-designer',
    title: 'Interactive Brand Designer',
    department: 'Design',
    location: 'London, UK',
    remote: false,
    type: 'Full-time',
    salary: '£90k – £115k',
    summary: 'Craft launch storytelling, crisp product diagrams, and subtle motion cues for developer releases.',
    highlights: ['SVG illustration & layout systems', 'Reduced-motion choreography', 'Cross-functional collaboration'],
  },
  {
    id: 'pm-devex',
    title: 'Product Manager, Developer Experience',
    department: 'Product',
    location: 'Remote (US & Canada)',
    remote: true,
    type: 'Full-time',
    salary: '$165k – $195k',
    summary: 'Own our CLI scaffolding roadmap, block catalog discovery, and enterprise adoption metrics.',
    highlights: ['Developer tools or API PM background', 'Clear technical writing skills', 'Strong customer research habits'],
  },
];

const ContentJobBoard: React.FC = () => {
  const [department, setDepartment] = useState<'All' | Department>('All');
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [query, setQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>('staff-ui-eng');
  const [applied, setApplied] = useState<Record<string, boolean>>({});

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return JOBS.filter((job) => {
      if (department !== 'All' && job.department !== department) return false;
      if (remoteOnly && !job.remote) return false;
      if (!q) return true;
      return `${job.title} ${job.department} ${job.location} ${job.summary}`.toLowerCase().includes(q);
    });
  }, [department, remoteOnly, query]);

  const grouped = useMemo(() => {
    const list: Department[] = ['Engineering', 'Design', 'Product'];
    return list
      .map((dept) => ({ dept, roles: filtered.filter((job) => job.department === dept) }))
      .filter((section) => section.roles.length > 0);
  }, [filtered]);

  return (
    <section className="mx-auto w-full max-w-4xl text-foreground">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
            <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
            Careers
          </div>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Open positions
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Join a calm, craft-focused team building foundational web interfaces.
          </p>
        </div>

        <Badge variant="success" pill size="sm" className="self-start sm:self-auto">
          {filtered.length} open {filtered.length === 1 ? 'role' : 'roles'}
        </Badge>
      </div>

      {/* Filters Toolbar */}
      <div className="mb-6 space-y-3 rounded-xl border border-border bg-card p-4 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search roles or locations…"
              aria-label="Search open positions"
              className="h-9 w-full rounded-lg border border-border bg-background pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <button
            type="button"
            aria-pressed={remoteOnly}
            onClick={() => setRemoteOnly((prev) => !prev)}
            className={`inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors ${
              remoteOnly
                ? 'border-emerald-500/40 bg-emerald-500/10 text-success'
                : 'border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground'
            }`}
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            Remote only
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by department">
          {DEPARTMENTS.map((dept) => {
            const count =
              dept === 'All' ? JOBS.length : JOBS.filter((job) => job.department === dept).length;
            const selected = department === dept;
            return (
              <button
                key={dept}
                type="button"
                aria-pressed={selected}
                onClick={() => setDepartment(dept)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                  selected
                    ? 'border-blue-500/40 bg-blue-500/10 text-primary'
                    : 'border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
              >
                {dept}
                <span className="tabular-nums opacity-70">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Grouped Role List */}
      {grouped.length > 0 ? (
        <div className="space-y-6">
          {grouped.map(({ dept, roles }) => (
            <div key={dept}>
              <div className="mb-2.5 flex items-center justify-between border-b border-border pb-2">
                <h3 className="text-sm font-semibold text-foreground">{dept}</h3>
                <span className="font-mono text-xs tabular-nums text-muted-foreground">
                  {roles.length} {roles.length === 1 ? 'role' : 'roles'}
                </span>
              </div>

              <div className="space-y-2.5">
                {roles.map((job) => {
                  const isOpen = expandedId === job.id;
                  const isApplied = Boolean(applied[job.id]);
                  return (
                    <div
                      key={job.id}
                      className="overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-colors hover:border-blue-500/35"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setExpandedId(isOpen ? null : job.id)}
                        className="flex w-full flex-col gap-3 p-4 text-left sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm font-semibold text-foreground">{job.title}</span>
                            <Badge variant={job.remote ? 'success' : 'secondary'} size="sm" pill>
                              {job.remote ? 'Remote' : 'Hybrid'}
                            </Badge>
                          </div>
                          <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              {job.location}
                            </span>
                            <span>{job.type}</span>
                            <span className="font-medium tabular-nums text-foreground">{job.salary}</span>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-2 text-xs font-medium text-muted-foreground">
                          <span>{isOpen ? 'Hide details' : 'View role'}</span>
                          {isOpen ? (
                            <ChevronUp className="h-4 w-4" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="h-4 w-4" aria-hidden="true" />
                          )}
                        </div>
                      </button>

                      {isOpen && (
                        <div className="border-t border-border/70 bg-muted/35 p-4">
                          <p className="text-sm leading-relaxed text-muted-foreground">{job.summary}</p>
                          <ul className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-3">
                            {job.highlights.map((point) => (
                              <li
                                key={point}
                                className="flex items-start gap-1.5 rounded-lg border border-border/70 bg-card px-2.5 py-2 text-xs text-foreground"
                              >
                                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" aria-hidden="true" />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                            <span role="status" className="text-xs text-muted-foreground">
                              {isApplied
                                ? 'Application started — check your preview inbox.'
                                : 'No cover letter required. Share links to work you are proud of.'}
                            </span>
                            <Button
                              type="button"
                              variant={isApplied ? 'success' : 'primary'}
                              size="sm"
                              onClick={() => setApplied((prev) => ({ ...prev, [job.id]: true }))}
                            >
                              {isApplied ? 'Interest saved' : 'Apply for role'}
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-border bg-card px-6 py-12 text-center">
          <p className="text-sm font-semibold text-foreground">No matching roles found</p>
          <p className="mt-1 text-xs text-muted-foreground">Try clearing your search or turning off Remote only.</p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              setQuery('');
              setDepartment('All');
              setRemoteOnly(false);
            }}
            className="mt-4"
          >
            Reset filters
          </Button>
        </div>
      )}
    </section>
  );
};

export default ContentJobBoard;
