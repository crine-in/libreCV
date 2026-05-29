import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/_next/static/", "/_next/image/"],
    },
    sitemap: "https://librecv.crine.in/sitemap.xml",
  };
}
