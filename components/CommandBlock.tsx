import { cn } from "@/lib/utils"

const CommandBlock = ({ lines, className }: { lines: readonly string[]; className: string }) => (
  <pre
    dir="ltr"
    className={cn(
      "overflow-x-auto rounded-xl border border-rule bg-card px-4 py-3 font-mono text-sm leading-[1.7] text-ink",
      className,
    )}
  >
    <code>{lines.join("\n")}</code>
  </pre>
)

export default CommandBlock
