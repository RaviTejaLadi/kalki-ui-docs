import { useState } from 'react';
import { Badge, Button, DownloadTrigger, PDFViewer } from 'kalki-ui';

export default function ContractPdfWorkbench() {
  const [open, setOpen] = useState(false);
  return (
    <div className="mx-auto w-full max-w-2xl space-y-3 rounded-2xl border border-border bg-card p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-foreground">Master Services Agreement.pdf</h3>
          <p className="text-xs text-muted-foreground">Signed copy · 4 pages</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="success" pill size="sm">Verified</Badge>
          <DownloadTrigger data="MSA Summary" filename="msa.txt" mimeType="text/plain">Download</DownloadTrigger>
        </div>
      </div>
      {open ? (
        <PDFViewer src="data:text/html;charset=utf-8,<body style='font-family:system-ui;padding:24px'><h3>MSA Document Preview</h3><p>Pass any PDF URL or blob URI to render natively.</p></body>" title="MSA.pdf" height={220} />
      ) : (
        <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-border bg-muted/25 p-8 text-center">
          <p className="text-xs text-muted-foreground">Document frame stays unloaded until opened.</p>
          <Button size="sm" variant="primary" onClick={() => setOpen(true)}>Load Preview</Button>
        </div>
      )}
    </div>
  );
}
