import { useTranslations, type Messages } from "next-intl"

import ScreenshotCard from "@/components/ScreenshotCard"
import type { MediaAsset } from "@/content/media"
import { cn } from "@/lib/utils"

type CamviewShotKey = keyof Messages["guides"]["ms350dh"]["app"]["shots"]

const CamviewShotGrid = ({
  shots,
  className,
}: {
  shots: readonly MediaAsset<CamviewShotKey>[]
  className: string
}) => {
  const t = useTranslations("guides.ms350dh")

  return (
    <div className={cn("grid gap-6", className)}>
      {shots.map((shot) => (
        <ScreenshotCard
          key={shot.key}
          src={shot.src}
          width={shot.width}
          height={shot.height}
          alt={t(`app.shots.${shot.key}.alt`)}
          title={t(`app.shots.${shot.key}.title`)}
          body={t(`app.shots.${shot.key}.body`)}
        />
      ))}
    </div>
  )
}

export default CamviewShotGrid
