import type { MetadataRoute } from "next";
import { PROFILE_CONFIG } from "@/lib/profile";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = PROFILE_CONFIG.siteUrl;

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    ...(siteUrl ? { sitemap: `${siteUrl.replace(/\/$/, "")}/sitemap.xml` } : {}),
  };
}
