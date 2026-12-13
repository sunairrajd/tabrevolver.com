"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import type { BlogPost } from "@/lib/blog";

export function BlogListingClient({
  posts,
  tags,
}: {
  posts: BlogPost[];
  tags: string[];
}) {
  const [selectedTag, setSelectedTag] = useState<string>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesTag =
        selectedTag === "All" ||
        post.category === selectedTag ||
        post.tags.includes(selectedTag);
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.description.toLowerCase().includes(q) ||
        post.keywords.some((k) => k.toLowerCase().includes(q));
      return matchesTag && matchesQuery;
    });
  }, [posts, selectedTag, query]);

  const featured =
    selectedTag === "All" && !query.trim()
      ? filtered.find((p) => p.featured) ?? filtered[0]
      : undefined;
  const gridPosts = featured
    ? filtered.filter((p) => p.slug !== featured.slug)
    : filtered;

  return (
    <div className="space-y-12">
      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-4 border-y border-black/8 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0"
          role="tablist"
          aria-label="Filter guides by topic"
        >
          {["All", ...tags].map((tag) => {
            const active = selectedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedTag(tag);
                  trackEvent("clicked_blog_filter", { tag });
                }}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-[#1A1A1A] text-white"
                    : "border border-black/10 bg-white text-neutral-600 hover:border-black/25 hover:text-[#1A1A1A]"
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-neutral-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onBlur={() => {
              if (query.trim()) {
                trackEvent("blog_search", { search_term: query.trim() });
              }
            }}
            placeholder="Search guides..."
            aria-label="Search blog guides"
            className="w-full rounded-full border border-black/10 bg-[#FAFAFA] py-2 pr-4 pl-9 text-xs text-[#1A1A1A] placeholder:text-neutral-400 focus:border-[#1A1A1A] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Featured Story */}
      {featured && (
        <section aria-label="Featured guide">
          <Link
            href={`/blog/${featured.slug}`}
            data-track="clicked_blog_card"
            data-track-location="blog_featured"
            data-track-label={featured.slug}
            className="group grid gap-6 overflow-hidden rounded-3xl border border-black/10 bg-white p-5 sm:p-7 shadow-[0_12px_40px_-20px_rgba(0,0,0,0.12)] transition-all hover:border-black/25 md:grid-cols-12 md:items-center"
          >
            <div className="md:col-span-6 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
                <span className="rounded-full bg-[#1A1A1A] px-3 py-1 text-white">
                  Featured
                </span>
                <span className="rounded-full bg-neutral-100 px-3 py-1 text-neutral-700">
                  {featured.category}
                </span>
                <span className="text-neutral-500">{featured.readTime}</span>
              </div>

              <h2 className="text-2xl font-bold tracking-tight text-[#1A1A1A] transition-colors group-hover:text-neutral-700 sm:text-3xl">
                {featured.title}
              </h2>

              <p className="text-sm leading-relaxed text-neutral-600 sm:text-base">
                {featured.description}
              </p>

              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-100 text-xs font-semibold text-[#1A1A1A]">
                    {featured.author.initial}
                  </span>
                  <div className="text-xs">
                    <span className="block font-semibold text-[#1A1A1A]">
                      {featured.author.name}
                    </span>
                    <time
                      dateTime={featured.updatedAt}
                      className="text-neutral-500"
                    >
                      {featured.updatedAt}
                    </time>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1A1A1A]">
                  <span>Read guide</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </div>

            <div className="md:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-black/8 bg-[#F5F5F0]">
                <Image
                  src={featured.coverImage}
                  alt={featured.coverAlt}
                  width={1280}
                  height={800}
                  sizes="(max-width: 768px) 100vw, 520px"
                  className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  priority
                />
              </div>
            </div>
          </Link>
        </section>
      )}

      {/* Grid of Guides */}
      <section aria-label="All guides and playbooks" className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold tracking-tight text-[#1A1A1A]">
            All Guides &amp; Playbooks
          </h3>
          <span className="text-xs text-neutral-500">
            {filtered.length} {filtered.length === 1 ? "guide" : "guides"}
          </span>
        </div>

        {gridPosts.length === 0 ? (
          <div className="rounded-2xl border border-black/8 bg-[#FAFAFA] p-10 text-center text-sm text-neutral-500">
            {featured
              ? "No additional guides match your current view."
              : "No guides match your search. Try clearing the filter."}
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {gridPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                data-track="clicked_blog_card"
                data-track-location="blog_grid"
                data-track-label={post.slug}
                className="group flex flex-col overflow-hidden rounded-2xl border border-black/8 bg-white transition-all hover:border-black/20 hover:shadow-[0_12px_32px_-16px_rgba(0,0,0,0.12)]"
              >
                <div className="overflow-hidden border-b border-black/6 bg-[#F5F5F0]">
                  <Image
                    src={post.coverImage}
                    alt={post.coverAlt}
                    width={1280}
                    height={800}
                    sizes="(max-width: 768px) 100vw, 380px"
                    className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="mb-3 flex items-center gap-2 text-xs text-neutral-500">
                      <span className="rounded-full bg-neutral-100 px-2.5 py-0.5 font-medium text-neutral-700">
                        {post.category}
                      </span>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h4 className="text-base font-semibold leading-snug text-[#1A1A1A] group-hover:text-neutral-700">
                      {post.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600 line-clamp-3">
                      {post.description}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-black/6 pt-4 text-xs text-neutral-500">
                    <time dateTime={post.updatedAt}>{post.updatedAt}</time>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#1A1A1A]">
                      Read
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
