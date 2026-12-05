import { CircleCheck, CircleHelp, CircleX } from "lucide-react"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { cn } from "@/lib/utils"

export type GuideStatus = "ok" | "unknown" | "no"

const STATUS_ICONS = {
  ok: { icon: CircleCheck, className: "text-primary" },
  unknown: { icon: CircleHelp, className: "text-muted-foreground" },
  no: { icon: CircleX, className: "text-destructive" },
} as const

const GuideTable = ({
  head,
  rows,
  statuses,
}: {
  head: readonly string[]
  rows: readonly (readonly string[])[]
  statuses?: readonly GuideStatus[]
}) => {
  if (statuses && statuses.length !== rows.length) {
    throw new Error(`GuideTable got ${rows.length} rows but ${statuses.length} statuses`)
  }

  return (
    <div className="mb-8 rounded-xl border border-rule bg-card">
      <Table className="text-base">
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
          {rows.map((row, rowIndex) => {
            const status = statuses && STATUS_ICONS[statuses[rowIndex]]
            return (
              <TableRow key={row[0]}>
                {row.map((cell, i) => (
                  <TableCell key={i} className="px-4 py-3 whitespace-normal align-top text-foreground/90">
                    {status && i === row.length - 1 ? (
                      <span className="flex gap-2">
                        <status.icon aria-hidden="true" className={cn("mt-[0.2em] size-[1.1em] shrink-0", status.className)} />
                        <span>{cell}</span>
                      </span>
                    ) : (
                      cell
                    )}
                  </TableCell>
                ))}
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}

export default GuideTable
