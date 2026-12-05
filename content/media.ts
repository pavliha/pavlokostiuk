import type { PainKey } from "@/content/structure"

export type MediaAsset<Key extends string = string> = {
  key: Key
  src: string
  width: number
  height: number
}

const shot = <Key extends string>(
  key: Key,
  file: string,
  width: number,
  height: number,
): MediaAsset<Key> => ({
  key,
  src: `/screenshots/${file}`,
  width,
  height,
})

const HOMEPAGE = shot("homepage", "into-ge-homepage.png", 2880, 1800)
const SHOP = shot("shop", "into-ge-shop.png", 2880, 1800)
const PRODUCT = shot("product", "into-ge-product.png", 2880, 1800)
const SERVICES = shot("services", "into-ge-services.png", 2880, 1800)
const DASHBOARD = shot("dashboard", "into-ge-admin-dashboard.png", 2880, 1800)
const PRODUCTS = shot("products", "into-ge-admin-products.png", 2880, 1800)
const POS = shot("pos", "into-ge-admin-pos.png", 2880, 1800)
const MOVEMENTS = shot("movements", "into-ge-admin-inventory.png", 2880, 1800)
const MCP = shot("mcp", "into-ge-admin-mcp.png", 2880, 1800)

export const AIRCAST_SHOTS = [
  shot("flight", "console-flight.png", 1760, 1100),
  shot("cameras", "console-cameras.png", 1760, 1100),
  shot("connection", "console-connection.png", 1760, 1100),
  shot("flightlog", "console-flightlog.png", 1760, 1100),
] as const

export const DRONE_SHOTS = {
  gcs: shot("gcs", "drones-gcs.webp", 1200, 552),
  telemetry: shot("telemetry", "drones-telemetry.webp", 1600, 900),
  missions: shot("missions", "drones-missions.webp", 2000, 1126),
  hardware: shot("hardware", "drones-hardware.webp", 1200, 552),
  device: shot("device", "drones-device.webp", 1600, 1140),
} as const

export const MS350DH_PHOTOS = {
  setup: shot("setup", "camview-bench-setup.webp", 1600, 1200),
  boardSide: shot("boardSide", "camview-bench-board-side.webp", 1200, 589),
  pinout: shot("pinout", "camview-bench-pinout.webp", 1200, 692),
} as const

export const UZ801_PHOTOS = {
  board: shot("board", "uz801-board.webp", 1600, 736),
  label: shot("label", "uz801-label.webp", 1200, 676),
  leds: shot("leds", "uz801-leds.webp", 1010, 450),
} as const

export const VISION_RV1126 = {
  angle: shot("angle", "vision-rv1126-angle.webp", 1568, 1064),
  top: shot("top", "vision-rv1126-top.webp", 1376, 1376),
  bottom: shot("bottom", "vision-rv1126-bottom.webp", 1376, 1376),
  model: "/models/vision-rv1126.glb",
} as const

export const CAMERA_UI = {
  login: shot("login", "camera-ui-login.webp", 820, 740),
  basic: shot("basic", "camera-ui-network-basic.webp", 1520, 980),
  video: shot("video", "camera-ui-video.webp", 1440, 720),
  p2p: shot("p2p", "camera-ui-p2p.webp", 1560, 460),
} as const

export const CAMVIEW_SHOTS = {
  phone: [
    shot("password", "camview-password.webp", 720, 1413),
    shot("recording", "camview-recording.webp", 720, 1413),
    shot("saved", "camview-saved.webp", 720, 1413),
    shot("settings", "camview-settings.webp", 720, 1413),
    shot("wrongPassword", "camview-wrong-password.webp", 720, 1413),
  ],
  landscape: [shot("landscape", "camview-landscape.webp", 1440, 594)],
  notification: [shot("notification", "camview-notification.webp", 800, 311)],
  problems: [shot("unsupported", "camview-unsupported.webp", 1200, 385)],
} as const

export const INTO_GE_SHOTS = [
  HOMEPAGE,
  SHOP,
  PRODUCT,
  SERVICES,
  DASHBOARD,
  PRODUCTS,
] as const

export const STOREFRONT_SHOTS = [HOMEPAGE, SHOP, PRODUCT, SERVICES] as const

export const ADMIN_SHOTS = [DASHBOARD, POS, PRODUCTS, MOVEMENTS] as const

export const MCP_SHOTS = [MCP] as const

export const PAIN_SHOTS = {
  stock: shot("stockLocations", "into-ge-stock-locations.png", 2880, 1800),
  money: shot("profitLoss", "into-ge-admin-profit-loss.png", 2880, 1800),
  catalog: shot("productSpecs", "into-ge-product-specs.png", 2880, 1800),
  orders: shot("adminOrders", "into-ge-admin-orders.png", 2880, 1800),
  staff: shot("adminTeam", "into-ge-admin-team.png", 2880, 1800),
} satisfies Record<string, MediaAsset>

export type ShotPainKey = keyof typeof PAIN_SHOTS

export const hasShot = (key: PainKey): key is ShotPainKey => key in PAIN_SHOTS

export const PLATFORM_HERO_SHOT = shot("heroStorefront", "hero-storefront.webp", 1800, 975)

export const PORTRAIT: MediaAsset = {
  key: "portrait",
  src: "/pavlo.webp",
  width: 576,
  height: 768,
}
