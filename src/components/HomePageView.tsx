import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Layers,
  RefreshCw,
  ScrollText,
  Star,
  Timer,
  Tv,
  X,
  Zap,
} from "lucide-react";
import { ChromeIcon, ChromeWebStoreIcon } from "@/components/BrandIcons";
import { DemoVideoEmbed } from "@/components/DemoVideoEmbed";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ScreenshotsShowcase } from "@/components/ScreenshotsShowcase";
import { TabRevolverDemo } from "@/components/TabRevolverDemo";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";
import { BLOG_POSTS } from "@/lib/blog";
import { CHROME_WEB_STORE_URL, type FeatureItem, SITE_URL } from "@/lib/constants";
import { DICTIONARIES, LOCALE_LABELS, LOCALES, type Locale } from "@/lib/i18n";

function FeatureIcon({ name }: { name: FeatureItem["iconName"] }) {
  const cls = "h-5 w-5 text-[#1A1A1A]";
  switch (name) {
    case "timer":
      return <Timer className={cls} aria-hidden="true" />;
    case "tv":
      return <Tv className={cls} aria-hidden="true" />;
    case "layers":
      return <Layers className={cls} aria-hidden="true" />;
    case "refresh":
      return <RefreshCw className={cls} aria-hidden="true" />;
    case "scroll":
      return <ScrollText className={cls} aria-hidden="true" />;
    case "zap":
      return <Zap className={cls} aria-hidden="true" />;
  }
}

export function HomePageView({ locale }: { locale: Locale }) {
  const dict = DICTIONARIES[locale];
  const pageUrl =
    locale === "en" ? SITE_URL : `${SITE_URL}${LOCALE_LABELS[locale].path}`;

  const softwareJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: dict.seo.title,
    url: pageUrl,
    inLanguage: locale,
    downloadUrl: CHROME_WEB_STORE_URL,
    operatingSystem: "Google Chrome, Microsoft Edge, Brave, Chromium",
    applicationCategory: "BrowserExtension",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.5",
      ratingCount: "11",
      bestRating: "5",
      worstRating: "1",
    },
    description: dict.seo.description,
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: dict.faq.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Tab Revolver",
    alternateName: ["TabRevolver", "tabrevolver.com"],
    url: `${SITE_URL}/`,
    inLanguage: locale,
  };

  return (
    <div lang={locale} className="min-h-screen flex flex-col bg-white text-[#1A1A1A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />

      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-black/6 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link
            href={LOCALE_LABELS[locale].path}
            className="flex items-center gap-2.5 font-semibold tracking-tight text-[#1A1A1A] group"
          >
            <Image
              src="/logo.svg"
              alt="Tab Revolver logo"
              width={26}
              height={26}
              className="h-6 w-6 transition-transform duration-500 group-hover:rotate-180"
            />
            <span className="text-base">Tab Revolver</span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-neutral-600"
          >
            <a
              href="#features"
              data-track="clicked_nav_link"
              data-track-location="header"
              data-track-label="features"
              className="transition-colors hover:text-[#1A1A1A]"
            >
              {dict.nav.features}
            </a>
            <a
              href="#how-it-works"
              data-track="clicked_nav_link"
              data-track-location="header"
              data-track-label="how_it_works"
              className="transition-colors hover:text-[#1A1A1A]"
            >
              {dict.nav.howItWorks}
            </a>
            <a
              href="#use-cases"
              data-track="clicked_nav_link"
              data-track-location="header"
              data-track-label="use_cases"
              className="transition-colors hover:text-[#1A1A1A]"
            >
              {dict.nav.useCases}
            </a>
            <a
              href="#faq"
              data-track="clicked_nav_link"
              data-track-location="header"
              data-track-label="faq"
              className="transition-colors hover:text-[#1A1A1A]"
            >
              {dict.nav.faq}
            </a>
            <Link
              href="/blog"
              data-track="clicked_nav_link"
              data-track-location="header"
              data-track-label="blog"
              className="transition-colors hover:text-[#1A1A1A]"
            >
              {dict.nav.blog}
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            {/* Language Switcher */}
            <nav
              aria-label="Language switcher"
              className="hidden sm:flex items-center rounded-full border border-black/10 bg-neutral-50 p-0.5 text-xs font-medium"
            >
              {LOCALES.map((loc) => {
                const active = loc === locale;
                return (
                  <Link
                    key={loc}
                    href={LOCALE_LABELS[loc].path}
                    hrefLang={loc}
                    data-track="clicked_language_switch"
                    data-track-location="header"
                    data-track-label={loc}
                    className={`rounded-full px-2.5 py-1 transition-colors ${
                      active
                        ? "bg-[#1A1A1A] text-white"
                        : "text-neutral-600 hover:text-[#1A1A1A]"
                    }`}
                  >
                    {LOCALE_LABELS[loc].short}
                  </Link>
                );
              })}
            </nav>

            <a
              href={CHROME_WEB_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-track="clicked_download_cta"
              data-track-location="header"
              data-track-label={dict.nav.cta}
              className="inline-flex items-center gap-2 rounded-full bg-[#1A1A1A] px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-neutral-800"
            >
              <ChromeIcon className="h-4 w-4 shrink-0" />
              <span>{dict.nav.cta}</span>
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden px-6 pt-16 pb-20 sm:pt-24 sm:pb-28">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(ellipse_at_top,rgba(195,224,70,0.16),transparent_65%)]"
          />
          <div className="mx-auto max-w-5xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-xs font-medium text-neutral-700 shadow-2xs">
              <ChromeIcon className="h-3.5 w-3.5 shrink-0" />
              <span>{dict.hero.badge}</span>
            </div>

            <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-[#1A1A1A] sm:text-6xl sm:leading-[1.08]">
              {dict.hero.h1}
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-neutral-600 sm:text-lg">
              {dict.hero.subtitle}
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={CHROME_WEB_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-track="clicked_download_cta"
                data-track-location="hero_primary"
                data-track-label={dict.hero.primaryCta}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#1A1A1A] px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-sm transition-colors hover:bg-neutral-800"
              >
                <ChromeWebStoreIcon className="h-5 w-5 shrink-0" />
                <span>{dict.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#how-it-works"
                data-track="clicked_secondary_cta"
                data-track-location="hero_secondary"
                data-track-label={dict.hero.secondaryCta}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-black/12 bg-white px-6 py-3.5 text-sm sm:text-base font-medium text-[#1A1A1A] transition-colors hover:bg-neutral-50"
              >
                <span>{dict.hero.secondaryCta}</span>
              </a>
            </div>

            {/* Trust Stats */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm font-medium text-neutral-600">
              <span className="inline-flex items-center gap-1.5">
                <Star
                  className="h-4 w-4 fill-amber-400 text-amber-400"
                  aria-hidden="true"
                />
                <strong className="text-[#1A1A1A]">4.5★</strong>{" "}
                {dict.hero.ratingText}
              </span>
              <span className="text-neutral-300" aria-hidden="true">
                •
              </span>
              <span>
                <strong className="text-[#1A1A1A]">9,000+</strong>{" "}
                {dict.hero.usersText}
              </span>
              <span className="text-neutral-300" aria-hidden="true">
                •
              </span>
              <span>{dict.hero.browsersText}</span>
            </div>

            {/* Interactive Live Demo */}
            <div className="mt-14">
              <TabRevolverDemo
                labels={{
                  activeLabelPrefix:
                    locale === "en"
                      ? "Active Tab"
                      : locale === "ja"
                        ? "表示タブ"
                        : locale === "es"
                          ? "Pestaña"
                          : "Aba",
                  paused: dict.demo.paused,
                  streamTitle: dict.demo.streamTitle,
                  streamSubtitle: dict.demo.streamSubtitle,
                  rotatingSuffix:
                    locale === "en"
                      ? "click any tab above to preview."
                      : locale === "ja"
                        ? "上のタブをクリックしてプレビューできます。"
                        : locale === "es"
                          ? "haz clic en cualquier pestaña para probar."
                          : "clique em qualquer aba acima para testar.",
                }}
              />
            </div>
          </div>
        </section>

        {/* Why Choose Tab Revolver Comparison */}
        <section className="border-t border-black/6 bg-[#FAFAFA] px-6 py-20 sm:py-24">
          <div className="mx-auto max-w-5xl">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                {dict.comparison.eyebrow}
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1A1A1A] sm:text-4xl">
                {dict.comparison.title}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-neutral-600">
                {dict.comparison.subtitle}
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <div className="rounded-3xl border border-black/8 bg-white p-8">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600">
                  <X className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-[#1A1A1A]">
                  {dict.comparison.manualTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-500">
                  {dict.comparison.manualDesc}
                </p>
                <ul className="mt-6 space-y-3 text-sm text-neutral-600">
                  {dict.comparison.manualBullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <X
                        className="mt-0.5 h-4 w-4 shrink-0 text-red-400"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border-2 border-[#1A1A1A] bg-white p-8 shadow-[0_12px_36px_rgba(0,0,0,0.05)]">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#1A1A1A] text-white">
                  <Check className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-[#1A1A1A]">
                  {dict.comparison.autoTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                  {dict.comparison.autoDesc}
                </p>
                <ul className="mt-6 space-y-3 text-sm text-neutral-800 font-medium">
                  {dict.comparison.autoBullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="border-t border-black/6 px-6 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                {dict.features.eyebrow}
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1A1A1A] sm:text-4xl">
                {dict.features.title}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-neutral-600">
                {dict.features.subtitle}
              </p>
            </div>

            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {dict.features.items.map((feature) => (
                <article
                  key={feature.id}
                  className="rounded-2xl border border-black/8 bg-white p-7 transition-all hover:border-black/20 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)]"
                >
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-neutral-100">
                    <FeatureIcon name={feature.iconName} />
                  </div>
                  <h3 className="text-base font-semibold text-[#1A1A1A]">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                    {feature.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Product Screenshots */}
        <section className="border-t border-black/6 bg-[#FAFAFA] px-6 py-20 sm:py-24">
          <div className="mx-auto max-w-5xl">
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                {dict.screenshots.eyebrow}
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1A1A1A] sm:text-4xl">
                {dict.screenshots.title}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-neutral-600">
                {dict.screenshots.subtitle}
              </p>
            </div>
            <ScreenshotsShowcase
              tabs={dict.screenshots.tabs}
              badge={dict.screenshots.badge}
            />
          </div>
        </section>

        {/* How It Works */}
        <section
          id="how-it-works"
          className="border-t border-black/6 bg-white px-6 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-5xl">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                {dict.howItWorks.eyebrow}
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1A1A1A] sm:text-4xl">
                {dict.howItWorks.title}
              </h2>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {dict.howItWorks.steps.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-black/8 bg-white p-7"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#1A1A1A] font-mono text-sm font-bold text-white">
                    {item.step}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-[#1A1A1A]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Demo Video */}
        <section className="border-t border-black/6 bg-[#FAFAFA] px-6 py-20 sm:py-24">
          <div className="mx-auto max-w-4xl">
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                {dict.video.eyebrow}
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1A1A1A] sm:text-4xl">
                {dict.video.title}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-neutral-600">
                {dict.video.subtitle}
              </p>
            </div>
            <DemoVideoEmbed
              videoId="sh_VpBeNWjM"
              title={dict.video.title}
              playLabel={dict.video.playLabel}
            />
          </div>
        </section>

        {/* Use Cases */}
        <section
          id="use-cases"
          className="border-t border-black/6 bg-white px-6 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-5xl">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                {dict.useCases.eyebrow}
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1A1A1A] sm:text-4xl">
                {dict.useCases.title}
              </h2>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              {dict.useCases.items.map((uc) => (
                <div
                  key={uc.title}
                  className="rounded-2xl border border-black/8 bg-white p-7 transition-all hover:border-black/20"
                >
                  <h3 className="flex items-center gap-2.5 text-base font-semibold text-[#1A1A1A]">
                    <span aria-hidden="true">{uc.emoji}</span>
                    <span>{uc.title}</span>
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-neutral-600">
                    {uc.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="border-t border-black/6 bg-white px-6 py-20 sm:py-24">
          <div className="mx-auto max-w-4xl">
            <div className="mb-10 text-center">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                {dict.testimonials.eyebrow}
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1A1A1A]">
                {dict.testimonials.title}
              </h2>
            </div>
            <TestimonialsCarousel items={dict.testimonials.items} />
          </div>
        </section>

        {/* FAQ */}
        <section
          id="faq"
          className="border-t border-black/6 bg-[#FAFAFA] px-6 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-3xl">
            <div className="mb-10 text-center">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                {dict.faq.eyebrow}
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1A1A1A]">
                {dict.faq.title}
              </h2>
            </div>
            <FaqAccordion items={dict.faq.items} />
          </div>
        </section>

        {/* Guides & Playbooks Interlinking */}
        <section className="border-t border-black/6 bg-white px-6 py-20 sm:py-24">
          <div className="mx-auto max-w-5xl">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end mb-10">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  {dict.nav.blog}
                </span>
                <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#1A1A1A]">
                  Tab rotation guides &amp; playbooks
                </h2>
              </div>
              <Link
                href="/blog"
                data-track="clicked_blog_index"
                data-track-location="home_guides_section"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1A1A1A] hover:underline"
              >
                <span>View all guides</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {BLOG_POSTS.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  data-track="clicked_blog_card"
                  data-track-location="home_guides_section"
                  data-track-label={post.slug}
                  className="group flex flex-col justify-between rounded-2xl border border-black/8 bg-[#FAFAFA] p-6 transition-all hover:border-black/20 hover:bg-white"
                >
                  <div>
                    <span className="text-xs font-medium text-neutral-500">
                      {post.category} • {post.readTime}
                    </span>
                    <h3 className="mt-2 text-base font-semibold leading-snug text-[#1A1A1A] group-hover:text-neutral-700">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600 line-clamp-3">
                      {post.description}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1A1A1A]">
                    <span>Read guide</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="border-t border-black/6 bg-[#1A1A1A] px-6 py-20 text-white">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-neutral-200">
              <ChromeWebStoreIcon className="h-3.5 w-3.5 shrink-0" />
              <span>{dict.finalCta.badge}</span>
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              {dict.finalCta.title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-neutral-300">
              {dict.finalCta.subtitle}
            </p>
            <div className="mt-8 flex items-center justify-center">
              <a
                href={CHROME_WEB_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-track="clicked_download_cta"
                data-track-location="footer_banner"
                data-track-label={dict.finalCta.button}
                className="inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm sm:text-base font-semibold text-[#1A1A1A] transition-colors hover:bg-neutral-100"
              >
                <ChromeIcon className="h-4 w-4 shrink-0" />
                <span>{dict.finalCta.button}</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-black/8 bg-white px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-xs text-neutral-500 sm:flex-row">
          <div className="flex items-center gap-2 font-medium text-neutral-700">
            <Image
              src="/logo.svg"
              alt="Tab Revolver logo"
              width={20}
              height={20}
              className="h-5 w-5"
            />
            <span>Tab Revolver</span>
            <span className="text-neutral-300">•</span>
            <span>tabrevolver.com</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5">
            {LOCALES.map((loc) => (
              <Link
                key={loc}
                href={LOCALE_LABELS[loc].path}
                hrefLang={loc}
                data-track="clicked_language_switch"
                data-track-location="footer"
                data-track-label={loc}
                className={
                  loc === locale
                    ? "font-semibold text-[#1A1A1A]"
                    : "hover:text-[#1A1A1A]"
                }
              >
                {LOCALE_LABELS[loc].native}
              </Link>
            ))}
            <span className="text-neutral-300" aria-hidden="true">
              |
            </span>
            <Link
              href="/blog"
              data-track="clicked_footer_link"
              data-track-location="footer"
              data-track-label="blog"
              className="hover:text-[#1A1A1A]"
            >
              {dict.nav.blog}
            </Link>
            <span className="text-neutral-300" aria-hidden="true">
              |
            </span>
            <a
              href={CHROME_WEB_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-track="clicked_download_cta"
              data-track-location="footer"
              data-track-label={dict.footer.storeLink}
              className="inline-flex items-center gap-1.5 font-medium text-[#1A1A1A] hover:underline"
            >
              <ChromeWebStoreIcon className="h-3.5 w-3.5 shrink-0" />
              <span>{dict.footer.storeLink}</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
