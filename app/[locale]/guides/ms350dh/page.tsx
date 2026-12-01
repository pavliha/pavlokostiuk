import type { Metadata } from "next"
import Image from "next/image"
import { notFound } from "next/navigation"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { hasLocale, useMessages, useTranslations } from "next-intl"
import { use } from "react"
import { ArrowLeft, Download } from "lucide-react"

import BulletList from "@/components/BulletList"
import CamviewShotGrid from "@/components/CamviewShotGrid"
import CodeBlock from "@/components/CodeBlock"
import ScreenshotCard from "@/components/ScreenshotCard"
import GuideProse from "@/components/GuideProse"
import GuideTable from "@/components/GuideTable"
import SectionHeading from "@/components/SectionHeading"
import { GlobalFooter } from "@/components/SiteChrome"
import SiteNav from "@/components/SiteNav"
import StepList from "@/components/StepList"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { CAMVIEW_SHOTS, MS350DH_PHOTOS } from "@/content/media"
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

const BULLETS = "space-y-3 max-w-2xl mb-8"
const BULLET_ITEM = "text-base text-ink-2 leading-[1.6]"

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
              <BulletList
                items={m.hero.points}
                className="space-y-2 mb-8"
                itemClassName="text-base text-ink leading-[1.5] font-medium"
                dotClassName="bg-primary"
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
              <SectionHeading title={t("needs.title")} />
              <BulletList items={m.needs.items} className={BULLETS} itemClassName={BULLET_ITEM} dotClassName="bg-ledger" />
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
              <SectionHeading title={t("pinout.title")} />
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
              <GuideTable head={m.pinout.head} rows={m.pinout.rows} />
              <BulletList items={m.pinout.notes} className={BULLETS} itemClassName={BULLET_ITEM} dotClassName="bg-ledger" />
            </div>
          </section>

          <section id="check" className="scroll-mt-20">
            <Separator />
            <div className="py-16 px-6 max-w-3xl mx-auto">
              <SectionHeading title={t("check.title")} />
              <GuideProse>{t("check.intro")}</GuideProse>
              <StepList items={m.check.traps} />
              <GuideProse>{t("check.result")}</GuideProse>
            </div>
          </section>

          <section id="power" className="scroll-mt-20">
            <Separator />
            <div className="py-16 px-6 max-w-3xl mx-auto">
              <SectionHeading title={t("power.title")} />
              <StepList items={m.power.steps} />
            </div>
          </section>

          <section id="find" className="scroll-mt-20">
            <Separator />
            <div className="py-16 px-6 max-w-3xl mx-auto">
              <SectionHeading title={t("find.title")} />
              <GuideProse>{t("find.body")}</GuideProse>
              <BulletList items={m.find.items} className={BULLETS} itemClassName={BULLET_ITEM} dotClassName="bg-ledger" />
            </div>
          </section>

          <section id="streams" className="scroll-mt-20">
            <Separator />
            <div className="py-16 px-6 max-w-3xl mx-auto">
              <SectionHeading title={t("streams.title")} />
              <CodeBlock lines={m.streams.code} />
              {m.streams.body.map((paragraph) => (
                <GuideProse key={paragraph}>{paragraph}</GuideProse>
              ))}
            </div>
          </section>

          <section id="adapters" className="scroll-mt-20">
            <Separator />
            <div className="py-16 px-6 max-w-3xl mx-auto">
              <SectionHeading title={t("adapters.title")} />
              <GuideProse>{t("adapters.intro")}</GuideProse>
              <GuideTable head={m.adapters.head} rows={m.adapters.rows} />
              <GuideProse>{t("adapters.advice")}</GuideProse>
            </div>
          </section>

          <section id="app" className="scroll-mt-20">
            <Separator />
            <div className="pt-16 pb-10 px-6 max-w-3xl mx-auto">
              <SectionHeading title={t("app.title")} />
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
              <BulletList items={m.app.problems} className={BULLETS} itemClassName={BULLET_ITEM} dotClassName="bg-ledger" />
              <CamviewShotGrid shots={CAMVIEW_SHOTS.problems} className="mb-10" />
              <h3 className="mt-10 mb-4 text-xl font-semibold text-ink">{t("app.limitsTitle")}</h3>
              <BulletList items={m.app.limits} className={BULLETS} itemClassName={BULLET_ITEM} dotClassName="bg-ledger" />
            </div>
          </section>

          <section id="phone" className="scroll-mt-20">
            <Separator />
            <div className="py-16 px-6 max-w-3xl mx-auto">
              <SectionHeading title={t("phone.title")} />
              <GuideProse>{t("phone.intro")}</GuideProse>
              <StepList items={m.phone.steps} />
              <h3 className="mt-10 mb-4 text-xl font-semibold text-ink">{t("phone.quirksTitle")}</h3>
              <BulletList items={m.phone.quirks} className={BULLETS} itemClassName={BULLET_ITEM} dotClassName="bg-ledger" />
            </div>
          </section>

          <section id="record" className="scroll-mt-20">
            <Separator />
            <div className="py-16 px-6 max-w-3xl mx-auto">
              <SectionHeading title={t("record.title")} />
              <GuideProse>{t("record.intro")}</GuideProse>
              <CodeBlock lines={[m.record.code]} />
            </div>
          </section>

          <section id="security" className="scroll-mt-20">
            <Separator />
            <div className="py-16 px-6 max-w-3xl mx-auto">
              <SectionHeading title={t("security.title")} />
              <BulletList items={m.security.items} className={BULLETS} itemClassName={BULLET_ITEM} dotClassName="bg-primary" />
            </div>
          </section>

          <section id="missing" className="scroll-mt-20">
            <Separator />
            <div className="py-16 px-6 max-w-3xl mx-auto">
              <SectionHeading title={t("missing.title")} />
              <GuideProse>{t("missing.body")}</GuideProse>
            </div>
          </section>

          <section id="get" className="scroll-mt-20">
            <Separator />
            <div className="py-16 px-6 max-w-3xl mx-auto">
              <SectionHeading title={t("cta.title")} />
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
