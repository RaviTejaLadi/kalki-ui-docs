import { Divider, Mark } from 'kalki-ui';

export default function ChangelogDiffMarksCard() {
  return (
    <div className="mx-auto w-full max-w-lg space-y-2.5 rounded-2xl border border-border bg-card p-5 text-xs leading-relaxed">
      <h3 className="text-sm font-semibold text-foreground">Release Highlights</h3>
      <Divider />
      <p><Mark variant="success">Added</Mark> 100 new real-world UI blocks across 10 categories.</p>
      <p><Mark variant="primary">Improved</Mark> AppShell containment and hover-only scrollbars.</p>
      <p><Mark variant="danger">Removed</Mark> Popover arrow prop in favor of clean macOS glass panels.</p>
    </div>
  );
}
