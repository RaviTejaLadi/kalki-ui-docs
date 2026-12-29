import { Table, TableHead, TableBody, TableRow, TableCell, TableFooter } from 'kalki-ui';
import { docsData } from '@/types/docsData';

export const docs: docsData[] = [
  {
    level: 'basic',
    title: 'Simple Structured Table',
    desc: 'Compose semantic header, body, and footer sections cleanly.',
    code: `import { Table, TableHead, TableBody, TableRow, TableCell, TableFooter } from "kalki-ui";\n\n<Table>...</Table>`,
    snippet: (
      <Table>
        <TableHead>
          <TableRow>
            <TableCell isHeader>Header 1</TableCell>
            <TableCell isHeader>Header 2</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell>Row 1, Cell 1</TableCell>
            <TableCell>Row 1, Cell 2</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Row 2, Cell 1</TableCell>
            <TableCell>Row 2, Cell 2</TableCell>
          </TableRow>
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell>Total</TableCell>
            <TableCell>2 rows</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    ),
  },
  {
    level: 'medium',
    title: 'Invoice Summary Ledger',
    desc: 'Right-align currency columns inside tabular accounting tables with footer totals.',
    code: `<Table>\n  <TableHead>\n    <TableRow>\n      <TableCell isHeader>Invoice</TableCell>\n      <TableCell isHeader>Status</TableCell>\n      <TableCell isHeader className="text-right">Amount</TableCell>\n    </TableRow>\n  </TableHead>\n  <TableBody>{rows}</TableBody>\n  <TableFooter>...</TableFooter>\n</Table>`,
    snippet: (
      <div className="w-full max-w-lg overflow-x-auto">
        <Table>
          <TableHead>
            <TableRow>
              <TableCell isHeader>Invoice</TableCell>
              <TableCell isHeader>Status</TableCell>
              <TableCell isHeader className="text-right">Amount</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow>
              <TableCell className="font-mono text-xs">INV-1041</TableCell>
              <TableCell><span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">Paid</span></TableCell>
              <TableCell className="text-right font-mono">$240.00</TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-mono text-xs">INV-1042</TableCell>
              <TableCell><span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-600 dark:text-amber-400">Pending</span></TableCell>
              <TableCell className="text-right font-mono">$99.00</TableCell>
            </TableRow>
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell colSpan={2} className="font-semibold">Total</TableCell>
              <TableCell className="text-right font-mono font-semibold">$339.00</TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </div>
    ),
  },
  {
    level: 'advanced',
    title: 'Team Access Matrix with Roles & Regions',
    desc: 'Wrap wide multi-column tables inside `overflow-x-auto` containers for mobile responsiveness.',
    code: `<div className="overflow-x-auto rounded-xl border border-border">\n  <Table>\n    <TableHead>...</TableHead>\n    <TableBody>{members.map((m) => <TableRow key={m.id}>...</TableRow>)}</TableBody>\n  </Table>\n</div>`,
    snippet: (
      <div className="w-full max-w-xl overflow-x-auto rounded-xl border border-border">
        <Table>
          <TableHead>
            <TableRow>
              <TableCell isHeader>Member</TableCell>
              <TableCell isHeader>Role</TableCell>
              <TableCell isHeader>Region</TableCell>
              <TableCell isHeader className="text-right">2FA</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow>
              <TableCell className="font-medium">Maya Lin</TableCell>
              <TableCell>Admin</TableCell>
              <TableCell className="font-mono text-xs">us-west</TableCell>
              <TableCell className="text-right text-emerald-600 dark:text-emerald-400">Enabled</TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-medium">Alex Kim</TableCell>
              <TableCell>Editor</TableCell>
              <TableCell className="font-mono text-xs">eu-central</TableCell>
              <TableCell className="text-right text-emerald-600 dark:text-emerald-400">Enabled</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    ),
  },
];

export const columns = ['Name', 'Type', 'Default', 'Description'];

export const tableRows = [
  ['children', 'node', 'undefined', 'The content to be rendered inside the table.'],
  ['className', 'string', 'undefined', 'Additional CSS class for the table.'],
  ['style', 'object', 'undefined', 'Inline styles to be applied to the table.'],
  ['ref', 'ref', 'undefined', 'Ref forwarded to the table element.'],
];

export const tableHeadRows = [
  ['children', 'node', 'undefined', 'The content to be rendered inside the table head.'],
  ['className', 'string', 'undefined', 'Additional CSS class for the table head.'],
  ['style', 'object', 'undefined', 'Inline styles to be applied to the table head.'],
];

export const tableBodyRows = [
  ['children', 'node', 'undefined', 'The content to be rendered inside the table body.'],
  ['className', 'string', 'undefined', 'Additional CSS class for the table body.'],
  ['style', 'object', 'undefined', 'Inline styles to be applied to the table body.'],
];

export const tableFooterRows = [
  ['children', 'node', 'undefined', 'The content to be rendered inside the table footer.'],
  ['className', 'string', 'undefined', 'Additional CSS class for the table footer.'],
  ['style', 'object', 'undefined', 'Inline styles to be applied to the table footer.'],
];

export const tableRowRows = [
  ['children', 'node', 'undefined', 'The content to be rendered inside the table row.'],
  ['className', 'string', 'undefined', 'Additional CSS class for the table row.'],
  ['style', 'object', 'undefined', 'Inline styles to be applied to the table row.'],
];

export const tableCellRows = [
  ['children', 'node', 'undefined', 'The content to be rendered inside the table cell.'],
  ['className', 'string', 'undefined', 'Additional CSS class for the table cell.'],
  ['style', 'object', 'undefined', 'Inline styles to be applied to the table cell.'],
  [
    'isHeader',
    'bool',
    'false',
    'Determines if the cell should be rendered as a header cell (th) or a regular cell (td).',
  ],
];
