import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: "https://tabrevolver.com/sitemap.xml",
    host: "https://tabrevolver.com",
  };
}
