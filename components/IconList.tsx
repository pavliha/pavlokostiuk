import type { LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"

const IconList = ({
  items,
  icons,
  className,
  itemClassName,
  iconClassName,
}: {
  items: readonly string[]
  icons: readonly LucideIcon[]
  className: string
  itemClassName: string
  iconClassName: string
}) => {
  if (icons.length !== items.length) {
    throw new Error(`IconList got ${items.length} items but ${icons.length} icons`)
  }

  return (
    <ul className={className}>
      {items.map((item, index) => {
        const Icon = icons[index]
        return (
          <li key={item} className={cn("flex gap-3.5", itemClassName)}>
            <Icon aria-hidden="true" className={cn("mt-[0.2em] size-5 shrink-0", iconClassName)} />
            <span>{item}</span>
          </li>
        )
      })}
    </ul>
  )
}

export default IconList
