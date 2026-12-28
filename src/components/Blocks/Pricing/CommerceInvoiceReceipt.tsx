import { useState } from 'react';
import { Check, CreditCard, Download, Printer } from 'lucide-react';
import { Badge, Button, Card, Table, TableBody, TableCell, TableHead, TableRow } from 'kalki-ui';

const LINE_ITEMS = [
  { description: 'Pro Workspace Subscription', period: 'Mar 1 – Mar 31, 2026', qty: 8, rate: 39 },
  { description: 'Dedicated Edge Bandwidth Pack', period: '500 GB tier', qty: 1, rate: 45 },
  { description: 'Audit Log Extended Retention', period: '1-year archive add-on', qty: 1, rate: 25 },
];

export default function CommerceInvoiceReceipt() {
  const [actionMsg, setActionMsg] = useState<string | null>(null);

  const subtotal = LINE_ITEMS.reduce((sum, item) => sum + item.qty * item.rate, 0);
  const tax = +(subtotal * 0.0825).toFixed(2);
  const total = +(subtotal + tax).toFixed(2);

  return (
    <Card className="w-full max-w-[30rem] overflow-hidden border-border shadow-md">
      {/* Accent top bar */}
      <div className="h-1 w-full bg-primary" aria-hidden="true" />

      <div className="p-5 sm:p-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-foreground text-[11px] font-bold text-background">
                K
              </span>
              <span className="text-sm font-bold tracking-tight text-foreground">Kalki Cloud Inc.</span>
            </div>
            <p className="mt-1.5 font-mono text-[11px] text-muted-foreground">Invoice #INV-2026-0418</p>
          </div>

          <Badge variant="success" pill size="sm">
            Paid
          </Badge>
        </div>

        {/* Billing metadata */}
        <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-border/80 bg-muted/35 p-3.5 text-[11px]">
          <div>
            <p className="font-medium uppercase tracking-wider text-muted-foreground">Billed to</p>
            <p className="mt-1 font-semibold text-foreground">Northstar Labs LLC</p>
            <p className="text-muted-foreground">billing@northstar.dev</p>
          </div>
          <div className="text-right">
            <p className="font-medium uppercase tracking-wider text-muted-foreground">Date issued</p>
            <p className="mt-1 font-semibold tabular-nums text-foreground">Mar 1, 2026</p>
            <p className="inline-flex items-center justify-end gap-1 text-muted-foreground">
              <CreditCard className="h-3 w-3" aria-hidden="true" />
              Visa •••• 4242
            </p>
          </div>
        </div>

        {/* Itemized Table */}
        <div className="mt-5 overflow-hidden rounded-xl border border-border/80">
          <Table className="w-full text-xs">
            <TableHead className="bg-muted/45">
              <TableRow>
                <TableCell isHeader scope="col" className="px-3 py-2 text-left text-[10px] uppercase tracking-wider text-muted-foreground">
                  Item
                </TableCell>
                <TableCell isHeader scope="col" className="px-2 py-2 text-center text-[10px] uppercase tracking-wider text-muted-foreground">
                  Qty
                </TableCell>
                <TableCell isHeader scope="col" className="px-3 py-2 text-right text-[10px] uppercase tracking-wider text-muted-foreground">
                  Amount
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {LINE_ITEMS.map((line) => (
                <TableRow key={line.description} className="border-t border-border/70">
                  <TableCell className="px-3 py-2.5 text-left">
                    <p className="font-medium text-foreground">{line.description}</p>
                    <p className="text-[10px] text-muted-foreground">{line.period}</p>
                  </TableCell>
                  <TableCell className="px-2 py-2.5 text-center tabular-nums text-muted-foreground">
                    {line.qty}
                  </TableCell>
                  <TableCell className="px-3 py-2.5 text-right font-medium tabular-nums text-foreground">
                    ${(line.qty * line.rate).toFixed(2)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Totals */}
        <div className="mt-4 space-y-1.5 px-1 text-xs">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="tabular-nums text-foreground">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Estimated tax (8.25%)</span>
            <span className="tabular-nums text-foreground">${tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between border-t border-border pt-2.5 text-sm font-bold text-foreground">
            <span>Total paid</span>
            <span className="tabular-nums">${total.toFixed(2)}</span>
          </div>
        </div>

        {/* Footer actions */}
        <div className="mt-5 flex gap-2 border-t border-border/80 pt-4">
          <Button
            type="button"
            variant="primary"
            size="sm"
            className="flex-1"
            onClick={() => setActionMsg('PDF copy queued for download.')}
          >
            <Download className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
            Download PDF
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setActionMsg('Ready for print preview.')}
          >
            <Printer className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
            Print
          </Button>
        </div>

        {actionMsg && (
          <p role="status" className="mt-2.5 flex items-center justify-center gap-1 text-[11px] font-medium text-success">
            <Check className="h-3 w-3" aria-hidden="true" />
            {actionMsg}
          </p>
        )}
      </div>
    </Card>
  );
}
