import { CompareSlider, DownloadTrigger, FileButton } from 'kalki-ui';

export default function QuickFileExportRow() {
  return (
    <div className="mx-auto w-full max-w-xl space-y-4 rounded-2xl border border-border bg-card p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <FileButton accept="image/*" onChange={() => {}}>
          {({ onClick }) => (
            <button type="button" onClick={onClick} className="cursor-pointer rounded-lg border border-border bg-muted/60 px-3 py-1.5 text-xs font-medium hover:bg-muted">
              Import Asset
            </button>
          )}
        </FileButton>
        <DownloadTrigger data="exported preset" filename="preset.txt" mimeType="text/plain">Export Preset</DownloadTrigger>
      </div>
      <CompareSlider
        className="h-32 w-full rounded-xl border border-border"
        first={<div className="flex h-full items-center bg-slate-900 pl-4 text-xs font-semibold text-white">Before</div>}
        second={<div className="flex h-full items-center justify-end bg-white pr-4 text-xs font-semibold text-slate-900">After</div>}
      />
    </div>
  );
}
