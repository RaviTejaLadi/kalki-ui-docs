import { useState } from 'react';
import { Badge, LinkBar, LinkBarContent, LinkBarLink } from 'kalki-ui';

export default function ReleaseNotesTabStrip() {
  const [url, setUrl] = useState('/added');
  return (
    <div className="mx-auto w-full max-w-xl space-y-3 rounded-2xl border border-border bg-card p-5">
      <LinkBar activeUrl={url} onUrlChange={setUrl}>
        <LinkBarContent>
          <LinkBarLink to="/added" onClick={(e) => e.preventDefault()}>Added</LinkBarLink>
          <LinkBarLink to="/fixed" onClick={(e) => e.preventDefault()}>Fixed</LinkBarLink>
          <LinkBarLink to="/docs" onClick={(e) => e.preventDefault()}>Docs</LinkBarLink>
        </LinkBarContent>
      </LinkBar>
      <div className="flex items-center justify-between rounded-xl bg-muted/40 p-4 text-xs">
        <span>Active view: <strong className="font-mono">{url}</strong></span>
        <Badge variant="success" pill size="sm">v3.3.0</Badge>
      </div>
    </div>
  );
}
