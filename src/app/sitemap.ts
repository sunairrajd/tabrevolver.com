import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/lib/blog";
import { SITE_URL } from "@/lib/constants";

const LANGUAGES = {
  en: SITE_URL,
  ja: `${SITE_URL}/ja`,
  es: `${SITE_URL}/es`,
  pt: `${SITE_URL}/pt`,
  "x-default": SITE_URL,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-04");

  const homeEntries: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
      alternates: { languages: LANGUAGES },
    },
    {
      url: `${SITE_URL}/ja`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: { languages: LANGUAGES },
    },
    {
      url: `${SITE_URL}/es`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: { languages: LANGUAGES },
    },
    {
      url: `${SITE_URL}/pt`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: { languages: LANGUAGES },
    },
  ];

  const blogIndexEntry: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/blog`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
    },
  ];

  const blogPostEntries: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...homeEntries, ...blogIndexEntry, ...blogPostEntries];
}
