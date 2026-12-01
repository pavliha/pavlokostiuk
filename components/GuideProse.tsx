import type { ReactNode } from "react"

const GuideProse = ({ children }: { children: ReactNode }) => (
  <p className="mb-6 max-w-2xl text-[1.0625rem] sm:text-lg leading-[1.7] text-foreground/90">{children}</p>
)

export default GuideProse
