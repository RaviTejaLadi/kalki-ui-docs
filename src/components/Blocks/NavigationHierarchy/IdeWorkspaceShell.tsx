import { AppShell, Tree } from 'kalki-ui';
import { FileText, Folder } from 'lucide-react';

export default function IdeWorkspaceShell() {
  return (
    <div className="mx-auto h-64 w-full max-w-2xl overflow-hidden rounded-2xl border border-border bg-background">
      <AppShell layout="alt" header={{ height: 34, position: 'static' }} footer={{ height: 26, position: 'static' }} navbar={{ width: 175, breakpoint: 'sm' }} padding="sm">
        <AppShell.Header className="px-3 font-mono text-[11px] font-semibold">App.tsx</AppShell.Header>
        <AppShell.Navbar className="p-2">
          <Tree size="sm" defaultExpandedValues={['src']} data={[{ value: 'src', label: 'src', icon: <Folder size={13} />, children: [{ value: 'app', label: 'App.tsx', icon: <FileText size={13} /> }] }]} />
        </AppShell.Navbar>
        <AppShell.Main className="font-mono text-xs text-muted-foreground">export const App = () =&gt; &lt;main /&gt;;</AppShell.Main>
        <AppShell.Footer className="px-3 font-mono text-[10px] text-muted-foreground">TypeScript · UTF-8 · LF</AppShell.Footer>
      </AppShell>
    </div>
  );
}
