import type { DetailedHTMLProps, HTMLAttributes } from "react"

import type messages from "./messages/en.json"
import type { locales } from "./i18n/routing"

declare module "next-intl" {
  interface AppConfig {
    Locale: (typeof locales)[number]
    Messages: typeof messages
  }
}

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
        src: string
        alt: string
        "camera-controls": boolean
        "auto-rotate": boolean
        "environment-image": string
        "tone-mapping": string
        "shadow-intensity": string
        "shadow-softness": string
        exposure: string
        "camera-orbit": string
      }
    }
  }
}
