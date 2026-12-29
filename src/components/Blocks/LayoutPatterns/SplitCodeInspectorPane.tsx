import { CopyButton, Splitter, SplitterPane } from 'kalki-ui';

export default function SplitCodeInspectorPane() {
  return (
    <div className="mx-auto h-40 w-full max-w-2xl overflow-hidden rounded-2xl border border-border bg-card">
      <Splitter>
        <SplitterPane initialSize="45%" className="flex items-center justify-center p-4 text-xs font-medium">
          Drag Divider →
        </SplitterPane>
        <SplitterPane className="flex flex-col items-start justify-center gap-2 bg-muted/35 p-4">
          <code className="font-mono text-xs text-foreground">npm install kalki-ui</code>
          <CopyButton value="npm install kalki-ui" label="Copy" copiedLabel="Copied!" />
        </SplitterPane>
      </Splitter>
    </div>
  );
}
