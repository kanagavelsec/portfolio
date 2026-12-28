import type { MetadataRoute } from "next";
import { PROFILE_CONFIG } from "@/lib/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = PROFILE_CONFIG.siteUrl;

  if (!siteUrl) {
    return [];
  }

  const base = siteUrl.replace(/\/$/, "");

  return [
    {
      url: base,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
