import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import {
  ArrowRight,
  Calendar,
  ChevronRight,
  Clock,
  Hash,
} from "lucide-react";
import { ChromeIcon, ChromeWebStoreIcon } from "@/components/BrandIcons";
import {
  CopyLinkButton,
  ReadingProgressBar,
} from "@/components/ReadingProgressBar";
import { BLOG_POSTS, getBlogPostBySlug } from "@/lib/blog";
import { CHROME_WEB_STORE_URL, SITE_URL } from "@/lib/constants";

function RichText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, idx) => {
        const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (match) {
          const [, label, href] = match;
          return (
            <Link
              key={`${href}-${idx}`}
              href={href}
              className="font-medium text-[#1A1A1A] underline decoration-black/25 underline-offset-4 transition-colors hover:decoration-[#1A1A1A]"
            >
              {label}
            </Link>
          );
        }
        return <Fragment key={idx}>{part}</Fragment>;
      })}
    </>
  );
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  const url = `${SITE_URL}/blog/${post.slug}`;

  return {
    metadataBase: new URL(SITE_URL),
    title: `${post.seoTitle} | Tab Revolver`,
    description: post.description,
    keywords: post.keywords,
    authors: [{ name: post.author.name }],
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      title: post.seoTitle,
      description: post.description,
      url,
      siteName: "Tab Revolver",
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author.name],
      images: [
        {
          url: post.coverImage,
          width: 1280,
          height: 800,
          alt: post.coverAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.seoTitle,
      description: post.description,
      images: [post.coverImage],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const postUrl = `${SITE_URL}/blog/${post.slug}`;
  const relatedPosts = post.relatedSlugs
    .map((s) => getBlogPostBySlug(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const tocItems = [
    ...post.sections.map((s) => ({ id: s.id, title: s.heading })),
    ...(post.faqs.length > 0
      ? [{ id: "frequently-asked-questions", title: "Frequently Asked Questions" }]
      : []),
  ];

  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: `${SITE_URL}${post.coverImage}`,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    inLanguage: "en",
    author: {
      "@type": "Person",
      name: post.author.name,
      jobTitle: post.author.role,
    },
    publisher: {
      "@type": "Organization",
      name: "Tab Revolver",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/icon.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": postUrl,
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${SITE_URL}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: postUrl,
      },
    ],
  };

  const faqJsonLd =
    post.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1A1A1A]">
      <ReadingProgressBar />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-black/6 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link
            href="/"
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
            <Link href="/#features" className="hover:text-[#1A1A1A]">
              Features
            </Link>
            <Link href="/#how-it-works" className="hover:text-[#1A1A1A]">
              How it works
            </Link>
            <Link href="/#use-cases" className="hover:text-[#1A1A1A]">
              Use Cases
            </Link>
            <Link href="/blog" className="font-semibold text-[#1A1A1A]">
              Blog
            </Link>
          </nav>

          <a
            href={CHROME_WEB_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#1A1A1A] px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-neutral-800"
          >
            <ChromeIcon className="h-4 w-4 shrink-0" />
            <span>Add to Chrome &amp; Edge</span>
          </a>
        </div>
      </header>

      <main className="flex-1 px-6 pt-10 pb-20 sm:pt-14">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Desktop Sticky Sidebar: TOC + Share */}
            <aside className="hidden lg:block lg:col-span-3">
              <div className="sticky top-24 space-y-8">
                <div>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                    On this page
                  </p>
                  <nav
                    aria-label="Table of contents"
                    className="space-y-2 border-l border-black/8 pl-3.5"
                  >
                    {tocItems.map((item) => (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        className="block text-xs leading-relaxed text-neutral-600 transition-colors hover:text-[#1A1A1A]"
                      >
                        {item.title}
                      </a>
                    ))}
                  </nav>
                </div>

                <div className="space-y-2.5 border-t border-black/8 pt-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                    Share guide
                  </p>
                  <CopyLinkButton url={postUrl} />
                </div>

                <div className="rounded-2xl border border-black/8 bg-[#FAFAFA] p-4 space-y-2.5">
                  <p className="text-xs font-semibold text-[#1A1A1A]">
                    Try Tab Revolver free
                  </p>
                  <p className="text-xs leading-relaxed text-neutral-600">
                    Auto-rotate tabs in Chrome &amp; Edge with custom per-tab
                    intervals.
                  </p>
                  <a
                    href={CHROME_WEB_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track="clicked_download_cta"
                    data-track-location="blog_sidebar"
                    data-track-label={post.slug}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#1A1A1A] px-3 py-2 text-xs font-semibold text-white hover:bg-neutral-800"
                  >
                    <ChromeWebStoreIcon className="h-4 w-4 shrink-0" />
                    <span>Install Extension</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </aside>

            {/* Main Article Column */}
            <div className="lg:col-span-9 max-w-3xl">
              <header className="space-y-5">
                {/* Breadcrumbs */}
                <nav
                  aria-label="Breadcrumb"
                  className="flex flex-wrap items-center gap-1.5 text-xs text-neutral-500"
                >
                  <Link href="/" className="hover:text-[#1A1A1A]">
                    Home
                  </Link>
                  <ChevronRight className="h-3 w-3" aria-hidden="true" />
                  <Link href="/blog" className="hover:text-[#1A1A1A]">
                    Blog
                  </Link>
                  <ChevronRight className="h-3 w-3" aria-hidden="true" />
                  <span className="truncate font-medium text-[#1A1A1A]">
                    {post.category}
                  </span>
                </nav>

                <h1 className="text-3xl font-bold tracking-tight text-[#1A1A1A] sm:text-4xl sm:leading-[1.15]">
                  {post.title}
                </h1>

                <p className="text-base leading-relaxed text-neutral-600 sm:text-lg">
                  {post.description}
                </p>

                {/* Author & Meta Bar */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-y border-black/8 py-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1A1A1A] text-xs font-semibold text-white">
                      {post.author.initial}
                    </span>
                    <div>
                      <span className="block text-sm font-semibold text-[#1A1A1A]">
                        Written by {post.author.name}
                      </span>
                      <span className="block text-xs text-neutral-500">
                        {post.author.role}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-neutral-500">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      <time dateTime={post.updatedAt}>
                        Updated {post.updatedAt}
                      </time>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{post.readTime}</span>
                    </span>
                  </div>
                </div>
              </header>

              {/* Cover Image */}
              <div className="mt-8 overflow-hidden rounded-2xl border border-black/8 bg-[#F5F5F0]">
                <Image
                  src={post.coverImage}
                  alt={post.coverAlt}
                  width={1280}
                  height={800}
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="h-auto w-full object-cover"
                  priority
                />
              </div>

              {/* Mobile TOC */}
              <details className="mt-6 rounded-2xl border border-black/8 bg-[#FAFAFA] p-4 lg:hidden">
                <summary className="cursor-pointer text-xs font-semibold uppercase tracking-wider text-[#1A1A1A]">
                  Table of contents
                </summary>
                <nav className="mt-3 space-y-2 border-l border-black/10 pl-3">
                  {tocItems.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className="block text-xs text-neutral-600 hover:text-[#1A1A1A]"
                    >
                      {item.title}
                    </a>
                  ))}
                </nav>
              </details>

              {/* Article Prose */}
              <article className="mt-10 space-y-10">
                {post.sections.map((section) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className="scroll-mt-24 space-y-4"
                  >
                    <h2 className="group flex items-center gap-2 text-2xl font-bold tracking-tight text-[#1A1A1A]">
                      <span>{section.heading}</span>
                      <a
                        href={`#${section.id}`}
                        aria-label={`Link to ${section.heading}`}
                        className="opacity-0 transition-opacity group-hover:opacity-100 text-neutral-400 hover:text-[#1A1A1A]"
                      >
                        <Hash className="h-4 w-4" />
                      </a>
                    </h2>

                    {section.paragraphs.map((p) => (
                      <p
                        key={p}
                        className="text-base leading-relaxed text-neutral-700"
                      >
                        <RichText text={p} />
                      </p>
                    ))}

                    {section.bullets && (
                      <ul className="space-y-2.5 pl-1">
                        {section.bullets.map((b) => (
                          <li
                            key={b}
                            className="flex items-start gap-2.5 text-sm sm:text-base leading-relaxed text-neutral-700"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1A1A1A]" />
                            <span>
                              <RichText text={b} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {section.steps && (
                      <ol className="space-y-3 pt-1">
                        {section.steps.map((step, idx) => (
                          <li
                            key={step.title}
                            className="flex gap-3.5 rounded-2xl border border-black/8 bg-[#FAFAFA] p-4"
                          >
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1A1A1A] font-mono text-xs font-bold text-white">
                              {idx + 1}
                            </span>
                            <div className="space-y-1">
                              <p className="text-sm font-semibold text-[#1A1A1A]">
                                {step.title}
                              </p>
                              <p className="text-sm leading-relaxed text-neutral-600">
                                <RichText text={step.detail} />
                              </p>
                            </div>
                          </li>
                        ))}
                      </ol>
                    )}

                    {section.table && (
                      <div className="overflow-x-auto rounded-2xl border border-black/10">
                        <table className="w-full border-collapse text-left text-sm">
                          <thead className="bg-[#FAFAFA] text-xs font-semibold uppercase tracking-wider text-neutral-600">
                            <tr>
                              {section.table.headers.map((header) => (
                                <th
                                  key={header}
                                  className="border-b border-black/8 px-4 py-3"
                                >
                                  {header}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-black/6 bg-white text-neutral-700">
                            {section.table.rows.map((row, rIdx) => (
                              <tr key={rIdx}>
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={cIdx}
                                    className={`px-4 py-3 align-top ${
                                      cIdx === 0
                                        ? "font-medium text-[#1A1A1A]"
                                        : ""
                                    }`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    {section.callout && (
                      <div className="rounded-2xl border border-black/10 bg-[#FAFAFA] p-5">
                        <p className="text-sm font-semibold text-[#1A1A1A]">
                          {section.callout.title}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-neutral-600">
                          <RichText text={section.callout.body} />
                        </p>
                      </div>
                    )}

                    {section.image && (
                      <figure
                        className={`pt-2 ${
                          section.image.compact ? "mx-auto max-w-sm" : ""
                        }`}
                      >
                        <div className="overflow-hidden rounded-2xl border border-black/10 bg-[#FAFAFA] p-2 shadow-xs">
                          <Image
                            src={section.image.src}
                            alt={section.image.alt}
                            width={section.image.width}
                            height={section.image.height}
                            sizes={
                              section.image.compact
                                ? "(max-width: 640px) 100vw, 384px"
                                : "(max-width: 768px) 100vw, 768px"
                            }
                            className="h-auto w-full rounded-xl object-cover"
                          />
                        </div>
                        <figcaption className="mt-2.5 text-center text-xs text-neutral-500">
                          {section.image.caption}
                        </figcaption>
                      </figure>
                    )}
                  </section>
                ))}

                {/* Frequently Asked Questions */}
                {post.faqs.length > 0 && (
                  <section
                    id="frequently-asked-questions"
                    className="scroll-mt-24 space-y-5 border-t border-black/8 pt-10"
                  >
                    <h2 className="text-2xl font-bold tracking-tight text-[#1A1A1A]">
                      Frequently Asked Questions
                    </h2>
                    <div className="space-y-4">
                      {post.faqs.map((faq, i) => (
                        <div
                          key={faq.question}
                          className="rounded-2xl border border-black/8 bg-white p-5"
                        >
                          <h3 className="flex items-start gap-2.5 text-base font-semibold text-[#1A1A1A]">
                            <span className="rounded bg-neutral-100 px-1.5 py-0.5 font-mono text-xs text-neutral-600">
                              Q{i + 1}
                            </span>
                            <span>{faq.question}</span>
                          </h3>
                          <p className="mt-2.5 text-sm leading-relaxed text-neutral-600">
                            {faq.answer}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}
              </article>

              {/* Author Bio Box */}
              <div className="mt-10 flex items-center gap-4 rounded-2xl border border-black/8 bg-[#FAFAFA] p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1A1A1A] text-sm font-semibold text-white">
                  {post.author.initial}
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#1A1A1A]">
                    {post.author.name} · {post.author.role}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-neutral-600">
                    {post.author.bio}
                  </p>
                </div>
              </div>

              {/* Inline Conversion CTA */}
              <div className="mt-8 rounded-3xl bg-[#1A1A1A] p-7 sm:p-9 text-white">
                <h3 className="text-xl font-bold tracking-tight sm:text-2xl">
                  Ready to rotate tabs automatically in Chrome or Edge?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                  Install Tab Revolver for free from the Chrome Web Store, or
                  explore all{" "}
                  <Link
                    href="/#features"
                    className="underline decoration-white/40 hover:text-white"
                  >
                    extension features
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/#use-cases"
                    className="underline decoration-white/40 hover:text-white"
                  >
                    dashboard workflows
                  </Link>
                  .
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={CHROME_WEB_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track="clicked_download_cta"
                    data-track-location="blog_inline_cta"
                    data-track-label={post.slug}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#1A1A1A] hover:bg-neutral-100"
                  >
                    <ChromeWebStoreIcon className="h-4 w-4 shrink-0" />
                    <span>Install Tab Revolver Free</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <Link
                    href="/blog"
                    data-track="clicked_blog_index"
                    data-track-location="blog_inline_cta"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-xs sm:text-sm font-medium text-white hover:bg-white/10"
                  >
                    <span>All Guides</span>
                  </Link>
                </div>
              </div>

              {/* Read Next */}
              {relatedPosts.length > 0 && (
                <section
                  aria-label="Read next"
                  className="mt-14 border-t border-black/8 pt-10"
                >
                  <h3 className="text-lg font-bold tracking-tight text-[#1A1A1A]">
                    Read Next
                  </h3>
                  <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    {relatedPosts.map((rel) => (
                      <Link
                        key={rel.slug}
                        href={`/blog/${rel.slug}`}
                        data-track="clicked_blog_read_next"
                        data-track-location="blog_read_next"
                        data-track-label={rel.slug}
                        className="group rounded-2xl border border-black/8 bg-white p-5 transition-all hover:border-black/25"
                      >
                        <span className="text-xs font-medium text-neutral-500">
                          {rel.category} • {rel.readTime}
                        </span>
                        <h4 className="mt-2 text-base font-semibold leading-snug text-[#1A1A1A] group-hover:text-neutral-700">
                          {rel.title}
                        </h4>
                        <p className="mt-2 text-xs leading-relaxed text-neutral-600 line-clamp-2">
                          {rel.description}
                        </p>
                      </Link>
                    ))}
                  </div>
                </section>
              )}
            </div>
          </div>
        </div>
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

          <div className="flex flex-wrap items-center gap-5">
            <Link href="/" className="hover:text-[#1A1A1A]">
              Home
            </Link>
            <Link href="/blog" className="font-semibold text-[#1A1A1A]">
              Blog
            </Link>
            <Link href="/#features" className="hover:text-[#1A1A1A]">
              Features
            </Link>
            <Link href="/#faq" className="hover:text-[#1A1A1A]">
              FAQ
            </Link>
            <a
              href={CHROME_WEB_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-[#1A1A1A] hover:underline"
            >
              <ChromeWebStoreIcon className="h-3.5 w-3.5 shrink-0" />
              <span>Chrome Web Store</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
