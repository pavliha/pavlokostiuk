import type { LucideIcon } from "lucide-react"

const GuideHeading = ({ icon: Icon, title }: { icon: LucideIcon; title: string }) => (
  <div className="mb-6 flex max-w-2xl items-center gap-4">
    <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
      <Icon aria-hidden="true" className="size-6" />
    </span>
    <h2 className="claim font-semibold text-ink text-[clamp(1.75rem,3.4vw,2.375rem)] text-balance">{title}</h2>
  </div>
)

export default GuideHeading
