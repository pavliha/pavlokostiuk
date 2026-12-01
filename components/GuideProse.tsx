import type { ReactNode } from "react"

const GuideProse = ({ children }: { children: ReactNode }) => (
  <p className="mb-6 max-w-2xl text-base leading-[1.65] text-ink-2">{children}</p>
)

export default GuideProse
