import { Table, TableHead, TableBody, TableRow, TableCell } from 'kalki-ui';
export const TablePreviews = {
  basic: (
    <div className="w-full max-w-[17rem] overflow-hidden rounded-xl border border-border/80 bg-card shadow-sm">
      <Table className="w-full">
      <TableHead>
        <TableRow>
          <TableCell isHeader>Name</TableCell>
          <TableCell isHeader>Value</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        <TableRow>
          <TableCell>Alpha</TableCell>
          <TableCell>1</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Beta</TableCell>
          <TableCell>2</TableCell>
        </TableRow>
      </TableBody>
    </Table>
    </div>
  ),
};
