import type { Metadata } from "next"
import Image from "next/image"
import { notFound } from "next/navigation"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { hasLocale, useMessages, useTranslations } from "next-intl"
import { use } from "react"
import {
  ArrowLeft,
  Box,
  Cable,
  CircuitBoard,
  ClipboardList,
  Cpu,
  LifeBuoy,
  MemoryStick,
  Ruler,
  Route,
  TriangleAlert,
  Zap,
} from "lucide-react"

import BoardModelViewer from "@/components/BoardModelViewer"
import GuideHeading from "@/components/GuideHeading"
import GuideProse from "@/components/GuideProse"
import GuideTable from "@/components/GuideTable"
import IconList from "@/components/IconList"
import ScreenshotCard from "@/components/ScreenshotCard"
import { GlobalFooter } from "@/components/SiteChrome"
import SiteNav from "@/components/SiteNav"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { VISION_RV1126 } from "@/content/media"
import { EMAIL } from "@/content/site"
import { Link } from "@/i18n/navigation"
import { locales, routing } from "@/i18n/routing"

const PATH = "/guides/vision-rv1126"

export const generateStaticParams = () => locales.map((locale) => ({ locale }))

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> => {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const t = await getTranslations({ locale, namespace: "guides.vision-rv1126" })
  return {
    title: t("meta.title"),
    description: t("meta.description"),
    openGraph: {
      type: "article",
      title: t("meta.title"),
      description: t("meta.description"),
      url: `/${locale}${PATH}`,
      images: [
        {
          url: VISION_RV1126.angle.src,
          width: VISION_RV1126.angle.width,
          height: VISION_RV1126.angle.height,
          alt: t("hero.imageAlt"),
        },
      ],
    },
    twitter: { card: "summary_large_image" },
    alternates: {
      canonical: `/${locale}${PATH}`,
      languages: {
        ...Object.fromEntries(locales.map((code) => [code, `/${code}${PATH}`])),
        "x-default": `/${routing.defaultLocale}${PATH}`,
      },
    },
  }
}

const LIST = "space-y-4 max-w-2xl mb-8"
const LIST_ITEM = "text-[1.0625rem] sm:text-lg leading-[1.6] text-foreground/90"
const SUBHEADING = "mt-10 mb-4 text-xl font-semibold text-ink"

const WARNING_ICONS = [TriangleAlert]
const DESIGN_ICONS = [CircuitBoard, MemoryStick, Route, Zap, Ruler]

const VisionRv1126GuidePage = ({ params }: { params: Promise<{ locale: string }> }) => {
  const { locale } = use(params)
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)
  const guides = useTranslations("guides")
  const t = useTranslations("guides.vision-rv1126")
  const common = useTranslations("common")
  const nav = useTranslations("nav")
  const m = useMessages().guides["vision-rv1126"]

  return (
    <>
      <SiteNav
        brandHref="/"
        links={[
          { label: nav("about"), href: "/about", accent: false, compact: true },
          { label: nav("drones"), href: "/drones", accent: false },
          { label: nav("guides"), href: "/guides", accent: false, current: true },
        ]}
        themeLabel={nav("toggleTheme")}
        languageLabel={nav("language")}
        cta={{ label: common("email"), href: `mailto:${EMAIL}` }}
      />

      <main>
        <header className="px-6 sm:px-10 pt-32 pb-16">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] gap-12 lg:gap-14 items-center">
            <div>
              <Link
                href="/guides"
                className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="size-4" />
                {guides("back")}
              </Link>
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
                {t("hero.kicker")}
              </p>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.05] text-foreground mb-6 text-balance">
                {t("hero.title")}
              </h1>
              <p className="text-foreground/80 text-lg mb-6 leading-relaxed">{t("hero.intro")}</p>
              <IconList
                items={[m.hero.warning]}
                icons={WARNING_ICONS}
                className="mb-8"
                itemClassName="text-base sm:text-[1.0625rem] text-ink leading-[1.5] font-medium"
                iconClassName="text-destructive"
              />
              <div className="flex items-center gap-3 flex-wrap">
                <Button asChild size="lg" className="rounded-xl">
                  <a href="#model">
                    <Box />
                    {t("hero.model")}
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-xl">
                  <a href="#issues">{t("hero.issues")}</a>
                </Button>
              </div>
            </div>
            <figure>
              <Image
                src={VISION_RV1126.angle.src}
                alt={t("hero.imageAlt")}
                width={VISION_RV1126.angle.width}
                height={VISION_RV1126.angle.height}
                sizes="(min-width: 1024px) 600px, 100vw"
                priority
                className="w-full h-auto rounded-2xl border border-rule shadow-2xl"
              />
              <figcaption className="mt-3 text-sm text-muted-foreground">{t("hero.imageCaption")}</figcaption>
            </figure>
          </div>
        </header>

        <article>
          <section id="model" className="scroll-mt-20">
            <Separator />
            <div className="py-16 px-6 max-w-3xl mx-auto">
              <GuideHeading icon={Box} title={t("model.title")} />
              <GuideProse>{t("model.intro")}</GuideProse>
              <BoardModelViewer src={VISION_RV1126.model} alt={t("model.alt")} />
            </div>
          </section>

          <section id="specs" className="scroll-mt-20">
            <Separator />
            <div className="py-16 px-6 max-w-3xl mx-auto">
              <GuideHeading icon={Cpu} title={t("specs.title")} />
              <GuideTable head={m.specs.head} rows={m.specs.rows} />
              <div className="grid gap-6 sm:grid-cols-2 items-start">
                <ScreenshotCard
                  src={VISION_RV1126.top.src}
                  width={VISION_RV1126.top.width}
                  height={VISION_RV1126.top.height}
                  {...m.specs.top}
                />
                <ScreenshotCard
                  src={VISION_RV1126.bottom.src}
                  width={VISION_RV1126.bottom.width}
                  height={VISION_RV1126.bottom.height}
                  {...m.specs.bottom}
                />
              </div>
            </div>
          </section>

          <section id="connectors" className="scroll-mt-20">
            <Separator />
            <div className="py-16 px-6 max-w-3xl mx-auto">
              <GuideHeading icon={Cable} title={t("connectors.title")} />
              <GuideTable head={m.connectors.head} rows={m.connectors.rows} />
              <h3 className={SUBHEADING}>{t("connectors.padsTitle")}</h3>
              <GuideTable head={m.connectors.padsHead} rows={m.connectors.padsRows} />
            </div>
          </section>

          <section id="design" className="scroll-mt-20">
            <Separator />
            <div className="py-16 px-6 max-w-3xl mx-auto">
              <GuideHeading icon={ClipboardList} title={t("design.title")} />
              <IconList items={m.design.items} icons={DESIGN_ICONS} className={LIST} itemClassName={LIST_ITEM} iconClassName="text-primary" />
            </div>
          </section>

          <section id="issues" className="scroll-mt-20">
            <Separator />
            <div className="py-16 px-6 max-w-3xl mx-auto">
              <GuideHeading icon={TriangleAlert} title={t("issues.title")} />
              <GuideProse>{t("issues.intro")}</GuideProse>
              <GuideTable head={m.issues.head} rows={m.issues.rows} />
            </div>
          </section>

          <section id="help" className="scroll-mt-20">
            <Separator />
            <div className="py-16 px-6 max-w-3xl mx-auto">
              <GuideHeading icon={LifeBuoy} title={t("cta.title")} />
              <GuideProse>{t("cta.body")}</GuideProse>
              <Button asChild size="lg" className="mb-10 rounded-xl">
                <a href={`mailto:${EMAIL}`}>{t("cta.email")}</a>
              </Button>
              <p className="max-w-2xl text-sm text-muted-foreground">{t("disclaimer")}</p>
            </div>
          </section>
        </article>
      </main>

      <GlobalFooter />
    </>
  )
}

export default VisionRv1126GuidePage
