import {
  ArrowRight,
  Check,
  Globe,
  Layers,
  MousePointerClick,
  RefreshCw,
  ScrollText,
  Sparkles,
  Star,
  Timer,
  Tv,
  X,
  Zap,
} from "lucide-react";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ScreenshotsShowcase } from "@/components/ScreenshotsShowcase";
import { TabRevolverDemo } from "@/components/TabRevolverDemo";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";
import {
  CHROME_WEB_STORE_URL,
  FAQS,
  FEATURES,
  type FeatureItem,
  SITE_URL,
  USE_CASES,
  VARIABL_URL,
} from "@/lib/constants";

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

export default function HomePage() {
  const softwareJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Tab Revolver – Auto rotate tabs for slideshow browsing",
    url: SITE_URL,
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
    description:
      "Automatically rotate through open tabs and turn your browser into a hands-free dashboard display with custom intervals, auto-reload, and auto-scroll.",
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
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
    url: SITE_URL,
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1A1A1A]">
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
          <a
            href="#"
            className="flex items-center gap-2.5 font-semibold tracking-tight text-[#1A1A1A]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#C3E046] text-black shadow-xs">
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="text-base">Tab Revolver</span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-neutral-600"
          >
            <a
              href="#features"
              className="transition-colors hover:text-[#1A1A1A]"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="transition-colors hover:text-[#1A1A1A]"
            >
              How it works
            </a>
            <a
              href="#use-cases"
              className="transition-colors hover:text-[#1A1A1A]"
            >
              Use Cases
            </a>
            <a href="#faq" className="transition-colors hover:text-[#1A1A1A]">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={CHROME_WEB_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#1A1A1A] px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-all hover:bg-neutral-800"
            >
              <Globe className="h-4 w-4 text-[#C3E046]" aria-hidden="true" />
              <span>Add to Chrome</span>
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden px-6 pt-16 pb-20 sm:pt-24 sm:pb-28">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(ellipse_at_top,rgba(195,224,70,0.22),transparent_65%)]"
          />
          <div className="mx-auto max-w-5xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-xs font-medium text-neutral-700 shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-[#84CC16]" />
              <span>Chrome &amp; Microsoft Edge Extension</span>
              <span className="text-neutral-300">•</span>
              <span className="font-semibold text-[#1A1A1A]">Manifest V3</span>
            </div>

            <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-[#1A1A1A] sm:text-6xl sm:leading-[1.08]">
              Revolve tabs &amp; dashboards{" "}
              <span className="inline-block rounded-xl bg-[#C3E046]/55 px-2.5 py-0.5">
                on autopilot.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-neutral-600 sm:text-lg">
              Automatically rotate through open browser tabs at custom speeds,
              auto-reload stale dashboards, and turn any monitor or office TV
              into a hands-free slideshow.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={CHROME_WEB_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#C3E046] px-7 py-3.5 text-sm sm:text-base font-semibold text-[#111111] shadow-sm transition-all hover:bg-[#b5d434]"
              >
                <Globe className="h-5 w-5" aria-hidden="true" />
                <span>Install Free on Chrome &amp; Edge</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#how-it-works"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-black/12 bg-white px-6 py-3.5 text-sm sm:text-base font-medium text-[#1A1A1A] transition-colors hover:bg-neutral-50"
              >
                <span>See how it works</span>
              </a>
            </div>

            {/* Trust Stats */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm font-medium text-neutral-600">
              <span className="inline-flex items-center gap-1.5">
                <Star
                  className="h-4 w-4 fill-amber-400 text-amber-400"
                  aria-hidden="true"
                />
                <strong className="text-[#1A1A1A]">4.5★</strong> on Chrome Web
                Store
              </span>
              <span className="text-neutral-300" aria-hidden="true">
                •
              </span>
              <span>
                <strong className="text-[#1A1A1A]">9,000+</strong> active users
              </span>
              <span className="text-neutral-300" aria-hidden="true">
                •
              </span>
              <span>Works on Chrome, Edge &amp; Brave</span>
            </div>

            {/* Interactive Live Demo */}
            <div className="mt-14">
              <TabRevolverDemo />
            </div>
          </div>
        </section>

        {/* Why Choose Tab Revolver Comparison */}
        <section className="border-t border-black/6 bg-[#FAFAFA] px-6 py-20 sm:py-24">
          <div className="mx-auto max-w-5xl">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Why Choose Tab Revolver
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1A1A1A] sm:text-4xl">
                Stop clicking around between dashboards
              </h2>
              <p className="mt-4 text-sm sm:text-base text-neutral-600">
                Switching tabs manually breaks deep focus and fails on shared
                monitors. Let Tab Revolver cycle your screens automatically.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <div className="rounded-3xl border border-black/8 bg-white p-8">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600">
                  <X className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-[#1A1A1A]">
                  Manual Tab Switching
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-500">
                  Clicking tabs throughout the day drains focus, causes missed
                  alerts, and does not work on unattended TVs or kiosks.
                </p>
                <ul className="mt-6 space-y-3 text-sm text-neutral-600">
                  <li className="flex items-start gap-2.5">
                    <X
                      className="mt-0.5 h-4 w-4 shrink-0 text-red-400"
                      aria-hidden="true"
                    />
                    <span>Repetitive manual clicking to check metrics</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <X
                      className="mt-0.5 h-4 w-4 shrink-0 text-red-400"
                      aria-hidden="true"
                    />
                    <span>Stale dashboards with expired session cookies</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <X
                      className="mt-0.5 h-4 w-4 shrink-0 text-red-400"
                      aria-hidden="true"
                    />
                    <span>Cannot power unattended office wallboards</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-3xl border-2 border-[#1A1A1A] bg-white p-8 shadow-[0_12px_36px_rgba(0,0,0,0.05)]">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#C3E046] text-black">
                  <Check className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-[#1A1A1A]">
                  Tab Revolver Automation
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                  Configure per-tab durations once and let Tab Revolver rotate
                  your browser hands-free for monitoring, analytics, and TVs.
                </p>
                <ul className="mt-6 space-y-3 text-sm text-neutral-800 font-medium">
                  <li className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    <span>Custom duration per individual tab</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    <span>Auto-reload on rotation so data stays fresh</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    <span>Auto-scroll long pages &amp; auto-start on boot</span>
                  </li>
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
                Features
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1A1A1A] sm:text-4xl">
                Everything you need for hands-free tab rotation
              </h2>
              <p className="mt-4 text-sm sm:text-base text-neutral-600">
                Built on modern Manifest V3 APIs for ultra-low memory usage and
                complete control over how your tabs revolve.
              </p>
            </div>

            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((feature) => (
                <article
                  key={feature.id}
                  className="rounded-2xl border border-black/8 bg-white p-7 transition-all hover:border-black/20 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)]"
                >
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#C3E046]/45">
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
                Inside the Extension
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1A1A1A] sm:text-4xl">
                Designed for speed &amp; clarity
              </h2>
              <p className="mt-4 text-sm sm:text-base text-neutral-600">
                Explore the extension popup, per-tab interval editor, saved
                playlists, and multi-device sync.
              </p>
            </div>
            <ScreenshotsShowcase />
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
                Setup in Under 60 Seconds
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1A1A1A] sm:text-4xl">
                How to revolve tabs in Chrome &amp; Edge
              </h2>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {[
                {
                  step: "1",
                  title: "Install in One Click",
                  desc: "Add Tab Revolver from the Chrome Web Store in seconds. Works natively on Chrome, Edge, and Brave.",
                },
                {
                  step: "2",
                  title: "Pick Tabs & Intervals",
                  desc: "Open your dashboards or URLs and set how many seconds each tab should stay on screen.",
                },
                {
                  step: "3",
                  title: "Revolve on Autopilot",
                  desc: "Click Start to turn your browser or office TV into a continuous, self-refreshing slideshow.",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-black/8 bg-white p-7"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#1A1A1A] font-mono text-sm font-bold text-[#C3E046]">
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

        {/* Use Cases */}
        <section id="use-cases" className="border-t border-black/6 px-6 py-20 sm:py-24">
          <div className="mx-auto max-w-5xl">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Everyday Workflows
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1A1A1A] sm:text-4xl">
                Built for teams, ops &amp; wallboards
              </h2>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              {USE_CASES.map((uc) => (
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
        <section className="border-t border-black/6 bg-[#FAFAFA] px-6 py-20 sm:py-24">
          <div className="mx-auto max-w-4xl">
            <div className="mb-10 text-center">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Trusted by 9,000+ Users
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1A1A1A]">
                What people say about Tab Revolver
              </h2>
            </div>
            <TestimonialsCarousel />
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="border-t border-black/6 px-6 py-20 sm:py-24">
          <div className="mx-auto max-w-3xl">
            <div className="mb-10 text-center">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                FAQ
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1A1A1A]">
                Frequently asked questions
              </h2>
            </div>
            <FaqAccordion />
          </div>
        </section>

        {/* Final CTA */}
        <section className="border-t border-black/6 bg-[#1A1A1A] px-6 py-20 text-white">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-[#C3E046]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Free on Chrome Web Store</span>
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to put your tabs on autopilot?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-neutral-300">
              Join 9,000+ professionals using Tab Revolver to monitor
              dashboards, rotate analytics, and power office TVs.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={CHROME_WEB_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#C3E046] px-7 py-3.5 text-sm sm:text-base font-semibold text-[#111111] transition-colors hover:bg-[#b5d434]"
              >
                <MousePointerClick className="h-4 w-4" aria-hidden="true" />
                <span>Add Tab Revolver to Chrome</span>
              </a>
              <a
                href={VARIABL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                <span>Explore Variabl TV App</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-black/8 bg-white px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-xs text-neutral-500 sm:flex-row">
          <div className="flex items-center gap-2 font-medium text-neutral-700">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#C3E046] text-black">
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span>Tab Revolver</span>
            <span className="text-neutral-300">•</span>
            <span>tabrevolver.com</span>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a href="#features" className="hover:text-[#1A1A1A]">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-[#1A1A1A]">
              How it works
            </a>
            <a href="#use-cases" className="hover:text-[#1A1A1A]">
              Use Cases
            </a>
            <a href="#faq" className="hover:text-[#1A1A1A]">
              FAQ
            </a>
            <a
              href={CHROME_WEB_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#1A1A1A] hover:underline"
            >
              Chrome Web Store
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
