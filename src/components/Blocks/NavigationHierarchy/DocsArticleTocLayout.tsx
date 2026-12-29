import { useState } from 'react';
import { Blockquote, TableOfContents } from 'kalki-ui';

const LINKS = [
  { id: 'intro', label: 'Introduction', depth: 1 },
  { id: 'tokens', label: 'Design Tokens', depth: 2 },
  { id: 'deploy', label: 'Deployment', depth: 1 },
];

export default function DocsArticleTocLayout() {
  const [active, setActive] = useState('tokens');
  return (
    <div className="mx-auto grid w-full max-w-2xl gap-5 rounded-2xl border border-border bg-card p-5 sm:grid-cols-[1fr_180px]">
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-foreground">Section: {active}</h3>
        <Blockquote cite="Docs Guide">Keep documentation sections scannable and anchored cleanly.</Blockquote>
      </div>
      <TableOfContents size="sm" activeId={active} links={LINKS} onLinkClick={(l) => setActive(l.id)} />
    </div>
  );
}
