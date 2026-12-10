import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChromeIcon, ChromeWebStoreIcon } from "@/components/BrandIcons";
import { BlogListingClient } from "@/components/BlogListingClient";
import { BLOG_POSTS, getAllBlogTags } from "@/lib/blog";
import { CHROME_WEB_STORE_URL, SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Blog & Tab Rotation Guides | Tab Revolver",
  description:
    "Step-by-step guides, Microsoft Edge & Google Chrome setup playbooks, and fullscreen TV wallboard tips for Tab Revolver.",
  keywords: [
    "tab revolver blog",
    "tab rotator edge extension guide",
    "install revolver add in",
    "auto rotate tabs chrome guide",
    "dashboard slideshow wallboard",
  ],
  alternates: {
    canonical: "/blog",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Blog & Tab Rotation Guides | Tab Revolver",
    description:
      "Step-by-step guides, Microsoft Edge & Google Chrome setup playbooks, and fullscreen TV wallboard tips for Tab Revolver.",
    url: `${SITE_URL}/blog`,
    siteName: "Tab Revolver",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Tab Revolver Blog & Guides",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog & Tab Rotation Guides | Tab Revolver",
    description:
      "Guides and playbooks for automating browser tabs in Chrome, Edge, and office TVs.",
    images: ["/opengraph-image"],
  },
};

export default function BlogIndexPage() {
  const tags = getAllBlogTags();

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Tab Revolver Blog & Guides",
    url: `${SITE_URL}/blog`,
    description:
      "Guides, setups, and playbooks for automated tab rotation in Chrome and Microsoft Edge.",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: BLOG_POSTS.map((post, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: `${SITE_URL}/blog/${post.slug}`,
        name: post.title,
      })),
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${SITE_URL}/blog`,
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1A1A1A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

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

      <main className="flex-1">
        {/* Blog Hero */}
        <section className="px-6 pt-14 pb-10 sm:pt-20 sm:pb-12">
          <div className="mx-auto max-w-5xl">
            <nav
              aria-label="Breadcrumb"
              className="mb-5 flex items-center gap-2 text-xs text-neutral-500"
            >
              <Link href="/" className="hover:text-[#1A1A1A]">
                Home
              </Link>
              <span>/</span>
              <span className="font-medium text-[#1A1A1A]">Blog</span>
            </nav>

            <span className="inline-flex items-center rounded-full border border-black/10 bg-[#FAFAFA] px-3 py-1 text-xs font-medium text-neutral-700">
              Guides &amp; Resources
            </span>

            <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-[#1A1A1A] sm:text-5xl sm:leading-[1.1]">
              Ideas, guides &amp; playbooks for automated tab rotation.
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-600">
              Practical tutorials for installing Tab Revolver in Microsoft Edge
              and Google Chrome, configuring per-tab intervals, and running
              fullscreen dashboard wallboards.
            </p>
          </div>
        </section>

        {/* Listing Content */}
        <section className="px-6 pb-24">
          <div className="mx-auto max-w-5xl">
            <BlogListingClient posts={BLOG_POSTS} tags={tags} />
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
