import { CopyButton, DownloadTrigger, FilePreview } from 'kalki-ui';

export default function ArchiveDownloadPanel() {
  return (
    <div className="mx-auto w-full max-w-xl space-y-4 rounded-2xl border border-border bg-card p-5">
      <FilePreview src="/kalki-v3.3.zip" name="kalki-ui-v3.3.0.zip" sizeLabel="6.8 MB" />
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-muted/40 p-3">
        <span className="truncate font-mono text-[11px] text-muted-foreground">sha256: 9f4a8c...d71b</span>
        <div className="flex items-center gap-2">
          <CopyButton value="9f4a8c21d71b" label="Checksum" copiedLabel="Copied" />
          <DownloadTrigger data='{"version":"3.3.0"}' filename="manifest.json" mimeType="application/json">Export JSON</DownloadTrigger>
        </div>
      </div>
    </div>
  );
}
