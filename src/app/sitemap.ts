import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://tabrevolver.com",
      lastModified: new Date("2026-12-04"),
      changeFrequency: "weekly",
      priority: 1.0,
    },
  ];
}
