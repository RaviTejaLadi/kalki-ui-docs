import { useState } from 'react';
import { Button, Mentions, Persona } from 'kalki-ui';

export default function TeamMentionComposer() {
  const [text, setText] = useState('Cc @alice on #');
  return (
    <div className="mx-auto w-full max-w-md space-y-3 rounded-2xl border border-border bg-card p-5">
      <Persona name="Ravi Teja" description="Commenting on Release v3.3" initials="RT" status="online" size="sm" />
      <Mentions prefix={['@', '#']} data={['alice', 'bob', 'maya', 'design-ops', 'release']} value={text} onChange={setText} rows={3} />
      <div className="flex justify-end"><Button variant="primary" size="xs">Post Comment</Button></div>
    </div>
  );
}
