import { ExternalLink, Code, Info } from 'lucide-react';
import { ComponentMeta, statusProps } from '../types/ComponentMeta';

interface ComponentMetaCardProps {
  meta: ComponentMeta;
}

export default function ComponentMetaCard({ meta }: ComponentMetaCardProps) {
  const entries = Object.entries(meta).filter(([, v]) => v !== undefined && v !== '');

  // Status badge styling
  const getStatusBadgeStyle = (status: statusProps) => {
    switch (status) {
      case 'stable':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'beta':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'deprecated':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      case 'experimental':
        return 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300';
    }
  };

  // Format label function
  const formatLabel = (key: string): string => {
    return key
      .replace(/([a-z])([A-Z])/g, '$1 $2')
      .replace(/_/g, ' ')
      .replace(/\b\w/g, (char) => char.toUpperCase());
  };

  // Render value based on key type
  const renderValue = (key: string, value: string) => {
    if (key === 'status') {
      return (
        <span
          className={`px-2 py-1 text-xs font-medium rounded-full inline-flex items-center ${getStatusBadgeStyle(
            value as statusProps
          )}`}
        >
          <span
            className={`mr-1 w-2 h-2 rounded-full ${
              value === 'stable'
                ? 'bg-green-500'
                : value === 'deprecated'
                ? 'bg-red-500'
                : value === 'beta'
                ? 'bg-blue-500'
                : 'bg-amber-500'
            }`}
          />
          {value}
        </span>
      );
    }

    if (key === 'import' || key === 'source') {
      return (
        <div className="font-mono bg-gray-100 dark:bg-gray-800/60 rounded px-2 py-1 text-xs overflow-x-auto">
          {value}
        </div>
      );
    }

    if (key === 'createAnIssue') {
      return (
        <a
          href={value}
          className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 inline-flex items-center transition-colors"
          target="_blank"
          rel="noopener noreferrer"
        >
          <ExternalLink size={14} className="mr-1" />
          Create issue
        </a>
      );
    }

    return Array.isArray(value) ? value.join(', ') : value;
  };

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border/85 bg-card shadow-[var(--docs-shadow-card)]">
      <div className="flex items-center justify-between border-b border-border/75 bg-muted/35 px-5 py-3.5">
        <h2 className="flex items-center text-sm font-semibold text-foreground">
          <Info size={16} className="mr-2 text-[var(--docs-accent)]" aria-hidden="true" />
          Component Metadata
        </h2>
        {meta.componentName && (
          <div className="rounded-full border border-border/80 bg-card px-2.5 py-0.5 font-mono text-xs font-medium text-foreground">
            {meta.componentName}
          </div>
        )}
      </div>

      <div className="p-5">
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {entries.map(([key, value]) => (
            <div
              key={key}
              className="group space-y-1.5 rounded-xl border border-border/60 bg-background/50 p-3 transition-colors hover:border-[var(--docs-accent)]/35 hover:bg-muted/30"
            >
              <dt className="flex items-center text-xs font-medium text-muted-foreground">
                <Code size={13} className="mr-1.5 opacity-70" aria-hidden="true" />
                {formatLabel(key)}
              </dt>
              <dd className="break-words text-sm text-foreground">{renderValue(key, value)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
