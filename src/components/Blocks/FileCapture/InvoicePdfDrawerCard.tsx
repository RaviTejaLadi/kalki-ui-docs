import { useState } from 'react';
import { Badge, Button, PDFViewer } from 'kalki-ui';

export default function InvoicePdfDrawerCard() {
  const [show, setShow] = useState(false);
  return (
    <div className="mx-auto w-full max-w-xl space-y-3 rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-mono text-xs text-muted-foreground">INV-2026-12</p>
          <h3 className="text-base font-bold text-foreground">$240.00 Paid</h3>
        </div>
        <Badge variant="success" pill size="sm">Settled</Badge>
      </div>
      <Button size="sm" variant="outline" onClick={() => setShow((s) => !s)}>{show ? 'Hide PDF' : 'View Statement PDF'}</Button>
      {show ? <PDFViewer src="data:text/html;charset=utf-8,<body style='font-family:system-ui;padding:20px'><h4>Invoice INV-2026-12</h4><p>Total Paid: $240.00</p></body>" title="Invoice.pdf" height={180} /> : null}
    </div>
  );
}
