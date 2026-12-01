import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { hasLocale, useTranslations } from "next-intl"
import { use } from "react"
import { ArrowRight } from "lucide-react"

import { GlobalFooter } from "@/components/SiteChrome"
import SiteNav from "@/components/SiteNav"
import { EMAIL } from "@/content/site"
import { GUIDE_KEYS } from "@/content/structure"
import { Link } from "@/i18n/navigation"
import { locales, routing } from "@/i18n/routing"

export const generateStaticParams = () => locales.map((locale) => ({ locale }))

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> => {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const t = await getTranslations({ locale, namespace: "guides.meta" })
  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: `/${locale}/guides`,
      languages: {
        ...Object.fromEntries(locales.map((code) => [code, `/${code}/guides`])),
        "x-default": `/${routing.defaultLocale}/guides`,
      },
    },
  }
}

const GuidesPage = ({ params }: { params: Promise<{ locale: string }> }) => {
  const { locale } = use(params)
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)
  const t = useTranslations("guides")
  const common = useTranslations("common")
  const nav = useTranslations("nav")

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

      <main className="px-6 sm:px-10 pt-32 pb-24">
        <div className="max-w-3xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
            {t("index.kicker")}
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.05] text-foreground mb-6 text-balance">
            {t("index.title")}
          </h1>
          <p className="text-foreground/80 text-lg mb-12 leading-relaxed">{t("index.intro")}</p>

          <ul className="flex flex-col gap-4">
            {GUIDE_KEYS.map((key) => (
              <li key={key}>
                <Link
                  href={`/guides/${key}`}
                  className="group flex flex-col gap-2 border border-rule bg-card rounded-xl p-6 hover:border-primary/40 transition-colors"
                >
                  <span className="text-lg font-semibold text-ink">{t(`${key}.card.title`)}</span>
                  <span className="text-base text-ink-2 leading-[1.55]">{t(`${key}.card.summary`)}</span>
                  <span className="mt-2 flex items-center gap-2 text-sm font-medium text-primary dark:text-brand-light">
                    {t("index.read")}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>

      <GlobalFooter />
    </>
  )
}

export default GuidesPage
