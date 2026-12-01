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
  CircleHelp,
  CirclePause,
  Code,
  Download,
  EthernetPort,
  FileX,
  Gauge,
  Globe,
  Link2,
  MonitorPlay,
  PackageOpen,
  Radar,
  RefreshCw,
  ShieldAlert,
  Smartphone,
  Timer,
  TriangleAlert,
  Unplug,
  Usb,
  Video,
  VideoOff,
  VolumeX,
  Zap,
} from "lucide-react"

import CamviewShotGrid from "@/components/CamviewShotGrid"
import CodeBlock from "@/components/CodeBlock"
import GuideHeading from "@/components/GuideHeading"
import ScreenshotCard from "@/components/ScreenshotCard"
import GuideProse from "@/components/GuideProse"
import GuideTable from "@/components/GuideTable"
import IconList from "@/components/IconList"
import { GlobalFooter } from "@/components/SiteChrome"
import SiteNav from "@/components/SiteNav"
import StepList from "@/components/StepList"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { CAMERA_UI, CAMVIEW_SHOTS, MS350DH_PHOTOS } from "@/content/media"
import { CAMVIEW, CAMVIEW_DOWNLOAD, EMAIL } from "@/content/site"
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

const HERO_ICONS = [Cable, Timer, CircleDot, Code]
const NEEDS_ICONS = [Zap, Cable, Gauge, Smartphone, Download]
const PINOUT_NOTE_ICONS = [ArrowLeftRight, CircleCheck, Link2]
const TRAP_ICONS = [TriangleAlert, TriangleAlert, TriangleAlert]
const FIND_ICONS = [Radar, Globe]
const PROBLEM_ICONS = [Usb, EthernetPort, VideoOff]
const LIMIT_ICONS = [VolumeX, CirclePause, Unplug, FileX]
const QUIRK_ICONS = [Unplug, RefreshCw]
const SECURITY_ICONS = [ShieldAlert]
const PINOUT_STATUSES = ["unknown", "unknown", "ok", "ok", "ok", "ok", "ok", "ok"] as const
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
              <div className="flex items-center gap-3 mb-6 flex-wrap">
                <Button asChild size="lg" className="rounded-xl">
                  <a href={CAMVIEW_DOWNLOAD} target="_blank" rel="noopener noreferrer">
                    <Download />
                    {t("hero.download")}
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-xl">
                  <a href="#pinout">{t("hero.pinout")}</a>
                </Button>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{t("hero.tested")}</p>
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
                alt={t("needs.photo.alt")}
                title={t("needs.photo.title")}
                body={t("needs.photo.body")}
              />
            </div>
          </section>

          <section id="pinout" className="scroll-mt-20">
            <Separator />
            <div className="py-16 px-6 max-w-3xl mx-auto">
              <GuideHeading icon={Cable} title={t("pinout.title")} />
              <GuideProse>{t("pinout.orientation")}</GuideProse>
              <div className="mb-8">
                <ScreenshotCard
                  src={MS350DH_PHOTOS.boardTop.src}
                  width={MS350DH_PHOTOS.boardTop.width}
                  height={MS350DH_PHOTOS.boardTop.height}
                  alt={t("pinout.photo.alt")}
                  title={t("pinout.photo.title")}
                  body={t("pinout.photo.body")}
                />
              </div>
              <GuideTable head={m.pinout.head} rows={m.pinout.rows} statuses={PINOUT_STATUSES} />
              <IconList items={m.pinout.notes} icons={PINOUT_NOTE_ICONS} className={LIST} itemClassName={LIST_ITEM} iconClassName="text-primary" />
            </div>
          </section>

          <section id="check" className="scroll-mt-20">
            <Separator />
            <div className="py-16 px-6 max-w-3xl mx-auto">
              <GuideHeading icon={Gauge} title={t("check.title")} />
              <GuideProse>{t("check.intro")}</GuideProse>
              <IconList items={m.check.traps} icons={TRAP_ICONS} className={LIST} itemClassName={LIST_ITEM} iconClassName="text-destructive" />
              <GuideProse>{t("check.result")}</GuideProse>
            </div>
          </section>

          <section id="power" className="scroll-mt-20">
            <Separator />
            <div className="py-16 px-6 max-w-3xl mx-auto">
              <GuideHeading icon={Zap} title={t("power.title")} />
              <StepList items={m.power.steps} />
            </div>
          </section>

          <section id="find" className="scroll-mt-20">
            <Separator />
            <div className="py-16 px-6 max-w-3xl mx-auto">
              <GuideHeading icon={Radar} title={t("find.title")} />
              <GuideProse>{t("find.body")}</GuideProse>
              <IconList items={m.find.items} icons={FIND_ICONS} className={LIST} itemClassName={LIST_ITEM} iconClassName="text-primary" />
              <div className="grid gap-6">
                <div className="max-w-sm">
                  <ScreenshotCard src={CAMERA_UI.login.src} width={CAMERA_UI.login.width} height={CAMERA_UI.login.height} {...m.find.shots.login} />
                </div>
                <ScreenshotCard src={CAMERA_UI.basic.src} width={CAMERA_UI.basic.width} height={CAMERA_UI.basic.height} {...m.find.shots.basic} />
                <ScreenshotCard src={CAMERA_UI.version.src} width={CAMERA_UI.version.width} height={CAMERA_UI.version.height} {...m.find.shots.version} />
              </div>
            </div>
          </section>

          <section id="streams" className="scroll-mt-20">
            <Separator />
            <div className="py-16 px-6 max-w-3xl mx-auto">
              <GuideHeading icon={Video} title={t("streams.title")} />
              <CodeBlock lines={m.streams.code} />
              {m.streams.body.map((paragraph) => (
                <GuideProse key={paragraph}>{paragraph}</GuideProse>
              ))}
              <div className="mb-8">
                <ScreenshotCard src={CAMERA_UI.video.src} width={CAMERA_UI.video.width} height={CAMERA_UI.video.height} {...m.streams.shot} />
              </div>
              <GuideProse>{t("streams.keyframe")}</GuideProse>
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
              <div className="mb-6 flex flex-wrap gap-3">
                <Button asChild size="lg" className="rounded-xl">
                  <a href={CAMVIEW_DOWNLOAD} target="_blank" rel="noopener noreferrer">
                    <Download />
                    {t("app.download")}
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-xl">
                  <a href={CAMVIEW} target="_blank" rel="noopener noreferrer">
                    {t("app.source")}
                  </a>
                </Button>
              </div>
              <GuideProse>{t("app.requirements")}</GuideProse>
              <h3 className="mt-10 mb-4 text-xl font-semibold text-ink">{t("app.setupTitle")}</h3>
              <StepList items={m.app.steps} />
            </div>
            <div className="px-6 max-w-5xl mx-auto">
              <CamviewShotGrid shots={CAMVIEW_SHOTS.phone} className="sm:grid-cols-2 lg:grid-cols-3" />
            </div>
            <div className="pt-6 pb-16 px-6 max-w-3xl mx-auto">
              <CamviewShotGrid shots={CAMVIEW_SHOTS.landscape} className="mb-6" />
              <CamviewShotGrid shots={CAMVIEW_SHOTS.notification} className="mb-10 max-w-md" />
              <h3 className="mt-10 mb-4 text-xl font-semibold text-ink">{t("app.problemsTitle")}</h3>
              <GuideProse>{t("app.problemsIntro")}</GuideProse>
              <IconList items={m.app.problems} icons={PROBLEM_ICONS} className={LIST} itemClassName={LIST_ITEM} iconClassName="text-primary" />
              <CamviewShotGrid shots={CAMVIEW_SHOTS.problems} className="mb-10" />
              <h3 className="mt-10 mb-4 text-xl font-semibold text-ink">{t("app.limitsTitle")}</h3>
              <IconList items={m.app.limits} icons={LIMIT_ICONS} className={LIST} itemClassName={LIST_ITEM} iconClassName="text-muted-foreground" />
            </div>
          </section>

          <section id="phone" className="scroll-mt-20">
            <Separator />
            <div className="py-16 px-6 max-w-3xl mx-auto">
              <GuideHeading icon={MonitorPlay} title={t("phone.title")} />
              <GuideProse>{t("phone.intro")}</GuideProse>
              <StepList items={m.phone.steps} />
              <h3 className="mt-10 mb-4 text-xl font-semibold text-ink">{t("phone.quirksTitle")}</h3>
              <IconList items={m.phone.quirks} icons={QUIRK_ICONS} className={LIST} itemClassName={LIST_ITEM} iconClassName="text-primary" />
            </div>
          </section>

          <section id="record" className="scroll-mt-20">
            <Separator />
            <div className="py-16 px-6 max-w-3xl mx-auto">
              <GuideHeading icon={CircleDot} title={t("record.title")} />
              <GuideProse>{t("record.intro")}</GuideProse>
              <CodeBlock lines={[m.record.code]} />
            </div>
          </section>

          <section id="security" className="scroll-mt-20">
            <Separator />
            <div className="py-16 px-6 max-w-3xl mx-auto">
              <GuideHeading icon={ShieldAlert} title={t("security.title")} />
              <IconList items={m.security.items} icons={SECURITY_ICONS} className={LIST} itemClassName={LIST_ITEM} iconClassName="text-destructive" />
              <div className="grid gap-6">
                <ScreenshotCard src={CAMERA_UI.ports.src} width={CAMERA_UI.ports.width} height={CAMERA_UI.ports.height} {...m.security.shots.ports} />
                <ScreenshotCard src={CAMERA_UI.p2p.src} width={CAMERA_UI.p2p.width} height={CAMERA_UI.p2p.height} {...m.security.shots.p2p} />
              </div>
            </div>
          </section>

          <section id="missing" className="scroll-mt-20">
            <Separator />
            <div className="py-16 px-6 max-w-3xl mx-auto">
              <GuideHeading icon={CircleHelp} title={t("missing.title")} />
              <GuideProse>{t("missing.body")}</GuideProse>
            </div>
          </section>

          <section id="get" className="scroll-mt-20">
            <Separator />
            <div className="py-16 px-6 max-w-3xl mx-auto">
              <GuideHeading icon={Download} title={t("cta.title")} />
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
