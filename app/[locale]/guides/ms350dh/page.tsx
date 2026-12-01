import type { Metadata } from "next"
import Image from "next/image"
import { notFound } from "next/navigation"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { hasLocale, useMessages, useTranslations } from "next-intl"
import { use } from "react"
import {
  ArrowLeft,
  ArrowLeftRight,
  Cable,
  CircleCheck,
  CircleDot,
  CirclePause,
  Download,
  EthernetPort,
  Gauge,
  KeyRound,
  LifeBuoy,
  Link2,
  PackageOpen,
  Router,
  ShieldAlert,
  Smartphone,
  TriangleAlert,
  Unplug,
  Usb,
  VideoOff,
  VolumeX,
  Zap,
} from "lucide-react"

import CamviewShotGrid from "@/components/CamviewShotGrid"
import GuideHeading from "@/components/GuideHeading"
import GuideProse from "@/components/GuideProse"
import GuideTable from "@/components/GuideTable"
import IconList from "@/components/IconList"
import ScreenshotCard from "@/components/ScreenshotCard"
import { GlobalFooter } from "@/components/SiteChrome"
import SiteNav from "@/components/SiteNav"
import StepList from "@/components/StepList"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { CAMERA_UI, CAMVIEW_SHOTS, MS350DH_PHOTOS } from "@/content/media"
import { CAMVIEW_DOWNLOAD, EMAIL } from "@/content/site"
import { Link } from "@/i18n/navigation"
import { locales, routing } from "@/i18n/routing"

const PATH = "/guides/ms350dh"

export const generateStaticParams = () => locales.map((locale) => ({ locale }))

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> => {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const t = await getTranslations({ locale, namespace: "guides.ms350dh" })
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
          url: MS350DH_PHOTOS.setup.src,
          width: MS350DH_PHOTOS.setup.width,
          height: MS350DH_PHOTOS.setup.height,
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

const HERO_ICONS = [Smartphone, CircleDot, CircleCheck]
const NEEDS_ICONS = [Zap, Cable, Smartphone, Usb, Download, Gauge]
const WIRING_NOTE_ICONS = [Link2, ArrowLeftRight]
const WARNING_ICONS = [TriangleAlert]
const PROBLEM_ICONS = [Usb, EthernetPort, VideoOff]
const LIMIT_ICONS = [VolumeX, CirclePause, Unplug]
const SECURITY_ICONS = [KeyRound, ShieldAlert]
const WIRING_STATUSES = ["no", "no", "ok", "ok", "ok", "ok", "ok", "ok"] as const
const ADAPTER_STATUSES = ["ok", "unknown", "no", "no"] as const

const Ms350dhGuidePage = ({ params }: { params: Promise<{ locale: string }> }) => {
  const { locale } = use(params)
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)
  const guides = useTranslations("guides")
  const t = useTranslations("guides.ms350dh")
  const common = useTranslations("common")
  const nav = useTranslations("nav")
  const m = useMessages().guides.ms350dh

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
                items={m.hero.points}
                icons={HERO_ICONS}
                className="space-y-2.5 mb-8"
                itemClassName="text-base sm:text-[1.0625rem] text-ink leading-[1.5] font-medium"
                iconClassName="text-primary"
              />
              <div className="flex items-center gap-3 flex-wrap">
                <Button asChild size="lg" className="rounded-xl">
                  <a href={CAMVIEW_DOWNLOAD} target="_blank" rel="noopener noreferrer">
                    <Download />
                    {t("hero.download")}
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-xl">
                  <a href="#wiring">{t("hero.wiring")}</a>
                </Button>
              </div>
            </div>
            <figure>
              <Image
                src={MS350DH_PHOTOS.setup.src}
                alt={t("hero.imageAlt")}
                width={MS350DH_PHOTOS.setup.width}
                height={MS350DH_PHOTOS.setup.height}
                sizes="(min-width: 1024px) 600px, 100vw"
                priority
                className="w-full h-auto rounded-2xl border border-rule shadow-2xl"
              />
              <figcaption className="mt-3 text-sm text-muted-foreground">{t("hero.imageCaption")}</figcaption>
            </figure>
          </div>
        </header>

        <article>
          <section id="needs" className="scroll-mt-20">
            <Separator />
            <div className="py-16 px-6 max-w-3xl mx-auto">
              <GuideHeading icon={PackageOpen} title={t("needs.title")} />
              <IconList items={m.needs.items} icons={NEEDS_ICONS} className={LIST} itemClassName={LIST_ITEM} iconClassName="text-primary" />
              <ScreenshotCard
                src={MS350DH_PHOTOS.boardSide.src}
                width={MS350DH_PHOTOS.boardSide.width}
                height={MS350DH_PHOTOS.boardSide.height}
                {...m.needs.photo}
              />
            </div>
          </section>

          <section id="wiring" className="scroll-mt-20">
            <Separator />
            <div className="py-16 px-6 max-w-3xl mx-auto">
              <GuideHeading icon={Cable} title={t("wiring.title")} />
              <GuideProse>{t("wiring.intro")}</GuideProse>
              <div className="mb-8">
                <ScreenshotCard
                  src={MS350DH_PHOTOS.pinout.src}
                  width={MS350DH_PHOTOS.pinout.width}
                  height={MS350DH_PHOTOS.pinout.height}
                  {...m.wiring.photo}
                />
              </div>
              <GuideTable head={m.wiring.head} rows={m.wiring.rows} statuses={WIRING_STATUSES} />
              <IconList items={m.wiring.notes} icons={WIRING_NOTE_ICONS} className={LIST} itemClassName={LIST_ITEM} iconClassName="text-primary" />
            </div>
          </section>

          <section id="power" className="scroll-mt-20">
            <Separator />
            <div className="py-16 px-6 max-w-3xl mx-auto">
              <GuideHeading icon={Zap} title={t("power.title")} />
              <IconList
                items={[m.power.warning]}
                icons={WARNING_ICONS}
                className={LIST}
                itemClassName={`${LIST_ITEM} font-medium`}
                iconClassName="text-destructive"
              />
              <StepList items={m.power.steps} />
            </div>
          </section>

          <section id="dhcp" className="scroll-mt-20">
            <Separator />
            <div className="py-16 px-6 max-w-3xl mx-auto">
              <GuideHeading icon={Router} title={t("dhcp.title")} />
              <GuideProse>{t("dhcp.intro")}</GuideProse>
              <StepList items={m.dhcp.steps} />
              <div className="grid gap-6 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] items-start">
                <ScreenshotCard
                  src={CAMERA_UI.login.src}
                  width={CAMERA_UI.login.width}
                  height={CAMERA_UI.login.height}
                  {...m.dhcp.shots.login}
                />
                <ScreenshotCard
                  src={CAMERA_UI.basic.src}
                  width={CAMERA_UI.basic.width}
                  height={CAMERA_UI.basic.height}
                  {...m.dhcp.shots.basic}
                />
              </div>
            </div>
          </section>

          <section id="adapters" className="scroll-mt-20">
            <Separator />
            <div className="py-16 px-6 max-w-3xl mx-auto">
              <GuideHeading icon={Usb} title={t("adapters.title")} />
              <GuideProse>{t("adapters.intro")}</GuideProse>
              <GuideTable head={m.adapters.head} rows={m.adapters.rows} statuses={ADAPTER_STATUSES} />
              <GuideProse>{t("adapters.advice")}</GuideProse>
            </div>
          </section>

          <section id="app" className="scroll-mt-20">
            <Separator />
            <div className="pt-16 pb-10 px-6 max-w-3xl mx-auto">
              <GuideHeading icon={Smartphone} title={t("app.title")} />
              <GuideProse>{t("app.intro")}</GuideProse>
              <Button asChild size="lg" className="mb-6 rounded-xl">
                <a href={CAMVIEW_DOWNLOAD} target="_blank" rel="noopener noreferrer">
                  <Download />
                  {t("app.download")}
                </a>
              </Button>
              <GuideProse>{t("app.requirements")}</GuideProse>
              <h3 className={SUBHEADING}>{t("app.setupTitle")}</h3>
              <StepList items={m.app.steps} />
            </div>
            <div className="px-6 max-w-5xl mx-auto">
              <CamviewShotGrid shots={CAMVIEW_SHOTS.phone} className="sm:grid-cols-2 lg:grid-cols-3" />
            </div>
            <div className="pt-6 pb-16 px-6 max-w-3xl mx-auto">
              <CamviewShotGrid shots={CAMVIEW_SHOTS.landscape} className="mb-6" />
              <CamviewShotGrid shots={CAMVIEW_SHOTS.notification} className="mb-10 max-w-md" />
              <h3 className={SUBHEADING}>{t("app.problemsTitle")}</h3>
              <GuideProse>{t("app.problemsIntro")}</GuideProse>
              <IconList items={m.app.problems} icons={PROBLEM_ICONS} className={LIST} itemClassName={LIST_ITEM} iconClassName="text-primary" />
              <div className="mb-10 grid gap-6">
                <CamviewShotGrid shots={CAMVIEW_SHOTS.problems} className="grid-cols-1" />
                <ScreenshotCard
                  src={CAMERA_UI.video.src}
                  width={CAMERA_UI.video.width}
                  height={CAMERA_UI.video.height}
                  {...m.app.tip}
                />
              </div>
              <h3 className={SUBHEADING}>{t("app.limitsTitle")}</h3>
              <IconList items={m.app.limits} icons={LIMIT_ICONS} className={LIST} itemClassName={LIST_ITEM} iconClassName="text-muted-foreground" />
            </div>
          </section>

          <section id="security" className="scroll-mt-20">
            <Separator />
            <div className="py-16 px-6 max-w-3xl mx-auto">
              <GuideHeading icon={ShieldAlert} title={t("security.title")} />
              <IconList items={m.security.items} icons={SECURITY_ICONS} className={LIST} itemClassName={LIST_ITEM} iconClassName="text-destructive" />
              <ScreenshotCard
                src={CAMERA_UI.p2p.src}
                width={CAMERA_UI.p2p.width}
                height={CAMERA_UI.p2p.height}
                {...m.security.shot}
              />
            </div>
          </section>

          <section id="help" className="scroll-mt-20">
            <Separator />
            <div className="py-16 px-6 max-w-3xl mx-auto">
              <GuideHeading icon={LifeBuoy} title={t("cta.title")} />
              <GuideProse>{t("cta.body")}</GuideProse>
              <div className="flex flex-wrap gap-3">
                <Button asChild size="lg" className="rounded-xl">
                  <a href={CAMVIEW_DOWNLOAD} target="_blank" rel="noopener noreferrer">
                    <Download />
                    {t("cta.download")}
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-xl">
                  <a href={`mailto:${EMAIL}`}>{t("cta.email")}</a>
                </Button>
              </div>
            </div>
          </section>
        </article>
      </main>

      <GlobalFooter />
    </>
  )
}

export default Ms350dhGuidePage
