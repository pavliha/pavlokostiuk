import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const GuideTable = ({ head, rows }: { head: readonly string[]; rows: readonly (readonly string[])[] }) => (
  <div className="mb-8 rounded-xl border border-rule bg-card">
    <Table>
      <TableHeader>
        <TableRow>
          {head.map((cell) => (
            <TableHead key={cell} className="px-4">
              {cell}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row[0]}>
            {row.map((cell, i) => (
              <TableCell key={i} className="px-4 whitespace-normal align-top text-ink-2">
                {cell}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </div>
)

export default GuideTable
