import type { Metadata } from "next"
import Image from "next/image"
import { notFound } from "next/navigation"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { hasLocale, useMessages, useTranslations } from "next-intl"
import { use } from "react"
import {
  ArrowLeft,
  CardSim,
  Cpu,
  Download,
  HardDrive,
  HardDriveDownload,
  KeyRound,
  Laptop,
  LifeBuoy,
  Lightbulb,
  Network,
  PackageOpen,
  Power,
  ScanSearch,
  Terminal,
  TriangleAlert,
  Usb,
  Wifi,
  Zap,
} from "lucide-react"

import CommandBlock from "@/components/CommandBlock"
import CommandStepList from "@/components/CommandStepList"
import GuideHeading from "@/components/GuideHeading"
import GuideProse from "@/components/GuideProse"
import GuideTable from "@/components/GuideTable"
import IconList from "@/components/IconList"
import ScreenshotCard from "@/components/ScreenshotCard"
import { GlobalFooter } from "@/components/SiteChrome"
import SiteNav from "@/components/SiteNav"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { UZ801_PHOTOS } from "@/content/media"
import { EMAIL } from "@/content/site"
import { OPENSTICK_IMAGE, UZ801_COMMANDS } from "@/content/uz801"
import { Link } from "@/i18n/navigation"
import { locales, routing } from "@/i18n/routing"

const PATH = "/guides/uz801-openstick"

export const generateStaticParams = () => locales.map((locale) => ({ locale }))

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> => {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const t = await getTranslations({ locale, namespace: "guides.uz801-openstick" })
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
          url: UZ801_PHOTOS.board.src,
          width: UZ801_PHOTOS.board.width,
          height: UZ801_PHOTOS.board.height,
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
const SECTION = "py-16 px-6 max-w-3xl mx-auto"

const HERO_ICONS = [Terminal, Cpu, Usb]
const NEEDS_ICONS = [Usb, Laptop, Download, HardDrive, CardSim]
const WARNING_ICONS = [TriangleAlert]
const NOTE_ICONS = [Lightbulb]
const KNOW_ICONS = [KeyRound, LifeBuoy, HardDrive, Usb]
const CHECK_STATUSES = ["ok", "ok", "no", "unknown"] as const
const CONNECT_STATUSES = ["ok", "unknown", "ok", "ok"] as const
const TESTED_STATUSES = ["ok", "ok", "ok", "unknown", "unknown"] as const

const Uz801OpenstickGuidePage = ({ params }: { params: Promise<{ locale: string }> }) => {
  const { locale } = use(params)
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)
  const guides = useTranslations("guides")
  const t = useTranslations("guides.uz801-openstick")
  const common = useTranslations("common")
  const nav = useTranslations("nav")
  const m = useMessages().guides["uz801-openstick"]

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
                  <a href={OPENSTICK_IMAGE} target="_blank" rel="noopener noreferrer">
                    <Download />
                    {t("hero.image")}
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-xl">
                  <a href="#flash">{t("hero.flash")}</a>
                </Button>
              </div>
            </div>
            <figure>
              <Image
                src={UZ801_PHOTOS.board.src}
                alt={t("hero.imageAlt")}
                width={UZ801_PHOTOS.board.width}
                height={UZ801_PHOTOS.board.height}
                sizes="(min-width: 1024px) 600px, 100vw"
                priority
                className="w-full h-auto rounded-2xl border border-rule shadow-2xl"
              />
              <figcaption className="mt-3 text-sm text-muted-foreground">{t("hero.imageCaption")}</figcaption>
            </figure>
          </div>
        </header>

        <article>
          <section id="check" className="scroll-mt-20">
            <Separator />
            <div className={SECTION}>
              <GuideHeading icon={ScanSearch} title={t("check.title")} />
              <GuideProse>{t("check.intro")}</GuideProse>
              <GuideTable head={m.check.head} rows={m.check.rows} statuses={CHECK_STATUSES} />
              <GuideProse>{t("check.command")}</GuideProse>
              <CommandBlock lines={UZ801_COMMANDS.check} className="mb-8 max-w-2xl" />
              <ScreenshotCard
                src={UZ801_PHOTOS.label.src}
                width={UZ801_PHOTOS.label.width}
                height={UZ801_PHOTOS.label.height}
                {...m.check.photo}
              />
            </div>
          </section>

          <section id="needs" className="scroll-mt-20">
            <Separator />
            <div className={SECTION}>
              <GuideHeading icon={PackageOpen} title={t("needs.title")} />
              <IconList items={m.needs.items} icons={NEEDS_ICONS} className={LIST} itemClassName={LIST_ITEM} iconClassName="text-primary" />
            </div>
          </section>

          <section id="backup" className="scroll-mt-20">
            <Separator />
            <div className={SECTION}>
              <GuideHeading icon={HardDriveDownload} title={t("backup.title")} />
              <IconList
                items={[m.backup.warning]}
                icons={WARNING_ICONS}
                className={LIST}
                itemClassName={`${LIST_ITEM} font-medium`}
                iconClassName="text-destructive"
              />
              <CommandStepList items={m.backup.steps} commands={UZ801_COMMANDS.backup} />
              <IconList items={[m.backup.note]} icons={NOTE_ICONS} className={LIST} itemClassName={LIST_ITEM} iconClassName="text-primary" />
            </div>
          </section>

          <section id="flash" className="scroll-mt-20">
            <Separator />
            <div className={SECTION}>
              <GuideHeading icon={Zap} title={t("flash.title")} />
              <GuideProse>{t("flash.intro")}</GuideProse>
              <IconList
                items={[m.flash.warning]}
                icons={WARNING_ICONS}
                className={LIST}
                itemClassName={`${LIST_ITEM} font-medium`}
                iconClassName="text-destructive"
              />
              <CommandStepList items={m.flash.steps} commands={UZ801_COMMANDS.flash} />
            </div>
          </section>

          <section id="boot" className="scroll-mt-20">
            <Separator />
            <div className={SECTION}>
              <GuideHeading icon={Power} title={t("boot.title")} />
              <GuideProse>{t("boot.intro")}</GuideProse>
              <CommandStepList items={m.boot.steps} commands={UZ801_COMMANDS.boot} />
              <ScreenshotCard
                src={UZ801_PHOTOS.leds.src}
                width={UZ801_PHOTOS.leds.width}
                height={UZ801_PHOTOS.leds.height}
                {...m.boot.photo}
              />
            </div>
          </section>

          <section id="connect" className="scroll-mt-20">
            <Separator />
            <div className={SECTION}>
              <GuideHeading icon={Network} title={t("connect.title")} />
              <GuideProse>{t("connect.intro")}</GuideProse>
              <CommandBlock lines={UZ801_COMMANDS.login} className="mb-8 max-w-2xl" />
              <GuideTable head={m.connect.head} rows={m.connect.rows} statuses={CONNECT_STATUSES} />
              <h3 className={SUBHEADING}>{t("connect.macTitle")}</h3>
              <GuideProse>{t("connect.macIntro")}</GuideProse>
              <CommandStepList items={m.connect.macSteps} commands={UZ801_COMMANDS.mac} />
            </div>
          </section>

          <section id="result" className="scroll-mt-20">
            <Separator />
            <div className={SECTION}>
              <GuideHeading icon={Wifi} title={t("result.title")} />
              <GuideTable head={m.result.head} rows={m.result.rows} />
              <h3 className={SUBHEADING}>{t("result.testedTitle")}</h3>
              <GuideTable head={m.result.testedHead} rows={m.result.testedRows} statuses={TESTED_STATUSES} />
            </div>
          </section>

          <section id="know" className="scroll-mt-20">
            <Separator />
            <div className={SECTION}>
              <GuideHeading icon={Lightbulb} title={t("know.title")} />
              <IconList items={m.know.items} icons={KNOW_ICONS} className={LIST} itemClassName={LIST_ITEM} iconClassName="text-primary" />
              <p className="max-w-2xl text-sm text-muted-foreground leading-[1.6]">{t("know.credit")}</p>
            </div>
          </section>

          <section id="help" className="scroll-mt-20">
            <Separator />
            <div className={SECTION}>
              <GuideHeading icon={LifeBuoy} title={t("cta.title")} />
              <GuideProse>{t("cta.body")}</GuideProse>
              <Button asChild size="lg" variant="outline" className="rounded-xl">
                <a href={`mailto:${EMAIL}`}>{t("cta.email")}</a>
              </Button>
            </div>
          </section>
        </article>
      </main>

      <GlobalFooter />
    </>
  )
}

export default Uz801OpenstickGuidePage
