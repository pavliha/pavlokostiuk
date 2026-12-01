import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { hasLocale, useMessages, useTranslations } from "next-intl"
import { use } from "react"
import { ArrowLeft } from "lucide-react"

import BulletList from "@/components/BulletList"
import CodeBlock from "@/components/CodeBlock"
import GuideProse from "@/components/GuideProse"
import GuideTable from "@/components/GuideTable"
import SectionHeading from "@/components/SectionHeading"
import { GlobalFooter } from "@/components/SiteChrome"
import SiteNav from "@/components/SiteNav"
import StepList from "@/components/StepList"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { EMAIL } from "@/content/site"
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
  const t = await getTranslations({ locale, namespace: "guides.ms350dh.meta" })
  return {
    title: t("title"),
    description: t("description"),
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
        <header className="px-6 sm:px-10 pt-32 pb-14">
          <div className="max-w-3xl mx-auto">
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
            <p className="text-sm text-muted-foreground leading-relaxed">{t("hero.tested")}</p>
          </div>
        </header>

        <article>
          <section id="needs" className="scroll-mt-20">
            <Separator />
            <div className="py-16 px-6 max-w-3xl mx-auto">
              <SectionHeading title={t("needs.title")} />
              <BulletList items={m.needs.items} className={BULLETS} itemClassName={BULLET_ITEM} dotClassName="bg-ledger" />
            </div>
          </section>

          <section id="pinout" className="scroll-mt-20">
            <Separator />
            <div className="py-16 px-6 max-w-3xl mx-auto">
              <SectionHeading title={t("pinout.title")} />
              <GuideProse>{t("pinout.orientation")}</GuideProse>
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

          <section id="phone" className="scroll-mt-20">
            <Separator />
            <div className="py-16 px-6 max-w-3xl mx-auto">
              <SectionHeading title={t("phone.title")} />
              <GuideProse>{t("phone.intro")}</GuideProse>
              <StepList items={m.phone.steps} />
              <GuideProse>{t("phone.adaptersIntro")}</GuideProse>
              <GuideTable head={m.phone.adaptersHead} rows={m.phone.adapters} />
              <GuideProse>{t("phone.adaptersAdvice")}</GuideProse>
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
              <Button asChild size="lg" className="rounded-xl">
                <a href={`mailto:${EMAIL}`}>{t("missing.contact")}</a>
              </Button>
            </div>
          </section>
        </article>
      </main>

      <GlobalFooter />
    </>
  )
}

export default Ms350dhGuidePage
