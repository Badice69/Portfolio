import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/_sources/"],
    },
    sitemap: "https://portfolio-delta-three-80.vercel.app//sitemap.xml",
  };
}
